// Autoactualización (como TerFlix): revisa lo publicado en terwatch.duckdns.org y pone todo al día.
//   1. La app del reloj: si hay una más nueva, el teléfono la baja, la verifica y se la manda; el reloj se instala solo.
//   2. Las caras: si hay una versión más nueva de la cara que está en el reloj, la reemplaza (sigue puesta). Además deja
//      bajadas las favoritas y las últimas que miraste.
//   3. La app del teléfono: la baja y la verifica; se instala sola cuando no la estás usando (o al tocar "Instalar").
// Corre al abrir la app, cada 6 h con la app abierta y cada 15 min en segundo plano (TrabajoSegundoPlano).
package org.duckdns.terwatch.phone

import android.app.ActivityManager
import android.app.job.JobInfo
import android.app.job.JobScheduler
import android.content.ComponentName
import android.content.Context
import android.util.Log
import androidx.core.content.edit
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import org.duckdns.terwatch.actualizador.Instalador
import org.duckdns.terwatch.actualizador.Publicacion
import org.duckdns.terwatch.actualizador.Publicada
import java.io.File

object Sincronizacion {
    const val URL_VERSION = "https://terwatch.duckdns.org/version.json"
    private const val TAG = "TerwatchSincro"
    private const val TRABAJO_PERIODICO = 7201
    private const val TRABAJO_AL_SALIR = 7202
    private const val SEIS_HORAS = 6 * 60 * 60 * 1000L

    /** Versión nueva del teléfono, ya bajada y verificada, esperando instalarse. */
    data class Novedad(val versionName: String, val versionCode: Long, val notas: String, val apk: File, val sha256: String)

    private val _novedad = MutableStateFlow<Novedad?>(null)
    val novedad: StateFlow<Novedad?> = _novedad.asStateFlow()

    /** Qué pasó en la última revisión (para Ajustes). */
    private val _ultima = MutableStateFlow<String?>(null)
    val ultima: StateFlow<String?> = _ultima.asStateFlow()

    private val cerrojo = Mutex()

    suspend fun correr(ctx: Context, enPrimerPlano: Boolean): String = withContext(Dispatchers.IO) {
        if (!cerrojo.tryLock()) return@withContext "ya se está revisando"
        try {
            val app = ctx.applicationContext
            val pub = if (RedLocal.falta(app)) Result.failure(Exception(RedLocal.AVISO))
            else runCatching { Publicacion.leer(URL_VERSION) }
            val partes = mutableListOf<String>()
            val catalogo = Catalogo(app)
            partes += reloj(app, pub.getOrNull(), catalogo)
            if (pub.isSuccess) {
                val p = Preferidas(app, catalogo)
                runCatching { catalogo.ponerAlDia(p.favoritas.value + p.ultimas.value) }
                    .onFailure { if (it is CancellationException) throw it; Log.w(TAG, "no pude guardar las caras", it) }
            }
            partes += telefono(app, pub, enPrimerPlano)
            partes.joinToString(" · ").also {
                Log.i(TAG, it)
                _ultima.value = it
            }
        } finally {
            cerrojo.unlock()
        }
    }

    private suspend fun reloj(app: Context, pub: Publicada?, catalogo: Catalogo): String {
        val reloj = Reloj(app)
        val n = reloj.nodo() ?: return "reloj: no está cerca"
        val est = reloj.estado(n) ?: return "reloj: no contesta"
        // La app del reloj (una vez cada 6 h por versión, para no insistir si algo falla).
        if (pub?.reloj != null && pub.versionCode > est.versionApp && !intentoReciente(app, pub.versionCode)) {
            anotarIntento(app, pub.versionCode)
            val r = runCatching {
                val apk = Publicacion.bajar(pub.reloj!!, File(app.cacheDir, "actualizacion-reloj.apk"))
                Instalador.verificar(app, apk, pub.reloj!!.sha256, mayorQue = est.versionApp)
                reloj.mandarAppReloj(n, apk, pub.versionCode, pub.versionName, pub.reloj!!.sha256)
            }
            return r.fold(
                { err -> if (err == null) "reloj: actualizando a ${pub.versionName}" else "reloj: $err" },
                { "reloj: ${it.message}" },
            )
        }
        // Las caras: la que está en el reloj, si la app trae una versión más nueva.
        for (c in est.caras) {
            val cara = catalogo.porPaquete(c.paquete) ?: continue
            if (cara.version > c.version) {
                val paso = reloj.aplicarYEsperar(cara, catalogo)
                return "cara ${cara.nombre}: " + if (paso is Paso.Fallo) paso.texto else "actualizada a ${cara.versionNombre}"
            }
        }
        return "reloj: al día"
    }

    private fun telefono(app: Context, pub: Result<Publicada>, enPrimerPlano: Boolean): String {
        val p = pub.getOrElse { return "teléfono: ${it.message ?: "no pude revisar"}" }
        if (p.versionCode <= Instalador.codigo(app)) {
            _novedad.value = null
            return "teléfono: al día"
        }
        return try {
            val apk = Publicacion.bajar(p.telefono, File(app.cacheDir, "actualizacion-telefono.apk"))
            Instalador.verificar(app, apk, p.telefono.sha256)
            val nov = Novedad(p.versionName, p.versionCode, p.notas, apk, p.telefono.sha256)
            _novedad.value = nov
            if (!enPrimerPlano && !enUso(app)) {
                Instalador.instalar(app, apk, nov.sha256)
                "teléfono: instalando ${p.versionName}"
            } else {
                "teléfono: ${p.versionName} lista para instalar"
            }
        } catch (e: Exception) {
            "teléfono: ${e.message}"
        }
    }

    /** La app está a la vista: no se instala encima. */
    fun enUso(ctx: Context): Boolean =
        ctx.getSystemService(ActivityManager::class.java)?.runningAppProcesses.orEmpty().any {
            it.processName == ctx.packageName && it.importance <= ActivityManager.RunningAppProcessInfo.IMPORTANCE_VISIBLE
        }

    private fun prefs(ctx: Context) = ctx.getSharedPreferences("actualizacion", Context.MODE_PRIVATE)
    private fun intentoReciente(ctx: Context, codigo: Long) =
        System.currentTimeMillis() - prefs(ctx).getLong("reloj_$codigo", 0) < SEIS_HORAS
    private fun anotarIntento(ctx: Context, codigo: Long) = prefs(ctx).edit(commit = true) { putLong("reloj_$codigo", System.currentTimeMillis()) }

    /** Revisión cada 15 min en segundo plano (sigue después de reiniciar), o una sola apenas la app deja de verse. */
    fun programar(ctx: Context, alSalir: Boolean = false) {
        val js = ctx.getSystemService(JobScheduler::class.java) ?: return
        val servicio = ComponentName(ctx, TrabajoSegundoPlano::class.java)
        runCatching {
            if (alSalir) {
                js.schedule(
                    JobInfo.Builder(TRABAJO_AL_SALIR, servicio).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                        .setMinimumLatency(3_000).setOverrideDeadline(60_000).build(),
                )
            } else if (js.getPendingJob(TRABAJO_PERIODICO) == null) {
                js.schedule(
                    JobInfo.Builder(TRABAJO_PERIODICO, servicio).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                        .setPeriodic(15 * 60 * 1000L).setPersisted(true).build(),
                )
            }
        }.onFailure { Log.w(TAG, "no pude programar la revisión", it) }
    }
}
