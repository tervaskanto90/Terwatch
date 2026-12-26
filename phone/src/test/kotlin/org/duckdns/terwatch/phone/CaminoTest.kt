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

    @Test fun losPasosViejosSeOlvidan() {
        val c = (1..50).fold(null as String?) { camino, n -> avanzar(camino, "c$n") }
        assertEquals("c50", actual(c))
        assertEquals(20, profundidad(c))
    }
}
