// Las caras que conoce la app (las arma scripts/compilar.sh en assets/caras/<id>/: apk.txt, token.txt, ficha.json y
// los dos previews). El APK de cada una se baja al aplicarla (CarasGuardadas.kt).
package org.duckdns.terwatch.phone

import android.content.Context
import android.graphics.BitmapFactory
import android.util.Log
import android.util.LruCache
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.duckdns.terwatch.actualizador.Archivo
import org.duckdns.terwatch.actualizador.Publicacion
import org.duckdns.terwatch.protocolo.paqueteDeCara
import org.json.JSONObject
import java.io.File
import java.net.URL

data class Cara(
    val id: String,
    val nombre: String,
    val descripcion: String,
    val estilo: String,
    val acento: Color,
    val complicaciones: Int,
    val ambiente: Boolean,
    val version: Long,
    val versionNombre: String,
    /** Día en que se sumó (AAAA-MM-DD), o vacío en las primeras 80. */
    val agregada: String = "",
    /** De qué se trata (Clima, Argentina, Juegos…), para los filtros. Muchas no tienen. */
    val temas: List<String> = emptyList(),
) {
    val paquete: String get() = paqueteDeCara(id)
}

/** No se pudo bajar la cara. El mensaje es para la persona. */
class SinCara(mensaje: String) : Exception(mensaje)

const val SIN_BAJAR = "No pude bajar la cara. La primera vez que la ponés hace falta el Wi-Fi de casa, con la PC prendida. " +
    "Las que ya pusiste andan en cualquier lado."

class Catalogo(ctx: Context) {
    private val app = ctx.applicationContext
    private val assets = app.assets

    val caras: List<Cara> by lazy {
        val ids = runCatching { assets.open("caras/lista.txt").bufferedReader().readLines() }.getOrDefault(emptyList())
        ids.map { it.trim() }.filter { it.isNotEmpty() }.mapNotNull { id -> runCatching { leerFicha(id) }.getOrNull() }
    }

    /** Qué trajo cada versión, de la más nueva a la más vieja. */
    suspend fun novedades(hasta: Long): List<NovedadesDeVersion> = withContext(Dispatchers.IO) {
        runCatching { leerNovedades(assets.open("novedades.md").bufferedReader().use { it.readText() }, hasta) }.getOrDefault(emptyList())
    }

    fun cara(id: String): Cara? = caras.firstOrNull { it.id == id }
    fun porPaquete(paquete: String): Cara? = caras.firstOrNull { it.paquete == paquete }

    private fun leerFicha(id: String): Cara {
        val j = JSONObject(assets.open("caras/$id/ficha.json").bufferedReader().readText())
        return Cara(
            id = id,
            nombre = j.getString("nombre"),
            descripcion = j.optString("descripcion"),
            estilo = j.optString("estilo"),
            acento = color(j.optString("acento", "#F2A33C")),
            complicaciones = j.optInt("complicaciones"),
            ambiente = j.optBoolean("ambiente", true),
            version = j.optLong("version", 1),
            versionNombre = j.optString("versionNombre", "1.0"),
            agregada = j.optString("agregada"),
            temas = j.optJSONArray("temas")?.let { a -> List(a.length()) { a.getString(it) } } ?: emptyList(),
        )
    }

    /**
     * Previews ya leídos (los últimos que se vieron, hasta 1/6 de la memoria de la app). Se leen aparte, de a tres a la
     * vez, para que la lista no se trabe al bajar.
     */
    private val imagenes = object : LruCache<String, ImageBitmap>((Runtime.getRuntime().maxMemory() / 1024 / 6).toInt()) {
        override fun sizeOf(key: String, value: ImageBitmap) = value.width * value.height * 4 / 1024
    }
    private val lectores = Dispatchers.IO.limitedParallelism(3)

    private fun clave(id: String, ambiente: Boolean) = if (ambiente) "$id/preview_ambiente.png" else "$id/preview.webp"

    /** El preview si ya está leído (para dibujarlo sin esperar). */
    fun previewListo(id: String, ambiente: Boolean = false): ImageBitmap? = imagenes.get(clave(id, ambiente))

    /** Preview de la cara (o del modo ambiente): lo lee aparte la primera vez y después lo da de memoria. */
    suspend fun preview(id: String, ambiente: Boolean = false): ImageBitmap? {
        val k = clave(id, ambiente)
        imagenes.get(k)?.let { return it }
        return withContext(lectores) {
            imagenes.get(k) ?: runCatching {
                assets.open("caras/$k").use { BitmapFactory.decodeStream(it)?.asImageBitmap() }
            }.getOrNull()?.also { it.prepareToDraw(); imagenes.put(k, it) }
        }
    }

    fun token(id: String): String = assets.open("caras/$id/token.txt").bufferedReader().readText().trim()

    private val guardadas = CarasGuardadas(File(app.filesDir, "caras")) { a, destino ->
        Publicacion.bajar(Archivo(URL(URL(Sincronizacion.URL_VERSION), a.archivo).toString(), a.sha256, a.tamano), destino)
    }

    private fun archivo(id: String) = ApkCara.leer(id, assets.open("caras/$id/apk.txt").bufferedReader().readText())

    /** La cara ya está bajada en el teléfono. */
    suspend fun guardada(id: String): Boolean = withContext(Dispatchers.IO) { guardadas.tiene(archivo(id)) }

    /** El APK de la cara: el guardado, o lo baja de la PC de casa. Tira SinCara, con un texto para la persona. */
    suspend fun apk(id: String): File = withContext(Dispatchers.IO) {
        val a = archivo(id)
        if (!guardadas.tiene(a) && RedLocal.falta(app)) throw SinCara("Para bajar la cara " + RedLocal.AVISO)
        try {
            guardadas.traer(a)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            Log.w("TerwatchCaras", "no pude bajar $id", e)
            throw SinCara(SIN_BAJAR)
        }
    }

    /** Borra las guardadas que cambiaron y deja bajadas las de [ids], para poder ponerlas sin estar en casa. */
    suspend fun ponerAlDia(ids: Collection<String>) = withContext(Dispatchers.IO) {
        File(app.cacheDir, "caras").deleteRecursively() // de cuando venían adentro de la app
        guardadas.limpiar(caras.map { archivo(it.id) })
        // Si una falla es que se cortó la conexión: las demás quedan para la próxima revisión.
        for (id in ids) if (cara(id) != null && !guardada(id)) try { apk(id) } catch (_: SinCara) { break }
    }

    private fun color(hex: String): Color = runCatching { Color(android.graphics.Color.parseColor(hex)) }.getOrDefault(Color(0xFFF2A33C))
}
