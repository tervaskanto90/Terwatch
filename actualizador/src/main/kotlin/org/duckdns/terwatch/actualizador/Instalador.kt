// Verificar e instalar una versión nueva de la propia app (copiado de terflix-actualizador, sin la parte de red).
// Lo usan el reloj (el APK llega desde el teléfono) y el teléfono (lo baja de terwatch.duckdns.org, Etapa 4).
package org.duckdns.terwatch.actualizador

import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInfo
import android.content.pm.PackageInstaller
import android.content.pm.PackageManager
import android.util.Log
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import java.io.File
import java.security.MessageDigest

object Instalador {
    const val TAG = "TerwatchActualizador"

    class Falla(mensaje: String) : Exception(mensaje)

    /** Qué pasó con la última instalación (la pantalla lo muestra). */
    sealed interface Resultado {
        data object Nada : Resultado
        data object Instalando : Resultado
        /** Android pide que la persona confirme: `confirmar` abre el diálogo. */
        data class Confirmar(val confirmar: Intent) : Resultado
        data class Fallo(val texto: String) : Resultado
    }

    private val _resultado = MutableStateFlow<Resultado>(Resultado.Nada)
    val resultado: StateFlow<Resultado> = _resultado.asStateFlow()
    internal fun anotar(r: Resultado) { _resultado.value = r }

    fun instalada(ctx: Context): PackageInfo =
        ctx.packageManager.getPackageInfo(ctx.packageName, PackageManager.GET_SIGNING_CERTIFICATES)

    fun codigo(ctx: Context): Long = instalada(ctx).longVersionCode

    fun sha256(f: File): String {
        val md = MessageDigest.getInstance("SHA-256")
        f.inputStream().use { s ->
            val buf = ByteArray(65536)
            while (true) { val n = s.read(buf); if (n < 0) break; md.update(buf, 0, n) }
        }
        return hex(md.digest())
    }

    private fun hex(b: ByteArray) = b.joinToString("") { "%02x".format(it) }

    /** Huellas SHA-256 de los certificados (historial incluido). */
    private fun huellas(i: PackageInfo?): Set<String> {
        val s = i?.signingInfo ?: return emptySet()
        val certs = if (s.hasMultipleSigners()) s.apkContentsSigners else s.signingCertificateHistory
        return certs.orEmpty().map { hex(MessageDigest.getInstance("SHA-256").digest(it.toByteArray())) }.toSet()
    }

    /** SHA-256 del certificado vigente, como lo muestra docs/FIRMA.md ("2C:C7:00:…"). */
    fun huellaFirma(ctx: Context): String? = try {
        instalada(ctx).signingInfo?.signingCertificateHistory?.lastOrNull()?.let { c ->
            MessageDigest.getInstance("SHA-256").digest(c.toByteArray()).joinToString(":") { "%02X".format(it) }
        }
    } catch (_: Exception) { null }

    /**
     * Revisa que el APK sea una versión de esta misma app más nueva que [mayorQue] (por defecto, la instalada),
     * firmada con la misma clave, y que su SHA-256 sea el anunciado. El teléfono lo usa también para el APK del reloj
     * (mismo paquete y misma clave). Tira Falla con un texto para la persona si algo no cierra.
     */
    fun verificar(ctx: Context, apk: File, shaEsperado: String, mayorQue: Long = codigo(ctx)) {
        if (sha256(apk) != shaEsperado.lowercase()) throw Falla("La versión nueva llegó dañada. Se vuelve a probar más tarde.")
        val nueva = ctx.packageManager.getPackageArchiveInfo(apk.absolutePath, PackageManager.GET_SIGNING_CERTIFICATES)
            ?: throw Falla("El archivo de la versión nueva no es válido. Se vuelve a probar más tarde.")
        if (nueva.packageName != ctx.packageName) throw Falla("El archivo es de otra app. No se instala.")
        if (nueva.longVersionCode <= mayorQue) throw Falla("Ya tenés esta versión o una más nueva.")
        val h = huellas(nueva)
        if (h.isEmpty() || h != huellas(instalada(ctx))) throw Falla("La versión nueva no está firmada con la clave de Terwatch. No se instala.")
    }

    /** versionCode de un APK (0 si no se puede leer). */
    fun codigoDe(ctx: Context, apk: File): Long =
        ctx.packageManager.getPackageArchiveInfo(apk.absolutePath, 0)?.longVersionCode ?: 0

    /**
     * Instala con PackageInstaller, sin confirmación cuando Android lo permite. El hash se vuelve a calcular mientras
     * se copia a la sesión: si no coincide, se abandona.
     */
    fun instalar(ctx: Context, apk: File, sha: String) {
        val pi = ctx.packageManager.packageInstaller
        val params = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL).apply {
            setAppPackageName(ctx.packageName)
            setSize(apk.length())
            setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED)
        }
        val id = pi.createSession(params)
        val sesion = pi.openSession(id)
        try {
            val md = MessageDigest.getInstance("SHA-256")
            sesion.openWrite("terwatch.apk", 0, apk.length()).use { out ->
                apk.inputStream().use { s ->
                    val buf = ByteArray(65536)
                    while (true) { val n = s.read(buf); if (n < 0) break; md.update(buf, 0, n); out.write(buf, 0, n) }
                }
                sesion.fsync(out)
            }
            if (hex(md.digest()) != sha.lowercase()) throw Falla("El archivo cambió mientras se instalaba. Se vuelve a probar más tarde.")
            val receptor = PendingIntent.getBroadcast(
                ctx, id, Intent(ctx, ResultadoInstalacion::class.java).setPackage(ctx.packageName),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE,
            )
            anotar(Resultado.Instalando)
            sesion.commit(receptor.intentSender)
            Log.i(TAG, "instalando ${apk.name}")
        } catch (t: Throwable) {
            runCatching { sesion.abandon() }
            throw t
        } finally {
            sesion.close()
        }
    }

    /** Si se actualiza sin preguntar: sólo si la instaló ella misma (o Android la reconoce como su instaladora). */
    fun instalaSola(ctx: Context): Boolean = try {
        ctx.packageManager.getInstallSourceInfo(ctx.packageName).installingPackageName == ctx.packageName
    } catch (_: Exception) { false }
}

/** Resultado de PackageInstaller. */
class ResultadoInstalacion : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val estado = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE)
        val mensaje = intent.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE).orEmpty()
        Log.i(Instalador.TAG, "resultado: $estado $mensaje")
        Instalador.anotar(
            when (estado) {
                PackageInstaller.STATUS_PENDING_USER_ACTION ->
                    intent.getParcelableExtra(Intent.EXTRA_INTENT, Intent::class.java)?.let { Instalador.Resultado.Confirmar(it) }
                        ?: Instalador.Resultado.Fallo("Android no dejó instalar la versión nueva. Se vuelve a probar más tarde.")
                PackageInstaller.STATUS_SUCCESS -> Instalador.Resultado.Nada
                PackageInstaller.STATUS_FAILURE_ABORTED -> Instalador.Resultado.Fallo("Se canceló la actualización. Se vuelve a probar más tarde.")
                else -> Instalador.Resultado.Fallo("No se pudo instalar la versión nueva. Se vuelve a probar más tarde.")
            },
        )
    }
}

/** La versión nueva quedó instalada. */
class AppActualizada : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != Intent.ACTION_MY_PACKAGE_REPLACED) return
        Log.i(Instalador.TAG, "app actualizada")
        context.cacheDir.listFiles { f -> f.name.startsWith("actualizacion") }?.forEach { it.delete() }
    }
}
