// Atiende al teléfono (Wearable Data Layer): estado del reloj, aplicar una cara (pedido + APK por canal) y quitarla.
// Atiende de a un pedido por vez. Todo el trabajo se hace ADENTRO de cada llamada del servicio: mientras Google Play
// Services espera la respuesta, Android mantiene viva la app; si se hiciera después, la congela a la mitad (pasó en el
// emulador, docs/PROGRESO.md). Por la misma razón el reloj no abre su pantalla solo: Android lo bloquea.
package org.duckdns.terwatch.wear

import android.net.Uri
import com.google.android.gms.tasks.Task
import com.google.android.gms.tasks.Tasks
import com.google.android.gms.wearable.ChannelClient
import com.google.android.gms.wearable.Wearable
import com.google.android.gms.wearable.WearableListenerService
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withTimeoutOrNull
import org.duckdns.terwatch.protocolo.Avance
import org.duckdns.terwatch.protocolo.Etapa
import org.duckdns.terwatch.protocolo.PedidoAplicar
import org.duckdns.terwatch.protocolo.PedidoQuitar
import org.duckdns.terwatch.protocolo.Respuesta
import org.duckdns.terwatch.protocolo.Rutas
import java.io.File
import java.security.MessageDigest
import java.util.concurrent.atomic.AtomicBoolean

class Oyente : WearableListenerService() {
    private val alcance get() = Trabajo.alcance
    private val caras by lazy { Caras(this) }
    private val mensajes by lazy { Wearable.getMessageClient(this) }
    private val canales by lazy { Wearable.getChannelClient(this) }

    override fun onRequest(nodo: String, ruta: String, datos: ByteArray): Task<ByteArray?>? = when (ruta) {
        Rutas.ESTADO -> Tasks.forResult(runBlocking { caras.estado().bytes() })
        Rutas.APLICAR -> Tasks.forResult(prepararAplicar(nodo, PedidoAplicar.de(datos)).bytes())
        Rutas.QUITAR -> Tasks.forResult(quitar(PedidoQuitar.de(datos)).bytes())
        else -> Actualizacion.atender(this, nodo, ruta, datos) ?: Tasks.forResult(null)
    }

    private fun prepararAplicar(nodo: String, p: PedidoAplicar): Respuesta {
        if (!caras.soportado) {
            return Respuesta(false, "Este reloj no deja instalar caras desde apps. Necesita Wear OS 6 o más nuevo.")
        }
        if (!ocupado.compareAndSet(false, true)) {
            return Respuesta(false, "El reloj está instalando otra cara. Esperá que termine y probá de nuevo.")
        }
        synchronized(pendientes) { pendientes[p.transferencia] = Pendiente(nodo, p) }
        Estado.ultimoNodo = nodo
        Estado.ultimaTransferencia = p.transferencia
        Estado.mostrar(Pantalla.Recibiendo(p.nombre))
        // Si el teléfono no manda el APK en un rato, se libera.
        vencimiento?.cancel()
        vencimiento = alcance.launch {
            delay(ESPERA_APK_MS)
            val vencido = synchronized(pendientes) { pendientes.remove(p.transferencia) }
            if (vencido != null) terminar(nodo, Avance(p.transferencia, Etapa.ERROR, error = "No llegó la cara. Acercá el teléfono al reloj y probá de nuevo."))
        }
        return Respuesta(true)
    }

    override fun onChannelOpened(canal: ChannelClient.Channel) {
        when {
            canal.path.startsWith(Rutas.CANAL_CARA) -> recibirCara(canal)
            canal.path.startsWith(Rutas.CANAL_RELOJ) -> Actualizacion.recibir(this, canal)
        }
    }

