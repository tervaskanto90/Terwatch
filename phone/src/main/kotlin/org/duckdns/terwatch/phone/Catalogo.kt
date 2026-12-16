// Las caras que trae la app (las arma scripts/compilar.sh en assets/caras/<id>/: cara.apk, token.txt, ficha.json y
// los dos previews).
package org.duckdns.terwatch.phone

import android.content.Context
import android.graphics.BitmapFactory
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.duckdns.terwatch.protocolo.paqueteDeCara
import org.json.JSONObject
import java.io.File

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
) {
    val paquete: String get() = paqueteDeCara(id)
}

class Catalogo(ctx: Context) {
    private val app = ctx.applicationContext
    private val assets = app.assets
    private val imagenes = mutableMapOf<String, ImageBitmap?>()

    val caras: List<Cara> by lazy {
        val ids = runCatching { assets.open("caras/lista.txt").bufferedReader().readLines() }.getOrDefault(emptyList())
        ids.map { it.trim() }.filter { it.isNotEmpty() }.mapNotNull { id -> runCatching { leerFicha(id) }.getOrNull() }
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
        )
    }

    /** Preview de la cara (o del modo ambiente). Se guarda en memoria después de la primera vez. */
    fun preview(id: String, ambiente: Boolean = false): ImageBitmap? = synchronized(imagenes) {
        val archivo = if (ambiente) "preview_ambiente.png" else "preview.png"
        imagenes.getOrPut("$id/$archivo") {
            runCatching { assets.open("caras/$id/$archivo").use { BitmapFactory.decodeStream(it)?.asImageBitmap() } }.getOrNull()
        }
    }

    fun token(id: String): String = assets.open("caras/$id/token.txt").bufferedReader().readText().trim()

    /** Copia el APK de la cara a un archivo (el canal de Wear manda archivos, no assets). */
    suspend fun apk(id: String): File = withContext(Dispatchers.IO) {
        val f = File(File(app.cacheDir, "caras").apply { mkdirs() }, "$id.apk")
        assets.open("caras/$id/cara.apk").use { i -> f.outputStream().use { o -> i.copyTo(o) } }
        f
    }

    private fun color(hex: String): Color = runCatching { Color(android.graphics.Color.parseColor(hex)) }.getOrDefault(Color(0xFFF2A33C))
}
