// Para descubrir caras sin recorrer toda la lista: una al azar y las que se parecen a la que se está mirando.
package org.duckdns.terwatch.phone

import kotlin.random.Random

/** Una de la [lista] que no esté en [evitar] (la puesta, la que se está viendo). Si no queda otra, null. */
internal fun <T> alAzar(lista: List<T>, evitar: Set<String>, idDe: (T) -> String, azar: Random = Random): T? =
    lista.filter { idDe(it) !in evitar }.randomOrNull(azar)

private val noLetras = Regex("[^a-z0-9ñ]+")

// Palabras largas que aparecen en casi todas las descripciones y no dicen nada del tema.
private val vacias = setOf("reloj", "minutos", "horas", "cuando", "sobre", "entre", "hasta", "desde", "tiene", "marca", "marcan", "segundos", "segundero",
    "minuto", "aguja", "agujas", "esfera", "numero", "numeros")

/** Las palabras de una descripción que dicen de qué se trata la cara, sin tildes ni plurales. */
internal fun temas(descripcion: String): Set<String> =
    simplificar(descripcion).split(noLetras).filter { it.length > 4 && it !in vacias }.map { it.removeSuffix("s") }.toSet()

/**
 * Hasta [cuantas] caras parecidas a [cara]: del mismo estilo, primero las que comparten más temas en la descripción.
 * Si empatan, las que están más cerca en la [lista] (así no salen siempre las mismas).
 */
internal fun <T> parecidas(
    lista: List<T>,
    cara: T,
    cuantas: Int,
    estiloDe: (T) -> String,
    descripcionDe: (T) -> String,
): List<T> {
    val aca = lista.indexOf(cara)
    val suyos = temas(descripcionDe(cara))
    return lista.withIndex()
        .filter { (i, c) -> i != aca && estiloDe(c) == estiloDe(cara) }
        .map { (i, c) -> Triple(c, temas(descripcionDe(c)).count { it in suyos }, kotlin.math.abs(i - aca)) }
        .sortedWith(compareByDescending<Triple<T, Int, Int>> { it.second }.thenBy { it.third })
        .take(cuantas)
        .map { it.first }
}
