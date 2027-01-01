// Hablar con el reloj por la Wearable Data Layer: encontrarlo, pedirle el estado, mandarle una cara y quitarla.
package org.duckdns.terwatch.phone

import android.content.Context
import android.net.Uri
import com.google.android.gms.wearable.CapabilityClient
import com.google.android.gms.wearable.MessageClient
import com.google.android.gms.wearable.Node
import com.google.android.gms.wearable.Wearable
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.delay
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withTimeoutOrNull
import org.duckdns.terwatch.protocolo.Activacion
import org.duckdns.terwatch.protocolo.Avance
import org.duckdns.terwatch.protocolo.Etapa
import org.duckdns.terwatch.protocolo.EstadoReloj
import org.duckdns.terwatch.protocolo.PedidoActualizarReloj
import org.duckdns.terwatch.protocolo.PedidoAplicar
import org.duckdns.terwatch.protocolo.PedidoQuitar
import org.duckdns.terwatch.protocolo.Respuesta
import org.duckdns.terwatch.protocolo.Rutas
import java.io.File
import java.security.MessageDigest
import java.util.UUID

/** En qué va una cara que se está aplicando. */
sealed interface Paso {
    /** Bajando la cara al teléfono (la primera vez). */
    data object Bajando : Paso
    data object Mandando : Paso
    data object Instalando : Paso
    data class Listo(val puesta: Boolean, val activacion: Activacion) : Paso
    data class Fallo(val texto: String) : Paso
}

const val SIN_RELOJ = "No encuentro el reloj. Fijate que esté cerca, con Bluetooth y con Terwatch instalada."

class Reloj(ctx: Context) {
    private val app = ctx.applicationContext
    private val capacidades = Wearable.getCapabilityClient(app)
    private val mensajes = Wearable.getMessageClient(app)
    private val canales = Wearable.getChannelClient(app)

    /** El reloj con Terwatch que se puede alcanzar ahora (el más cercano si hay varios). */
    suspend fun nodo(): Node? = runCatching {
        withTimeoutOrNull(15_000) {
            capacidades.getCapability(Rutas.CAPACIDAD_RELOJ, CapabilityClient.FILTER_REACHABLE).await()
                .nodes.minByOrNull { if (it.isNearby) 0 else 1 }
        }
    }.getOrNull()

    suspend fun estado(n: Node): EstadoReloj? = runCatching {
        withTimeoutOrNull(30_000) { EstadoReloj.de(mensajes.sendRequest(n.id, Rutas.ESTADO, ByteArray(0)).await()) }
    }.getOrNull()

    suspend fun quitar(n: Node, paquete: String): Respuesta = runCatching {
        withTimeoutOrNull(60_000) { Respuesta.de(mensajes.sendRequest(n.id, Rutas.QUITAR, PedidoQuitar(paquete).bytes()).await()) }
            ?: Respuesta.de(null)
    }.getOrElse { Respuesta.de(null) }

