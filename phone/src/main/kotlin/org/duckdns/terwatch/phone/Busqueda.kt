// El buscador de Mis caras: qué caras quedan según el estilo elegido y lo escrito.
package org.duckdns.terwatch.phone

import java.text.Normalizer

private val tildes = Regex("\\p{Mn}+")
private val espacios = Regex("\\s+")

/** Minúsculas y sin tildes: "Dominó" y "domino" son lo mismo. */
internal fun simplificar(texto: String): String =
    Normalizer.normalize(texto, Normalizer.Form.NFD).replace(tildes, "").lowercase()

/**
 * Filtra por [estilo] (null: todos) y por [texto]: cada palabra tiene que estar en el nombre, el estilo o la
 * descripción. Las que coinciden por el nombre van primero; el resto conserva su orden.
 */
internal fun <T> buscar(
    lista: List<T>,
    texto: String,
    estilo: String?,
    nombreDe: (T) -> String,
    estiloDe: (T) -> String,
    descripcionDe: (T) -> String,
): List<T> {
    val delEstilo = if (estilo == null) lista else lista.filter { estiloDe(it) == estilo }
    val palabras = simplificar(texto).split(espacios).filter { it.isNotEmpty() }
    if (palabras.isEmpty()) return delEstilo
    return delEstilo
        .filter { c ->
            val todo = simplificar("${nombreDe(c)} ${estiloDe(c)} ${descripcionDe(c)}")
            palabras.all { it in todo }
        }
        .sortedByDescending { c -> simplificar(nombreDe(c)).let { n -> palabras.all { it in n } } }
}

internal fun buscarCaras(caras: List<Cara>, texto: String, estilo: String?): List<Cara> =
    buscar(caras, texto, estilo, Cara::nombre, Cara::estilo, Cara::descripcion)
