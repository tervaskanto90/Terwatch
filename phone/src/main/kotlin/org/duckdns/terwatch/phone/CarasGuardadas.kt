// Las caras no van adentro de la app: cada una se baja de terwatch.duckdns.org al aplicarla y queda guardada.
// Qué archivo le toca a cada una (nombre, tamaño y SHA-256) sí va en la app, que está firmada: si lo que llega no es
// exactamente eso, no se usa. Los archivos los deja scripts/publicar.sh al lado de version.json.
package org.duckdns.terwatch.phone

import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import java.io.File

/** El APK de una cara, tal como se publicó. */
data class ApkCara(val id: String, val sha256: String, val tamano: Long) {
    /** Lleva parte del SHA-256: si la cara cambia, cambia el nombre, y conviven las de varias versiones de la app. */
    val archivo: String get() = "terwatch-cara-$id-${sha256.take(16)}.apk"

    companion object {
        /** Lee el apk.txt que escribe scripts/compilar.sh: "<sha256> <tamaño>". */
        fun leer(id: String, texto: String): ApkCara {
            val (sha, tamano) = texto.trim().split(" ").also { require(it.size == 2) { "apk.txt de $id" } }
            require(Regex("[0-9a-f]{64}").matches(sha)) { "apk.txt de $id" }
            return ApkCara(id, sha, tamano.toLong())
        }
    }
}

/** Las caras ya bajadas, en [carpeta]. [bajar] deja el archivo en el destino ya verificado, o tira una excepción. */
class CarasGuardadas(private val carpeta: File, private val bajar: (ApkCara, File) -> Unit) {
    private fun lugar(a: ApkCara) = File(carpeta, a.archivo)

    // Sólo queda con ese nombre lo que bajó entero y verificado.
    fun tiene(a: ApkCara): Boolean = lugar(a).let { it.isFile && it.length() == a.tamano }

    /** El archivo de la cara: el guardado, o lo baja. De a una por vez (la pantalla y la revisión pueden coincidir). */
    suspend fun traer(a: ApkCara): File = cerrojo.withLock {
        val f = lugar(a)
        if (!tiene(a)) {
            carpeta.mkdirs()
            bajar(a, f)
        }
        f
    }

    /** Borra las que ya no son de esta versión de la app (caras que cambiaron) y las descargas cortadas. */
    suspend fun limpiar(vigentes: Collection<ApkCara>) = cerrojo.withLock {
        val quedan = vigentes.map { it.archivo }.toSet()
        carpeta.listFiles()?.filter { it.name !in quedan }?.forEach { it.delete() }
    }

    private companion object { val cerrojo = Mutex() }
}