    /**
     * Manda la cara al reloj y va contando en qué está. Si el reloj tiene que pedir el permiso para dejarla puesta,
     * espera un rato más por si la persona lo acepta en el reloj.
     */
    fun aplicar(cara: Cara, catalogo: Catalogo): Flow<Paso> = callbackFlow {
        val transferencia = UUID.randomUUID().toString()
        var ultimo: Avance? = null
        val oyente = MessageClient.OnMessageReceivedListener { m ->
            if (m.path != Rutas.AVANCE + transferencia) return@OnMessageReceivedListener
            val a = runCatching { Avance.de(m.data) }.getOrNull() ?: return@OnMessageReceivedListener
            ultimo = a
            when (a.etapa) {
                Etapa.RECIBIENDO -> trySend(Paso.Mandando)
                Etapa.INSTALANDO -> trySend(Paso.Instalando)
                Etapa.LISTO -> {
                    trySend(Paso.Listo(a.puesta, a.activacion))
                    if (a.puesta || a.activacion != Activacion.PERMISO) close()
                }
                Etapa.ERROR -> {
                    trySend(Paso.Fallo(a.error ?: "No se pudo instalar la cara. Probá de nuevo."))
                    close()
                }
            }
        }
        mensajes.addListener(oyente).await()

        launch {
            trySend(Paso.Mandando)
            val n = nodo() ?: run { trySend(Paso.Fallo(SIN_RELOJ)); close(); return@launch }
            if (!catalogo.guardada(cara.id)) trySend(Paso.Bajando)
            val apk = try { catalogo.apk(cara.id) } catch (e: SinCara) {
                trySend(Paso.Fallo(e.message ?: SIN_BAJAR)); close(); return@launch
            }
            trySend(Paso.Mandando)
            val pedido = PedidoAplicar(
                transferencia = transferencia, id = cara.id, nombre = cara.nombre, version = cara.version,
                token = catalogo.token(cara.id), tamano = apk.length(), sha256 = sha256(apk),
            )
            val r = runCatching {
                withTimeoutOrNull(30_000) { Respuesta.de(mensajes.sendRequest(n.id, Rutas.APLICAR, pedido.bytes()).await()) }
            }.getOrNull() ?: Respuesta.de(null)
            if (!r.acepta) { trySend(Paso.Fallo(r.motivo ?: Respuesta.de(null).motivo!!)); close(); return@launch }
            try {
                val canal = canales.openChannel(n.id, Rutas.CANAL_CARA + transferencia).await()
                canales.sendFile(canal, Uri.fromFile(apk)).await()
            } catch (_: Exception) {
                trySend(Paso.Fallo("Se cortó la conexión con el reloj. Acercalo al teléfono y probá de nuevo."))
                close()
                return@launch
            }
            // Si el reloj no termina en 3 minutos (o el permiso no se acepta en 2 más), se corta.
            delay(3 * 60_000L)
            val a = ultimo
            if (a == null || a.etapa == Etapa.INSTALANDO || a.etapa == Etapa.RECIBIENDO) {
                trySend(Paso.Fallo("El reloj no terminó de instalar la cara. Abrí Terwatch en el reloj y probá de nuevo."))
                close()
                return@launch
            }
            delay(2 * 60_000L)
            close()
        }
        awaitClose { mensajes.removeListener(oyente) }
    }

    /** Aplica una cara y espera a que termine (para las actualizaciones en segundo plano). */
    suspend fun aplicarYEsperar(cara: Cara, catalogo: Catalogo): Paso =
        withTimeoutOrNull(6 * 60_000L) { aplicar(cara, catalogo).first { it is Paso.Listo || it is Paso.Fallo } }
            ?: Paso.Fallo("El reloj no terminó de instalar la cara. Se vuelve a probar más tarde.")

    /**
     * Le manda al reloj la versión nueva de su app. El reloj la verifica y se instala sola. Devuelve null si el reloj
     * la aceptó, o el texto del problema.
     */
    suspend fun mandarAppReloj(n: Node, apk: File, versionCode: Long, versionNombre: String, sha: String): String? {
        val t = UUID.randomUUID().toString()
        val llego = CompletableDeferred<Avance>()
        val oyente = MessageClient.OnMessageReceivedListener { m ->
            if (m.path == Rutas.AVANCE + t) runCatching { Avance.de(m.data) }.getOrNull()?.let { llego.complete(it) }
        }
        mensajes.addListener(oyente).await()
        try {
            val pedido = PedidoActualizarReloj(t, versionCode, versionNombre, apk.length(), sha)
            val r = withTimeoutOrNull(30_000) { Respuesta.de(mensajes.sendRequest(n.id, Rutas.ACTUALIZAR_RELOJ, pedido.bytes()).await()) }
                ?: Respuesta.de(null)
            if (!r.acepta) return r.motivo
            val canal = canales.openChannel(n.id, Rutas.CANAL_RELOJ + t).await()
            canales.sendFile(canal, Uri.fromFile(apk)).await()
            val a = withTimeoutOrNull(5 * 60_000L) { llego.await() }
                ?: return "El reloj no contestó. Se vuelve a probar más tarde."
            return if (a.etapa == Etapa.ERROR) a.error else null
        } catch (e: Exception) {
            return "Se cortó la conexión con el reloj. Se vuelve a probar más tarde."
        } finally {
            mensajes.removeListener(oyente)
        }
    }

    private fun sha256(f: File): String {
        val md = MessageDigest.getInstance("SHA-256")
        f.inputStream().use { i ->
            val buf = ByteArray(65536)
            while (true) { val n = i.read(buf); if (n < 0) break; md.update(buf, 0, n) }
        }
        return md.digest().joinToString("") { "%02x".format(it) }
    }
}
