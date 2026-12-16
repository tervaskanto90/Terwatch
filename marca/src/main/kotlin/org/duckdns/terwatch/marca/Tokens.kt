// Tokens de la marca Ter, copiados tal cual de TerFlix (repo tervaskanto90/terflix, src/compartido/marca/tokens.ts).
// Este archivo es el único lugar con valores de marca: se puede copiar entero a otra app Ter con Compose.
// Prohibido: sombras de texto, blur, degradés de color y píldoras (nada más redondeado que 4).
package org.duckdns.terwatch.marca

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

object TerColor {
    /** Fondo de toda la app (cálido, casi negro). */
    val fondo = Color(0xFF0F0E0D)
    /** Tarjetas y paneles. */
    val superficie = Color(0xFF1D1B19)
    /** Botón secundario, hover. */
    val superficie2 = Color(0xFF262321)
    /** Apretado, superficie más alta. */
    val superficie3 = Color(0xFF302C29)
    /** Reglas y contornos. */
    val borde = Color(0xFF3A3633)
    val texto = Color(0xFFF3EFE9)
    val texto2 = Color(0xFFA89F95)
    /** Metadatos, deshabilitado. */
    val texto3 = Color(0xFF7D756D)
    /** Ámbar: acción principal, selección. */
    val acento = Color(0xFFF2A33C)
    /** Texto sobre el ámbar. */
    val sobreAcento = Color(0xFF1A1206)
    /** Sólo errores. */
    val rojo = Color(0xFFEF4E4E)
    /** Estado "en orden". */
    val ok = Color(0xFF5FBF7A)
    /** Fondo de la app del reloj: negro puro (OLED). */
    val negro = Color(0xFF000000)
}

/** Radios permitidos: 0, 2 y 4. */
object TerRadio {
    val r0: Dp = 0.dp
    val r1: Dp = 2.dp
    val r2: Dp = 4.dp
}

/** Reglas y bordes. */
val TerRegla: Dp = 2.dp

/** Espaciado: múltiplos de 4. */
object TerEspacio {
    val e1: Dp = 4.dp
    val e2: Dp = 8.dp
    val e3: Dp = 12.dp
    val e4: Dp = 16.dp
    val e5: Dp = 24.dp
    val e6: Dp = 32.dp
    val e7: Dp = 48.dp
    val e8: Dp = 64.dp
}

/** Alto del control, tamaño del ícono y relleno lateral (con texto). Botón de ícono = cuadrado del alto. */
class TerTamano(val alto: Dp, val icono: Dp, val relleno: Dp)

object TerControl {
    val chico = TerTamano(alto = 32.dp, icono = 16.dp, relleno = 12.dp)
    val medio = TerTamano(alto = 40.dp, icono = 20.dp, relleno = 16.dp)
    val grande = TerTamano(alto = 48.dp, icono = 24.dp, relleno = 24.dp)
    val enorme = TerTamano(alto = 56.dp, icono = 28.dp, relleno = 24.dp)
    /** Área tocable mínima (si el dibujo es más chico, el área se agranda igual). */
    val toque: Dp = 48.dp
    val sepIconos: Dp = 4.dp
    val sepBotones: Dp = 12.dp
    val sepGrupos: Dp = 24.dp
}

/** Estados de una variante de botón. Las transiciones duran [TerDuracion.rapida]. */
class TerVariante(
    val fondo: Color,
    val hover: Color,
    val apretado: Color,
    val texto: Color,
    val textoHover: Color = texto,
)

object TerEstado {
    val primario = TerVariante(
        fondo = Color(0xFFF2A33C), hover = Color(0xFFF7B85F), apretado = Color(0xFFD98A1F), texto = Color(0xFF1A1206),
    )
    val secundario = TerVariante(
        fondo = Color(0xFF262321), hover = Color(0xFF302C29), apretado = Color(0xFF262321), texto = Color(0xFFF3EFE9),
    )
    val fantasma = TerVariante(
        fondo = Color.Transparent, hover = Color(0xFF262321), apretado = Color(0xFF302C29),
        texto = Color(0xFFA89F95), textoHover = Color(0xFFF3EFE9),
    )
    /** Opacidad de lo deshabilitado. */
    const val deshabilitado = 0.4f
}

/** Duraciones de las animaciones (ms). Los cambios de estado de un botón usan la rápida. */
object TerDuracion {
    const val rapida = 120
    const val media = 200
    const val lenta = 320
}

/** Curva de todas las animaciones: cubic-bezier(0.2, 0, 0, 1). */
val TerCurva = CubicBezierEasing(0.2f, 0f, 0f, 1f)

/** Pesos de Archivo empaquetados. */
object TerPeso {
    const val normal = 400
    const val semi = 600
    const val negrita = 700
    const val extra = 800
}

/** Teléfono: escala de texto y margen lateral. */
object TerTelefono {
    val display: TextUnit = 36.sp
    val t1: TextUnit = 28.sp
    val t2: TextUnit = 22.sp
    val t3: TextUnit = 18.sp
    val t4: TextUnit = 16.sp
    val cuerpo: TextUnit = 15.sp
    val chico: TextUnit = 13.sp
    val meta: TextUnit = 12.sp
    val kicker: TextUnit = 11.sp
    /** Kicker: mayúsculas, peso 600, espaciado 0,08 em, color texto2. */
    const val kickerEspaciadoEm = 0.08f
    val margen: Dp = 16.dp
}
