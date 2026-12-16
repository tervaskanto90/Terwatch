// Instalar, reemplazar, poner y quitar caras con Watch Face Push.
//
// Reglas de Android (docs/PLAN.md §2): cada app tiene pocos lugares para caras (uno en Wear OS 6), y la puede dejar
// puesta con setWatchFaceAsActive una sola vez. Por eso Terwatch tiene una sola cara en el reloj a la vez: aplicar
// otra reemplaza la que está (updateWatchFace en el mismo lugar), y si la de Terwatch estaba puesta, sigue puesta.
package org.duckdns.terwatch.wear

import android.content.Context
import android.util.Log
import android.content.pm.PackageManager
import android.os.ParcelFileDescriptor
import androidx.core.content.ContextCompat
import androidx.core.content.pm.PackageInfoCompat
import androidx.wear.watchfacepush.WatchFacePushManager
import androidx.wear.watchfacepush.WatchFacePushManager.AddWatchFaceException
import androidx.wear.watchfacepush.WatchFacePushManager.SetWatchFaceAsActiveException
import androidx.wear.watchfacepush.WatchFacePushManager.UpdateWatchFaceException
import androidx.wear.watchfacepush.WatchFacePushManagerFactory
import org.duckdns.terwatch.protocolo.Activacion
import org.duckdns.terwatch.protocolo.Avance
import org.duckdns.terwatch.protocolo.CaraEnReloj
import org.duckdns.terwatch.protocolo.Etapa
import org.duckdns.terwatch.protocolo.EstadoReloj
import org.duckdns.terwatch.protocolo.PedidoAplicar
import java.io.File

const val TAG = "Terwatch"
const val PERMISO_ACTIVAR = "com.google.wear.permission.SET_PUSHED_WATCH_FACE_AS_ACTIVE"

class Caras(private val ctx: Context) {
    val prefs = Preferencias(ctx)
    val soportado: Boolean get() = WatchFacePushManagerFactory.isSupported()
    private val wfp: WatchFacePushManager by lazy { WatchFacePushManagerFactory.createWatchFacePushManager(ctx) }

    fun version(): Pair<Long, String> {
        val i = ctx.packageManager.getPackageInfo(ctx.packageName, 0)
        return PackageInfoCompat.getLongVersionCode(i) to (i.versionName ?: "")
    }

    fun permisoConcedido() = ContextCompat.checkSelfPermission(ctx, PERMISO_ACTIVAR) == PackageManager.PERMISSION_GRANTED

    /** Qué hace falta para que una cara de Terwatch quede puesta, sabiendo si ya hay una puesta. */
    fun activacion(yaPuesta: Boolean): Activacion = when {
        yaPuesta -> Activacion.AUTOMATICA
        prefs.activacionUsada -> Activacion.A_MANO
        permisoConcedido() -> Activacion.AUTOMATICA
        prefs.permisoDenegado -> Activacion.A_MANO
        else -> Activacion.PERMISO
    }

    private suspend fun puesta(paquete: String) = try { wfp.isWatchFaceActive(paquete) } catch (_: Exception) { false }

    suspend fun estado(): EstadoReloj {
        val (v, vn) = version()
        if (!soportado) return EstadoReloj(false, v, vn, emptyList(), 0, Activacion.A_MANO)
        val r = wfp.listWatchFaces()
        val caras = r.installedWatchFaceDetails.map {
            CaraEnReloj(it.packageName, prefs.nombre(it.packageName), it.versionCode, puesta(it.packageName))
        }
        return EstadoReloj(true, v, vn, caras, r.remainingSlotCount, activacion(caras.any { it.puesta }))
    }

