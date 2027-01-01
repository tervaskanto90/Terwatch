// Las caras que trae la app (las arma scripts/compilar.sh en assets/caras/<id>/: cara.apk, token.txt, ficha.json y
// los dos previews).
package org.duckdns.terwatch.phone

import android.content.Context
import android.graphics.BitmapFactory
import android.util.LruCache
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
    /** Día en que se sumó (AAAA-MM-DD), o vacío en las primeras 80. */
    val agregada: String = "",
    /** De qué se trata (Clima, Argentina, Juegos…), para los filtros. Muchas no tienen. */
    val temas: List<String> = emptyList(),
) {
    val paquete: String get() = paqueteDeCara(id)
}

class Catalogo(ctx: Context) {
    private val app = ctx.applicationContext
    private val assets = app.assets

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

    /** Copia el APK de la cara a un archivo (el canal de Wear manda archivos, no assets). */
    suspend fun apk(id: String): File = withContext(Dispatchers.IO) {
        val f = File(File(app.cacheDir, "caras").apply { mkdirs() }, "$id.apk")
        assets.open("caras/$id/cara.apk").use { i -> f.outputStream().use { o -> i.copyTo(o) } }
        f
    }

    private fun color(hex: String): Color = runCatching { Color(android.graphics.Color.parseColor(hex)) }.getOrDefault(Color(0xFFF2A33C))
}