    private fun recibirCara(canal: ChannelClient.Channel) {
        val transferencia = canal.path.removePrefix(Rutas.CANAL_CARA)
        val pendiente = synchronized(pendientes) { pendientes.remove(transferencia) } ?: run {
            alcance.launch { runCatching { canales.close(canal).await() } }
            return
        }
        vencimiento?.cancel()
        val p = pendiente.pedido
        val app = applicationContext
        runBlocking {
            val archivo = File(app.cacheDir, "cara-$transferencia.apk")
            Trabajo.despierto(app) { try {
                val llego = recibirArchivo(canales, canal, archivo)
                val avance = when {
                    !llego -> Avance(transferencia, Etapa.ERROR, error = "Se cortó la transferencia. Acercá el teléfono al reloj y probá de nuevo.")
                    p.sha256.isNotEmpty() && sha256(archivo) != p.sha256 ->
                        Avance(transferencia, Etapa.ERROR, error = "La cara llegó dañada. Probá de nuevo.")
                    else -> {
                        enviar(pendiente.nodo, Avance(transferencia, Etapa.INSTALANDO))
                        Estado.mostrar(Pantalla.Instalando(p.nombre))
                        caras.instalar(archivo, p)
                    }
                }
                terminar(pendiente.nodo, avance, p.nombre)
            } finally {
                archivo.delete()
            } }
        }
    }

    private suspend fun terminar(nodo: String, avance: Avance, nombre: String? = null) {
        Estado.mostrar(
            if (avance.etapa == Etapa.ERROR) Pantalla.Fallo(avance.error ?: "No pude instalar la cara. Probá de nuevo.")
            else Pantalla.Lista(nombre ?: "", avance.puesta, avance.activacion),
        )
        Estado.huboCambios()
        enviar(nodo, avance)
        ocupado.set(false)
    }

    private suspend fun enviar(nodo: String, a: Avance) {
        runCatching { mensajes.sendMessage(nodo, Rutas.AVANCE + a.transferencia, a.bytes()).await() }
    }

    private fun quitar(p: PedidoQuitar): Respuesta {
        val ok = runBlocking { caras.quitar(p.paquete) }
        Estado.huboCambios()
        return if (ok) Respuesta(true) else Respuesta(false, "No pude quitar la cara del reloj. Probá de nuevo.")
    }

    private class Pendiente(val nodo: String, val pedido: PedidoAplicar)

    companion object {
        private const val ESPERA_APK_MS = 60_000L
        private val ocupado = AtomicBoolean(false)
        private val pendientes = mutableMapOf<String, Pendiente>()
        private var vencimiento: Job? = null
    }
}

/** Recibe un archivo por un canal y espera a que termine. true si llegó entero. */
suspend fun recibirArchivo(canales: ChannelClient, canal: ChannelClient.Channel, destino: File, esperaMs: Long = 5 * 60_000L): Boolean {
    val fin = CompletableDeferred<Boolean>()
    val aviso = object : ChannelClient.ChannelCallback() {
        override fun onInputClosed(c: ChannelClient.Channel, motivo: Int, codigo: Int) {
            if (c == canal) fin.complete(motivo == CLOSE_REASON_NORMAL)
        }
        override fun onChannelClosed(c: ChannelClient.Channel, motivo: Int, codigo: Int) {
            if (c == canal) fin.complete(motivo == CLOSE_REASON_NORMAL)
        }
    }
    return try {
        canales.registerChannelCallback(canal, aviso).await()
        canales.receiveFile(canal, Uri.fromFile(destino), false).await()
        withTimeoutOrNull(esperaMs) { fin.await() } ?: false
    } catch (_: Exception) {
        false
    } finally {
        runCatching { canales.unregisterChannelCallback(canal, aviso).await() }
    }
}

fun sha256(f: File): String {
    val md = MessageDigest.getInstance("SHA-256")
    f.inputStream().use { i ->
        val buf = ByteArray(64 * 1024)
        while (true) {
            val n = i.read(buf)
            if (n < 0) break
            md.update(buf, 0, n)
        }
    }
    return md.digest().joinToString("") { "%02x".format(it) }
}
