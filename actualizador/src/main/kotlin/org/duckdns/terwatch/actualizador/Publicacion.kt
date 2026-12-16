// Lo que está publicado en terwatch.duckdns.org (lo escribe scripts/publicar.sh) y la descarga de los APK.
// Sólo HTTPS y sin redirecciones, como TerFlix.
package org.duckdns.terwatch.actualizador

import org.json.JSONException
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL

/** Un APK publicado. */
data class Archivo(val url: String, val sha256: String, val tamano: Long)

/** version.json: la misma versión para teléfono y reloj. */
data class Publicada(
    val versionCode: Long,
    val versionName: String,
    val notas: String,
    val telefono: Archivo,
    val reloj: Archivo?,
)

object Publicacion {
    private const val TAMANO_MAXIMO = 100L * 1024 * 1024

    private fun conexion(url: String): HttpURLConnection {
        if (!url.lowercase().startsWith("https://")) throw Instalador.Falla("Sólo se actualiza por HTTPS.")
        return (URL(url).openConnection() as HttpURLConnection).apply {
            connectTimeout = 8_000
            readTimeout = 30_000
            instanceFollowRedirects = false
            setRequestProperty("User-Agent", "Terwatch actualizador")
        }
    }

    fun leer(url: String): Publicada {
        val c = conexion(url)
        val texto = try {
            if (c.responseCode != 200) throw Instalador.Falla("El servidor de actualizaciones contestó ${c.responseCode}. Se vuelve a probar más tarde.")
            c.inputStream.bufferedReader().readText().take(64_000)
        } finally {
            c.disconnect()
        }
        return interpretar(texto, url)
    }

    /** Lee un version.json. Las direcciones de los APK son relativas a [url]. */
    fun interpretar(texto: String, url: String): Publicada {
        val j = try { JSONObject(texto) } catch (_: JSONException) {
            throw Instalador.Falla("No entiendo lo que publicó el servidor. Se vuelve a probar más tarde.")
        }
        fun archivo(nombre: String): Archivo? {
            val a = j.optJSONObject(nombre) ?: return null
            val apk = a.optString("apk")
            val sha = a.optString("sha256").lowercase()
            if (apk.isEmpty() || !Regex("[0-9a-f]{64}").matches(sha)) return null
            val u = URL(URL(url), apk).toString()
            if (!u.startsWith("https://")) return null
            return Archivo(u, sha, a.optLong("tamano"))
        }
        if (!j.has("versionCode")) throw Instalador.Falla("Lo publicado no dice la versión. Se vuelve a probar más tarde.")
        return Publicada(
            versionCode = j.getLong("versionCode"),
            versionName = j.optString("versionName"),
            notas = j.optString("notas"),
            telefono = archivo("telefono") ?: throw Instalador.Falla("Lo publicado no trae la app del teléfono. Se vuelve a probar más tarde."),
            reloj = archivo("reloj"),
        )
    }

    /** Baja un APK a [destino] (si ya está y el SHA-256 coincide, no lo vuelve a bajar). */
    fun bajar(a: Archivo, destino: File): File {
        if (destino.isFile && Instalador.sha256(destino) == a.sha256) return destino
        if (a.tamano > TAMANO_MAXIMO) throw Instalador.Falla("La versión publicada es demasiado grande. No se baja.")
        val tmp = File(destino.path + ".bajando")
        val c = conexion(a.url)
        try {
            if (c.responseCode != 200) throw Instalador.Falla("No pude bajar la versión nueva (${c.responseCode}). Se vuelve a probar más tarde.")
            var total = 0L
            tmp.outputStream().use { out ->
                c.inputStream.use { s ->
                    val buf = ByteArray(65536)
                    while (true) {
                        val n = s.read(buf); if (n < 0) break
                        total += n
                        if (total > TAMANO_MAXIMO) throw Instalador.Falla("La versión publicada es demasiado grande. No se baja.")
                        out.write(buf, 0, n)
                    }
                }
            }
        } finally {
            c.disconnect()
        }
        if (a.tamano > 0 && tmp.length() != a.tamano) { tmp.delete(); throw Instalador.Falla("La descarga quedó incompleta. Se vuelve a probar más tarde.") }
        if (Instalador.sha256(tmp) != a.sha256) { tmp.delete(); throw Instalador.Falla("La descarga llegó dañada. Se vuelve a probar más tarde.") }
        destino.delete()
        if (!tmp.renameTo(destino)) throw Instalador.Falla("No pude guardar la versión nueva. Se vuelve a probar más tarde.")
        return destino
    }
}
