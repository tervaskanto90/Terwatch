package org.duckdns.terwatch.wear

import android.content.Context
import android.os.PowerManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob

/**
 * Donde corren las instalaciones. Es del proceso, no del servicio: Android cierra el `Oyente` apenas contesta, y si
 * la instalación dependiera de él quedaría cortada a la mitad (pasó en el emulador, ver docs/PROGRESO.md).
 */
object Trabajo {
    val alcance = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    /** Mantiene el reloj despierto mientras dura `bloque` (como mucho 5 minutos). */
    suspend fun <T> despierto(ctx: Context, bloque: suspend () -> T): T {
        val pm = ctx.getSystemService(Context.POWER_SERVICE) as PowerManager
        val w = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "terwatch:instalando")
        w.acquire(5 * 60_000L)
        try {
            return bloque()
        } finally {
            if (w.isHeld) w.release()
        }
    }
}
