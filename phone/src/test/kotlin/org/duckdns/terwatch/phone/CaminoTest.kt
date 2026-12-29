package org.duckdns.terwatch.phone

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class CaminoTest {
    @Test fun volverPasaPorCadaFichaYTerminaEnLaLista() {
        val c = avanzar(avanzar(avanzar(null, "faro"), "tren"), "faro")
        assertEquals("faro", actual(c))
        assertEquals("tren", actual(retroceder(c)))
        assertEquals("faro", actual(retroceder(retroceder(c))))
        assertNull(retroceder(retroceder(retroceder(c))))
    }

    @Test fun enLaListaNoHayNadaAtras() {
        assertNull(actual(null))
        assertNull(retroceder(null))
        assertEquals(0, profundidad(null))
    }

    @Test fun abrirLaMismaNoSumaUnPaso() = assertEquals(1, profundidad(avanzar(avanzar(null, "faro"), "faro")))

    @Test fun deslizarCambiaLaFichaYVolverLlevaAdondeLlevaba() {
        val c = reemplazar(avanzar(avanzar(null, "faro"), "tren"), "mate")
        assertEquals("mate", actual(c))
        assertEquals("faro", actual(retroceder(c)))
        assertNull(retroceder(reemplazar(avanzar(null, "faro"), "tren")))
        // Si se cae justo en la de atrás, no queda dos veces.
        assertEquals(1, profundidad(reemplazar(avanzar(avanzar(null, "faro"), "tren"), "faro")))
    }

    @Test fun laVecinaSaleDeLaListaQueSeVe() {
        val todas = listOf("a", "b", "c", "d")
        fun ve(id: String, paso: Int) = vecina(listOf("a", "c"), todas, id, paso) { it }
        assertEquals("c", ve("a", 1))
        assertEquals("a", ve("c", -1))
        assertNull(ve("c", 1))
        assertNull(ve("a", -1))
        // Una que no está en la lista (se llegó por Parecidas): sigue por todas.
        assertEquals("c", ve("b", 1))
        assertNull(ve("d", 1))
        assertNull(ve("no", 1))
    }

    @Test fun elLugarEsElDeLaListaPorLaQueSeDesliza() {
        val todas = listOf("a", "b", "c", "d")
        fun ve(id: String) = lugar(listOf("a", "c"), todas, id) { it }
        assertEquals("2 de 2", ve("c"))
        assertEquals("2 de 4", ve("b"))
        assertNull(ve("no"))
    }

    @Test fun losPasosViejosSeOlvidan() {
        val c = (1..50).fold(null as String?) { camino, n -> avanzar(camino, "c$n") }
        assertEquals("c50", actual(c))
        assertEquals(20, profundidad(c))
    }
}