    /**
     * Instala la cara del pedido (o reemplaza la de Terwatch que haya) y, si puede, la deja puesta.
     * Lo que hace falta para dejarla puesta se decide ANTES de instalar: justo después, Android puede contestar mal
     * si la cara está puesta.
     */
    suspend fun instalar(apk: File, pedido: PedidoAplicar): Avance {
        if (!soportado) return error(pedido, "Este reloj no deja instalar caras desde apps. Necesita Wear OS 6 o más nuevo.")
        val r = wfp.listWatchFaces()
        val instaladas = r.installedWatchFaceDetails
        val laPuesta = instaladas.firstOrNull { puesta(it.packageName) }
        val estrategia = activacion(laPuesta != null)
        val misma = instaladas.firstOrNull { it.packageName == pedido.paquete }
        val detalles = try {
            ParcelFileDescriptor.open(apk, ParcelFileDescriptor.MODE_READ_ONLY).use { fd ->
                when {
                    // La puesta es de Terwatch: se reemplaza en su lugar y sigue puesta. Si la nueva ya estaba en otro
                    // lugar, ese se libera antes (no puede haber dos con el mismo paquete).
                    laPuesta != null -> {
                        if (misma != null && misma.slotId != laPuesta.slotId) wfp.removeWatchFace(misma.slotId)
                        wfp.updateWatchFace(laPuesta.slotId, fd, pedido.token)
                    }
                    misma != null -> wfp.updateWatchFace(misma.slotId, fd, pedido.token)
                    instaladas.isNotEmpty() -> wfp.updateWatchFace(instaladas.first().slotId, fd, pedido.token)
                    else -> wfp.addWatchFace(fd, pedido.token)
                }
            }
        } catch (e: AddWatchFaceException) {
            Log.w(TAG, "addWatchFace: código ${e.errorCode}", e)
            return error(pedido, textoError(e.errorCode, token = AddWatchFaceException.ERROR_INVALID_VALIDATION_TOKEN))
        } catch (e: UpdateWatchFaceException) {
            Log.w(TAG, "updateWatchFace: código ${e.errorCode}", e)
            return error(pedido, textoError(e.errorCode, token = UpdateWatchFaceException.ERROR_INVALID_VALIDATION_TOKEN))
        } catch (e: Exception) {
            Log.w(TAG, "instalar", e)
            return error(pedido, "No pude instalar la cara. Probá de nuevo y, si sigue, reiniciá el reloj.")
        }
        prefs.guardarNombre(detalles.packageName, pedido.nombre)
        if (laPuesta != null) return Avance(pedido.transferencia, Etapa.LISTO, puesta = true)
        if (estrategia == Activacion.AUTOMATICA && activar(detalles.slotId)) {
            return Avance(pedido.transferencia, Etapa.LISTO, puesta = true)
        }
        val falta = if (estrategia == Activacion.PERMISO) Activacion.PERMISO else Activacion.A_MANO
        return Avance(pedido.transferencia, Etapa.LISTO, puesta = false, activacion = falta)
    }

    /** Deja puesta la cara de Terwatch que esté instalada (después de aceptar el permiso). */
    suspend fun activarLaInstalada(): Boolean {
        val slot = wfp.listWatchFaces().installedWatchFaceDetails.firstOrNull()?.slotId ?: return false
        return activar(slot)
    }

    /** setWatchFaceAsActive: anda una sola vez por app. */
    private suspend fun activar(slot: String): Boolean = try {
        wfp.setWatchFaceAsActive(slot)
        prefs.activacionUsada = true
        Log.i(TAG, "cara puesta ($slot)")
        true
    } catch (e: SetWatchFaceAsActiveException) {
        Log.w(TAG, "setWatchFaceAsActive: código ${e.errorCode}", e)
        if (e.errorCode == SetWatchFaceAsActiveException.ERROR_MAXIMUM_ATTEMPTS_REACHED) prefs.activacionUsada = true
        false
    } catch (e: Exception) {
        Log.w(TAG, "setWatchFaceAsActive", e)
        false
    }

    suspend fun quitar(paquete: String): Boolean {
        val d = wfp.listWatchFaces().installedWatchFaceDetails.firstOrNull { it.packageName == paquete } ?: return true
        return try { wfp.removeWatchFace(d.slotId); true } catch (_: Exception) { false }
    }

    private fun textoError(codigo: Int, token: Int) = when (codigo) {
        token -> "El reloj no aceptó la cara. Volvé a armarla con compilar.sh y publicala de nuevo."
        else -> "No pude instalar la cara (código $codigo). Probá de nuevo y, si sigue, reiniciá el reloj."
    }

    private fun error(p: PedidoAplicar, texto: String) = Avance(p.transferencia, Etapa.ERROR, error = texto)
}
