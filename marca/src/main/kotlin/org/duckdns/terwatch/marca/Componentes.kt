// Piezas de la marca Ter: texto, kicker, regla, ícono, botón, línea de progreso, preview redondo y símbolo.
// Todo recto (radios 0/2/4) salvo el reloj: los previews de las caras y el aro del símbolo son círculos.
package org.duckdns.terwatch.marca

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.sizeIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/** Texto con la tipografía Ter (por defecto, cuerpo en color texto). */
@Composable
fun Texto(
    texto: String,
    modifier: Modifier = Modifier,
    estilo: TextStyle = Ter.tipo.cuerpo,
    color: Color = TerColor.texto,
    alineacion: TextAlign = TextAlign.Start,
    maxLineas: Int = Int.MAX_VALUE,
) {
    BasicText(
        text = texto,
        modifier = modifier,
        style = estilo.copy(color = color, textAlign = alineacion),
        maxLines = maxLineas,
        overflow = TextOverflow.Ellipsis,
    )
}

/** Kicker: mayúsculas, peso 600, espaciado 0,08 em, color texto2. */
@Composable
fun Kicker(texto: String, modifier: Modifier = Modifier, color: Color = TerColor.texto2) {
    Texto(texto.uppercase(), modifier, Ter.tipo.kicker, color, maxLineas = 1)
}

/** Regla horizontal de 2 dp. */
@Composable
fun Regla(modifier: Modifier = Modifier, color: Color = TerColor.borde) {
    Box(modifier.fillMaxWidth().height(TerRegla).background(color))
}

/** Ícono Lucide ([Lucide]): lienzo de 24, trazo de 2, puntas redondas y uniones en ángulo. */
@Composable
fun Icono(trazos: List<String>, modifier: Modifier = Modifier, tamano: Dp = 24.dp, color: Color = TerColor.texto) {
    val caminos = remember(trazos) { trazos.map { PathParser().parsePathString(it).toPath() } }
    Canvas(modifier.size(tamano)) {
        val k = size.minDimension / 24f
        scale(k, pivot = Offset.Zero) {
            val trazo = Stroke(width = 2f, cap = StrokeCap.Round, join = StrokeJoin.Miter)
            caminos.forEach { drawPath(it, color, style = trazo) }
        }
    }
}

enum class Variante { Primario, Secundario, Fantasma }

/**
 * Botón Ter. Primario usa el acento de la pantalla ([ConAcento]). Estados: hover y apretado cambian el fondo en 120 ms;
 * deshabilitado al 40 %. El área tocable es de 48 aunque el dibujo sea más chico.
 */
@Composable
fun Boton(
    texto: String?,
    alTocar: () -> Unit,
    modifier: Modifier = Modifier,
    variante: Variante = Variante.Primario,
    tamano: TerTamano = TerControl.grande,
    icono: List<String>? = null,
    habilitado: Boolean = true,
    descripcion: String? = texto,
    /** Que el botón dibujado ocupe todo el ancho (además de pasar `Modifier.fillMaxWidth()`). */
    lleno: Boolean = false,
) {
    val v = when (variante) {
        Variante.Primario -> Ter.acento.variante
        Variante.Secundario -> TerEstado.secundario
        Variante.Fantasma -> TerEstado.fantasma
    }
    val interaccion = remember { MutableInteractionSource() }
    val apretado by interaccion.collectIsPressedAsState()
    val encima by interaccion.collectIsHoveredAsState()
    val animar = tween<Color>(TerDuracion.rapida, easing = TerCurva)
    val fondo by animateColorAsState(
        when { !habilitado -> v.fondo; apretado -> v.apretado; encima -> v.hover; else -> v.fondo }, animar, label = "fondo",
    )
    val tinta by animateColorAsState(if (habilitado && (apretado || encima)) v.textoHover else v.texto, animar, label = "tinta")
    val soloIcono = texto == null
    Box(
        modifier
            .sizeIn(minWidth = TerControl.toque, minHeight = TerControl.toque)
            .alpha(if (habilitado) 1f else TerEstado.deshabilitado)
            .clickable(
                interactionSource = interaccion,
                indication = null,
                enabled = habilitado,
                role = Role.Button,
                onClickLabel = descripcion,
                onClick = alTocar,
            ),
        contentAlignment = Alignment.Center,
    ) {
        Row(
            Modifier
                .then(if (soloIcono) Modifier.size(tamano.alto) else Modifier.heightIn(min = tamano.alto))
                .then(if (lleno) Modifier.fillMaxWidth() else Modifier)
                .clip(RoundedCornerShape(TerRadio.r1))
                .background(fondo)
                .padding(horizontal = if (soloIcono) 0.dp else tamano.relleno),
            horizontalArrangement = Arrangement.spacedBy(TerEspacio.e2, Alignment.CenterHorizontally),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (icono != null) Icono(icono, tamano = tamano.icono, color = tinta)
            if (texto != null) {
                val estilo = if (tamano.alto >= TerControl.grande.alto) Ter.tipo.t4 else Ter.tipo.chico.copy(fontWeight = Ter.tipo.t4.fontWeight)
                Texto(texto, estilo = estilo, color = tinta, maxLineas = 1)
            }
        }
    }
}

