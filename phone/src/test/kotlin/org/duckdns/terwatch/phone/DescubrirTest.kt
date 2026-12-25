package org.duckdns.terwatch.phone

import kotlin.random.Random
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class DescubrirTest {
    private val caras = listOf(
        Triple("Lunar", "Analógica", "Cronógrafo con taquímetro"),
        Triple("Bola", "Animada", "Bola de nieve con luces"),
        Triple("Panda", "Analógica", "Cronógrafos crema con taquímetro"),
        Triple("Selene", "Analógica", "Fase de luna y estrellas"),
        Triple("Ópalo", "Analógica", "Piedra negra con fuego"),
    )

    private fun parecidasA(i: Int, n: Int) = parecidas(caras, caras[i], n, { it.second }, { it.third }).map { it.first }

    @Test fun alAzarNuncaDaLasQueHayQueEvitar() {
        val vistas = (0..200).mapNotNull { alAzar(listOf("a", "b", "c"), setOf("b"), { it }, Random(it)) }.toSet()
        assertEquals(setOf("a", "c"), vistas)
    }

    @Test fun alAzarSinOpcionesNoDaNada() {
        assertNull(alAzar(listOf("a"), setOf("a"), { it }))
        assertNull(alAzar(emptyList<String>(), emptySet(), { it }))
    }

    @Test fun lasParecidasSonDelMismoEstiloYPrimeroLasDelMismoTema() {
        assertEquals(listOf("Lunar", "Selene", "Ópalo"), parecidasA(2, 3))
        assertEquals(listOf("Lunar"), parecidasA(2, 1))
    }

    @Test fun sinTemasEnComunVanLasMasCercanas() = assertEquals(listOf("Selene", "Panda"), parecidasA(4, 2))

    @Test fun siEsLaUnicaDeSuEstiloNoHayParecidas() = assertEquals(emptyList<String>(), parecidasA(1, 3))

    @Test fun losTemasIgnoranTildesPluralesYPalabrasVacias() =
        assertEquals(setOf("cronografo", "taquimetro"), temas("Reloj con cronógrafos y taquímetro, sobre las horas."))
}
