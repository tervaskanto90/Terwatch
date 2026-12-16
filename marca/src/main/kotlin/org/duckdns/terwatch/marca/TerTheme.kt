// Tema propio de las apps Ter en Compose. No usa Material: formas de 0/2/4, sin elevación ni sombras, sin onda
// (ripple) al tocar, sin colores dinámicos del sistema. Los colores y medidas salen de Tokens.kt.
package org.duckdns.terwatch.marca

import androidx.compose.foundation.LocalIndication
import androidx.compose.foundation.IndicationNodeFactory
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.node.DelegatableNode
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.em

/** Archivo empaquetada (400, 600, 700 y 800), generada por scripts/fuentes.sh. */
val Archivo = FontFamily(
    Font(R.font.archivo_regular, FontWeight(TerPeso.normal)),
    Font(R.font.archivo_semibold, FontWeight(TerPeso.semi)),
    Font(R.font.archivo_bold, FontWeight(TerPeso.negrita)),
    Font(R.font.archivo_extrabold, FontWeight(TerPeso.extra)),
)

private fun estilo(tamano: TextUnit, peso: Int, espaciado: TextUnit = TextUnit.Unspecified) = TextStyle(
    fontFamily = Archivo,
    fontWeight = FontWeight(peso),
    fontSize = tamano,
    letterSpacing = espaciado,
    lineHeight = tamano * 1.3f,
    lineHeightStyle = LineHeightStyle(LineHeightStyle.Alignment.Center, LineHeightStyle.Trim.None),
)

/** Escala de texto del teléfono. */
@Immutable
class TerTipografia(
    val display: TextStyle = estilo(TerTelefono.display, TerPeso.extra),
    val t1: TextStyle = estilo(TerTelefono.t1, TerPeso.extra),
    val t2: TextStyle = estilo(TerTelefono.t2, TerPeso.negrita),
    val t3: TextStyle = estilo(TerTelefono.t3, TerPeso.negrita),
    val t4: TextStyle = estilo(TerTelefono.t4, TerPeso.semi),
    val cuerpo: TextStyle = estilo(TerTelefono.cuerpo, TerPeso.normal),
    val chico: TextStyle = estilo(TerTelefono.chico, TerPeso.normal),
    val meta: TextStyle = estilo(TerTelefono.meta, TerPeso.normal),
    /** Se escribe en mayúsculas (lo hace [Kicker]). */
    val kicker: TextStyle = estilo(TerTelefono.kicker, TerPeso.semi, TerTelefono.kickerEspaciadoEm.em),
)

/** Acento de la pantalla (ámbar, o el de la cara en su ficha) y los colores del botón primario que salen de él. */
@Immutable
class TerAcento(val color: Color) {
    val variante: TerVariante = if (color == TerColor.acento) {
        TerEstado.primario
    } else {
        TerVariante(
            fondo = color,
            hover = lerp(color, Color.White, 0.15f),
            apretado = lerp(color, Color.Black, 0.12f),
            texto = sobre(color),
        )
    }

    companion object {
        /** Texto legible sobre un acento: el oscuro de la marca o el crema, el que contraste más. */
        fun sobre(c: Color): Color = if (c.luminance() > 0.3f) TerColor.sobreAcento else TerColor.texto
    }
}

val LocalTerTipografia = staticCompositionLocalOf { TerTipografia() }
val LocalTerAcento = staticCompositionLocalOf { TerAcento(TerColor.acento) }

object Ter {
    val tipo: TerTipografia @Composable get() = LocalTerTipografia.current
    val acento: TerAcento @Composable get() = LocalTerAcento.current
}

/** Sin onda ni capa al tocar: cada control pinta sus estados (fondo hover y apretado, 120 ms). */
private object SinOnda : IndicationNodeFactory {
    override fun create(interactionSource: InteractionSource): DelegatableNode = object : Modifier.Node() {}
    override fun equals(other: Any?) = other === this
    override fun hashCode() = 1
}

@Composable
fun TerTheme(acento: Color = TerColor.acento, contenido: @Composable () -> Unit) {
    CompositionLocalProvider(
        LocalTerTipografia provides TerTipografia(),
        LocalTerAcento provides TerAcento(acento),
        LocalIndication provides SinOnda,
        content = contenido,
    )
}

/** Cambia el acento sólo para una parte (la ficha de una cara usa el suyo). */
@Composable
fun ConAcento(acento: Color, contenido: @Composable () -> Unit) {
    CompositionLocalProvider(LocalTerAcento provides TerAcento(acento), content = contenido)
}