/**
 * Línea de progreso de 2 dp. Con [progreso] entre 0 y 1 llena hasta ahí; con null corre un tramo de punta a punta
 * (no se sabe cuánto falta).
 */
@Composable
fun LineaProgreso(progreso: Float?, modifier: Modifier = Modifier, color: Color = Ter.acento.color) {
    val lleno by animateFloatAsState(progreso ?: 0f, tween(TerDuracion.lenta, easing = TerCurva), label = "progreso")
    val t = rememberInfiniteTransition(label = "indeterminado")
    val x by t.animateFloat(
        initialValue = -0.3f, targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(1200, easing = LinearEasing), RepeatMode.Restart), label = "tramo",
    )
    Canvas(modifier.fillMaxWidth().height(TerRegla)) {
        drawRect(TerColor.borde)
        if (progreso != null) {
            drawRect(color, size = Size(size.width * lleno, size.height))
        } else {
            val desde = (x * size.width).coerceAtLeast(0f)
            val hasta = ((x + 0.3f) * size.width).coerceAtMost(size.width)
            if (hasta > desde) drawRect(color, topLeft = Offset(desde, 0f), size = Size(hasta - desde, size.height))
        }
    }
}

/**
 * Preview de una cara: la única forma redonda de la app. Círculo con aro de 2 dp ([aro]: borde, o ámbar / el acento
 * de la cara cuando está puesta o seleccionada).
 */
@Composable
fun PreviewRedondo(
    imagen: ImageBitmap?,
    descripcion: String?,
    modifier: Modifier = Modifier,
    aro: Color = TerColor.borde,
) {
    Box(
        modifier
            .clip(CircleShape)
            .background(TerColor.negro)
            .border(TerRegla, aro, CircleShape)
            .padding(TerRegla),
        contentAlignment = Alignment.Center,
    ) {
        if (imagen != null) {
            Image(
                imagen, descripcion,
                modifier = Modifier.fillMaxSize().clip(CircleShape),
                contentScale = ContentScale.Crop,
            )
        }
    }
}

/**
 * Símbolo de Terwatch: la T de TerFlix (barra ámbar, pie crema) adentro de un aro de 2 dp color borde, que es la
 * esfera del reloj. Mismas proporciones que res/drawable/simbolo_frente.xml (lienzo de 108).
 */
@Composable
fun Simbolo(modifier: Modifier = Modifier, tamano: Dp = 48.dp) {
    Canvas(modifier.size(tamano)) {
        val k = size.minDimension / 108f
        val aro = TerRegla.toPx().coerceAtLeast(2f * k)
        drawCircle(TerColor.borde, radius = 31f * k, style = Stroke(width = aro))
        drawRect(TerColor.acento, topLeft = Offset(38f * k, 40.4f * k), size = Size(32f * k, 8.75f * k))
        drawRect(TerColor.texto, topLeft = Offset(49.57f * k, 49.15f * k), size = Size(8.86f * k, 18.45f * k))
    }
}

/** Nombre escrito: "Terwatch" en Archivo 800. */
@Composable
fun NombreTerwatch(modifier: Modifier = Modifier, estilo: TextStyle = Ter.tipo.t3) {
    Texto("Terwatch", modifier, estilo.copy(fontWeight = FontWeight(TerPeso.extra)), maxLineas = 1)
}
