// El buscador de Mis caras: qué caras quedan según lo escrito (los filtros están en Preferidas.kt).
package org.duckdns.terwatch.phone

import java.text.Normalizer

private val tildes = Regex("\\p{Mn}+")
private val espacios = Regex("\\s+")

/** Minúsculas y sin tildes: "Dominó" y "domino" son lo mismo. */
internal fun simplificar(texto: String): String =
    Normalizer.normalize(texto, Normalizer.Form.NFD).replace(tildes, "").lowercase()

/**
 * Filtra por [texto]: cada palabra tiene que estar en el nombre, el estilo o la
 * descripción. Las que coinciden por el nombre van primero; el resto conserva su orden.
 */
internal fun <T> buscar(
    lista: List<T>,
    texto: String,
    nombreDe: (T) -> String,
    estiloDe: (T) -> String,
    descripcionDe: (T) -> String,
): List<T> {
    val palabras = simplificar(texto).split(espacios).filter { it.isNotEmpty() }
    if (palabras.isEmpty()) return lista
    return lista
        .filter { c ->
            val todo = simplificar("${nombreDe(c)} ${estiloDe(c)} ${descripcionDe(c)}")
            palabras.all { it in todo }
        }
        .sortedByDescending { c -> simplificar(nombreDe(c)).let { n -> palabras.all { it in n } } }
}

internal fun buscarCaras(caras: List<Cara>, texto: String): List<Cara> =
    buscar(caras, texto, Cara::nombre, { "${it.estilo} ${it.temas.joinToString(" ")}" }, Cara::descripcion)
