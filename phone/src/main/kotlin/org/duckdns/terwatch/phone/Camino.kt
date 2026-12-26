// Por dónde se vino: la pantalla abierta y las fichas por las que se pasó, para que Volver lleve a la anterior.
package org.duckdns.terwatch.phone

private const val PASOS = 20

/** La pantalla abierta: el último paso del [camino], o null en Mis caras. */
internal fun actual(camino: String?): String? = camino?.substringAfterLast('/')

/** El [camino] con [id] al final. Tocar la que ya está abierta no suma un paso; los más viejos se olvidan. */
internal fun avanzar(camino: String?, id: String): String {
    val pasos = camino?.split('/').orEmpty()
    return if (pasos.lastOrNull() == id) pasos.joinToString("/") else (pasos + id).takeLast(PASOS).joinToString("/")
}

/** Un paso para atrás. Null: Mis caras. */
internal fun retroceder(camino: String?): String? = camino?.substringBeforeLast('/', "")?.ifEmpty { null }

/** Cuántos pasos hay desde Mis caras (para saber hacia qué lado va la transición). */
internal fun profundidad(camino: String?): Int = camino?.split('/')?.size ?: 0
