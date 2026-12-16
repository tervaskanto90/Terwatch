// La app del reloj se actualiza sola: el teléfono le manda el APK nuevo (que bajó de terwatch.duckdns.org) y el reloj
// lo verifica (SHA-256, mismo paquete, versión más nueva, misma firma) y lo instala con PackageInstaller.
package org.duckdns.terwatch.wear

import android.content.Context
import com.google.android.gms.tasks.Task
import com.google.android.gms.tasks.Tasks
import com.google.android.gms.wearable.ChannelClient
import com.google.android.gms.wearable.Wearable
import kotlinx.coroutines.launch
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.tasks.await
import org.duckdns.terwatch.actualizador.Instalador
import org.duckdns.terwatch.protocolo.Avance
import org.duckdns.terwatch.protocolo.Etapa
import org.duckdns.terwatch.protocolo.PedidoActualizarReloj
import org.duckdns.terwatch.protocolo.Respuesta
import org.duckdns.terwatch.protocolo.Rutas
import java.io.File

object Actualizacion {
    private val alcance get() = Trabajo.alcance
    private val pendientes = mutableMapOf<String, Pair<String, PedidoActualizarReloj>>()

    /** Pedido de actualizar la app del reloj. null si la ruta no es de acá. */
    fun atender(ctx: Context, nodo: String, ruta: String, datos: ByteArray): Task<ByteArray?>? {
        if (ruta != Rutas.ACTUALIZAR_RELOJ) return null
        val p = PedidoActualizarReloj.de(datos)
        val r = if (p.versionCode <= Instalador.codigo(ctx)) {
            Respuesta(false, "El reloj ya tiene esta versión.")
        } else {
            synchronized(pendientes) { pendientes[p.transferencia] = nodo to p }
            Respuesta(true)
        }
        return Tasks.forResult(r.bytes())
    }

    fun recibir(ctx: Context, canal: ChannelClient.Channel) {
        val app = ctx.applicationContext
        val transferencia = canal.path.removePrefix(Rutas.CANAL_RELOJ)
        val canales = Wearable.getChannelClient(app)
        val (nodo, p) = synchronized(pendientes) { pendientes.remove(transferencia) } ?: run {
            alcance.launch { runCatching { canales.close(canal).await() } }
            return
        }
        // Se hace dentro de la llamada del servicio (ver Oyente).
        runBlocking { Trabajo.despierto(app) {
            val archivo = File(app.cacheDir, "actualizacion-$transferencia.apk")
            val avance = try {
                Estado.mostrar(Pantalla.ActualizandoApp(p.versionNombre))
                if (!recibirArchivo(canales, canal, archivo)) throw Instalador.Falla("Se cortó la transferencia. Se vuelve a probar más tarde.")
                Instalador.verificar(app, archivo, p.sha256)
                // Avisa antes de instalar: al terminar, Android cierra la app y el teléfono ve la versión nueva en el estado.
                Avance(transferencia, Etapa.INSTALANDO)
            } catch (e: Exception) {
                archivo.delete()
                Estado.mostrar(Pantalla.Reposo)
                Avance(transferencia, Etapa.ERROR, error = (e as? Instalador.Falla)?.message ?: "No pude actualizar la app del reloj. Se vuelve a probar más tarde.")
            }
            runCatching { Wearable.getMessageClient(app).sendMessage(nodo, Rutas.AVANCE + transferencia, avance.bytes()).await() }
            if (avance.etapa == Etapa.INSTALANDO) {
                try {
                    Instalador.instalar(app, archivo, p.sha256)
                } catch (_: Exception) {
                    archivo.delete()
                    Estado.mostrar(Pantalla.Reposo)
                }
            }
        } }
    }
}
