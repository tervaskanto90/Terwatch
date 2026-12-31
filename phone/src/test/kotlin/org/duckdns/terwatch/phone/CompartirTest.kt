package org.duckdns.terwatch.phone

import org.junit.Assert.assertEquals
import org.junit.Test

class CompartirTest {
    @Test fun elTextoLlevaElNombreYLaPrimeraFrase() {
        assertEquals("Pava, una cara de Terwatch. La cocina de la abuela.", textoParaCompartir("Pava", "La cocina de la abuela. Larga vapor."))
        assertEquals("Pava, una cara de Terwatch. Una sola frase", textoParaCompartir("Pava", " Una sola frase "))
        assertEquals("Pava, una cara de Terwatch.", textoParaCompartir("Pava", ""))
    }
}
