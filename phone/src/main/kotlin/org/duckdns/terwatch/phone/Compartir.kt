// Compartir una cara: la imagen y el nombre, con la hoja de compartir de Android.
package org.duckdns.terwatch.phone

import android.content.ClipData
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import androidx.core.content.FileProvider
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File

/** Lo que acompaña a la imagen: el nombre y la primera frase de la descripción. */
internal fun textoParaCompartir(nombre: String, descripcion: String): String {
    val frase = descripcion.trim().split(Regex("(?<=[.!])\\s+")).first()
    return if (frase.isEmpty()) "$nombre, una cara de Terwatch." else "$nombre, una cara de Terwatch. $frase"
}

/** Abre la hoja de compartir con la imagen de la [cara]. Si algo falla (sin lugar en el teléfono), no pasa nada. */
internal suspend fun compartir(ctx: Context, cara: Cara) {
    val imagen = withContext(Dispatchers.IO) { runCatching { imagenParaCompartir(ctx, cara.id) }.getOrNull() } ?: return
    val uri = FileProvider.getUriForFile(ctx, "${ctx.packageName}.compartir", imagen)
    val mandar = Intent(Intent.ACTION_SEND)
        .setType("image/png")
        .putExtra(Intent.EXTRA_STREAM, uri)
        .putExtra(Intent.EXTRA_TEXT, textoParaCompartir(cara.nombre, cara.descripcion))
        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    // Con ClipData la hoja muestra la imagen y el permiso llega a la app elegida.
    mandar.clipData = ClipData.newRawUri(cara.nombre, uri)
    runCatching { ctx.startActivity(Intent.createChooser(mandar, null)) }
}

/** El preview sobre negro y con aire alrededor: las esquinas transparentes quedan feas en un chat. */
private fun imagenParaCompartir(ctx: Context, id: String): File {
    val cara = ctx.assets.open("caras/$id/preview.webp").use { BitmapFactory.decodeStream(it) } ?: error("sin preview")
    val aire = cara.width / 12
    val lienzo = Bitmap.createBitmap(cara.width + aire * 2, cara.height + aire * 2, Bitmap.Config.ARGB_8888)
    Canvas(lienzo).apply {
        drawColor(Color.BLACK)
        drawBitmap(cara, aire.toFloat(), aire.toFloat(), Paint(Paint.FILTER_BITMAP_FLAG))
    }
    val archivo = File(File(ctx.cacheDir, "compartir").apply { mkdirs() }, "terwatch-$id.png")
    archivo.outputStream().use { lienzo.compress(Bitmap.CompressFormat.PNG, 100, it) }
    return archivo
}
