// Qué trajo cada versión, para leerlo en Ajustes. El texto lo deja scripts/compilar.sh en assets/novedades.md, con el
// formato de docs/CHANGELOG.md: "## 1.14.0 (27010101) — 2027-01-01" y abajo una línea "- …" por novedad.
package org.duckdns.terwatch.phone

data class NovedadesDeVersion(val nombre: String, val codigo: Long, val fecha: String, val lineas: List<String>)

private val TITULO = Regex("""^## (\S+) \((\d+)\) — (\d{4})-(\d{2})-(\d{2})\s*$""")
private val MESES = listOf("enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre",
    "octubre", "noviembre", "diciembre")

/**
 * Las versiones de la más nueva a la más vieja, hasta [hasta] (la instalada). Lo que no se entiende se saltea, y una
 * versión sin novedades escritas no aparece.
 */
fun leerNovedades(texto: String, hasta: Long = Long.MAX_VALUE): List<NovedadesDeVersion> {
    val todas = mutableListOf<NovedadesDeVersion>()
    var lineas: MutableList<String>? = null
    for (l in texto.lineSequence()) {
        if (l.startsWith("## ")) {
            val (nombre, codigo, anio, mes, dia) = TITULO.find(l)?.destructured ?: run { lineas = null; null } ?: continue
            val queMes = MESES.getOrNull(mes.toInt() - 1)
            lineas = mutableListOf()
            todas += NovedadesDeVersion(nombre, codigo.toLongOrNull() ?: 0, if (queMes == null) "" else "${dia.toInt()} de $queMes de $anio", lineas)
        } else if (l.startsWith("- ")) {
            l.drop(2).trim().takeIf { it.isNotEmpty() }?.let { lineas?.add(it) }
        }
    }
    return todas.filter { it.lineas.isNotEmpty() && it.codigo <= hasta }.distinctBy { it.codigo }.sortedByDescending { it.codigo }
}
