// Piezas de la marca Ter: texto, kicker, regla, ícono, botón, línea de progreso, preview redondo y símbolo.
// Todo recto (radios 0/2/4) salvo el reloj: los previews de las caras y el aro del símbolo son círculos.
package org.duckdns.terwatch.marca

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.AnimationVector1D
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.PressInteraction
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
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
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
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

/** Kicker: mayúsculas, peso 600, espaciado 0,08 em, color texto2. Talkback lo toma como título para saltar de sección. */
@Composable
fun Kicker(texto: String, modifier: Modifier = Modifier, color: Color = TerColor.texto2) {
    Texto(texto.uppercase(), modifier.semantics { heading() }, Ter.tipo.kicker, color, maxLineas = 1)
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
 * Cuánto está hundido un control (0 suelto, 1 apretado). Baja en 80 ms al apoyar el dedo y vuelve con un rebote al
 * soltar; aunque el toque sea muy corto (en una lista Android avisa del apretado recién al soltar) se ve igual.
 */
@Composable
fun rememberHundido(interaccion: InteractionSource): Animatable<Float, AnimationVector1D> {
    val h = remember { Animatable(0f) }
    LaunchedEffect(interaccion) {
        var bajada: Job? = null
        interaccion.interactions.collect { i ->
            when (i) {
                is PressInteraction.Press -> bajada = launch { h.animateTo(1f, tween(80, easing = TerCurva)) }
                is PressInteraction.Release, is PressInteraction.Cancel -> {
                    val b = bajada
                    launch {
                        b?.join()
                        h.animateTo(0f, spring(dampingRatio = 0.5f, stiffness = Spring.StiffnessMediumLow))
                    }
                }
            }
        }
    }
    return h
}

/**
 * Algo que se toca (una tarjeta, un preview): se achica un poco mientras está apretado, vibra apenas al tocarlo y
 * Talkback lo lee como botón. [etiqueta] dice qué pasa al tocarlo ("ver la cara"), no qué es.
 */
@Composable
fun Modifier.tocable(
    etiqueta: String? = null,
    habilitado: Boolean = true,
    escala: Float = 0.96f,
    vibracion: HapticFeedbackType? = HapticFeedbackType.VirtualKey,
    alTocar: () -> Unit,
): Modifier {
    val interaccion = remember { MutableInteractionSource() }
    val h = rememberHundido(interaccion)
    val vibrar = LocalHapticFeedback.current
    return this
        .graphicsLayer {
            val e = 1f - (1f - escala) * h.value
            scaleX = e; scaleY = e
        }
        .clickable(interaccion, null, enabled = habilitado, role = Role.Button, onClickLabel = etiqueta) {
            vibracion?.let { vibrar.performHapticFeedback(it) }
            alTocar()
        }
}

/**
 * Botón Ter. Primario usa el acento de la pantalla ([ConAcento]). Al apretarlo se hunde (se achica un 4 % y oscurece)
 * y vibra apenas; deshabilitado al 40 %. El área tocable es de 48 aunque el dibujo sea más chico.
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
    /** Lo que lee Talkback en lugar del texto. Obligatoria si el botón es sólo un ícono. */
    descripcion: String? = null,
    /** Que el botón dibujado ocupe todo el ancho (además de pasar `Modifier.fillMaxWidth()`). */
    lleno: Boolean = false,
    /** Vibración al tocar (null: ninguna). La acción principal de una pantalla puede usar Confirm. */
    vibracion: HapticFeedbackType? = HapticFeedbackType.VirtualKey,
) {
    val v = when (variante) {
        Variante.Primario -> Ter.acento.variante
        Variante.Secundario -> TerEstado.secundario
        Variante.Fantasma -> TerEstado.fantasma
    }
    val interaccion = remember { MutableInteractionSource() }
    val h = rememberHundido(interaccion)
    val encima by interaccion.collectIsHoveredAsState()
    val base by animateColorAsState(
        if (habilitado && encima) v.hover else v.fondo, tween(TerDuracion.rapida, easing = TerCurva), label = "fondo",
    )
    val hundido = h.value.coerceIn(0f, 1f)
    val tinta = if (habilitado && encima) v.textoHover else lerp(v.texto, v.textoHover, hundido)
    val vibrar = LocalHapticFeedback.current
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
            ) {
                vibracion?.let { vibrar.performHapticFeedback(it) }
                alTocar()
            }
            .then(if (descripcion != null) Modifier.semantics { contentDescription = descripcion } else Modifier),
        contentAlignment = Alignment.Center,
    ) {
        Row(
            Modifier
                .then(if (soloIcono) Modifier.size(tamano.alto) else Modifier.heightIn(min = tamano.alto))
                .then(if (lleno) Modifier.fillMaxWidth() else Modifier)
                .graphicsLayer {
                    val e = 1f - 0.04f * h.value
                    scaleX = e; scaleY = e
                    shape = RoundedCornerShape(TerRadio.r1); clip = true
                }
                .drawBehind { drawRect(lerp(base, v.apretado, h.value.coerceIn(0f, 1f))) }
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
    val colorAro by animateColorAsState(aro, tween(TerDuracion.media, easing = TerCurva), label = "aro")
    Box(
        modifier
            .clip(CircleShape)
            .background(TerColor.negro)
            .border(TerRegla, colorAro, CircleShape)
            .padding(TerRegla),
        contentAlignment = Alignment.Center,
    ) {
        // Fundido al llegar la imagen (se carga aparte) y al cambiar entre modo normal y ambiente.
        Crossfade(imagen, animationSpec = tween(TerDuracion.media, easing = TerCurva), label = "preview") { img ->
            if (img != null) {
                Image(img, descripcion, modifier = Modifier.fillMaxSize().clip(CircleShape), contentScale = ContentScale.Crop)
            } else {
                Box(Modifier.fillMaxSize())
            }
        }
    }
}

/**
 * Símbolo de Terwatch: un reloj de malla ámbar con el aro crema y las agujas a las 10:10 (horas crema, minutos ámbar).
 * Mismas medidas que res/drawable/simbolo_frente.xml (lienzo de 108).
 */
@Composable
fun Simbolo(modifier: Modifier = Modifier, tamano: Dp = 48.dp) {
    Canvas(modifier.size(tamano)) {
        val k = size.minDimension / 108f
        fun p(x: Float, y: Float) = Offset(x * k, y * k)
        val esquina = androidx.compose.ui.geometry.CornerRadius(2f * k)
        drawRoundRect(TerColor.acento, p(41f, 20f), Size(26f * k, 18f * k), esquina)
        drawRoundRect(TerColor.acento, p(41f, 70f), Size(26f * k, 18f * k), esquina)
        drawRoundRect(TerColor.texto, p(79f, 50f), Size(5f * k, 8f * k), androidx.compose.ui.geometry.CornerRadius(k))
        drawCircle(TerColor.fondo, radius = 24f * k, center = p(54f, 54f))
        drawCircle(TerColor.texto, radius = 24f * k, center = p(54f, 54f), style = Stroke(width = 5f * k))
        drawRect(TerColor.texto3, p(52.5f, 35f), Size(3f * k, 5f * k))
        drawLine(TerColor.texto, p(54f, 54f), p(44.67f, 48.17f), strokeWidth = 4.5f * k, cap = StrokeCap.Square)
        drawLine(TerColor.acento, p(54f, 54f), p(68.29f, 45.75f), strokeWidth = 4.5f * k, cap = StrokeCap.Square)
        drawCircle(TerColor.acento, radius = 3.4f * k, center = p(54f, 54f))
    }
}

/** Nombre escrito: "Terwatch" en Archivo 800. */
@Composable
fun NombreTerwatch(modifier: Modifier = Modifier, estilo: TextStyle = Ter.tipo.t3) {
    Texto("Terwatch", modifier, estilo.copy(fontWeight = FontWeight(TerPeso.extra)), maxLineas = 1)
}
