package org.duckdns.terwatch.phone

import org.junit.Assert.assertEquals
import org.junit.Test

class BusquedaTest {
    private val caras = listOf(
        Triple("Bola", "Animada", "Bola de nieve con luna"),
        Triple("Dominó", "Digital", "La hora con fichas"),
        Triple("Lunar", "Analógica", "Cronógrafo con taquímetro"),
        Triple("Selene", "Analógica", "Fase de luna y estrellas"),
    )

    private fun nombres(texto: String, estilo: String? = null) =
        buscar(caras, texto, estilo, { it.first }, { it.second }, { it.third }).map { it.first }

    @Test fun vacioDejaTodasEnOrden() {
        assertEquals(caras.map { it.first }, nombres(""))
        assertEquals(caras.map { it.first }, nombres("   "))
    }

    @Test fun noImportanTildesNiMayusculas() {
        assertEquals(listOf("Dominó"), nombres("DOMINO"))
        assertEquals(listOf("Lunar"), nombres("cronógrafo"))
    }

    @Test fun elNombreVaPrimeroYElRestoConservaSuOrden() = assertEquals(listOf("Lunar", "Bola", "Selene"), nombres("luna"))

    @Test fun todasLasPalabrasTienenQueEstar() {
        assertEquals(listOf("Selene"), nombres("luna estrellas "))
        assertEquals(emptyList<String>(), nombres("luna fichas"))
    }

    @Test fun conviveConElEstilo() {
        assertEquals(listOf("Lunar", "Selene"), nombres("luna", "Analógica"))
        assertEquals(listOf("Bola"), nombres("", "Animada"))
    }
}
