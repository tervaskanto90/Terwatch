package org.duckdns.terwatch.phone

import org.junit.Assert.assertEquals
import org.junit.Test

class PreferidasTest {
    private val abc = setOf("a", "b", "c")

    @Test fun laPrimeraVezMarcaSoloLasDeArranque() {
        assertEquals(Memoria(1, abc, setOf("c")), alAbrir(null, 1, abc, setOf("c", "yaNoEsta")))
        assertEquals(Memoria(1, abc, emptySet()), alAbrir(null, 1, abc, emptySet()))
    }

    @Test fun conLaMismaVersionNoCambiaNada() {
        val m = Memoria(1, abc, setOf("c"))
        assertEquals(m, alAbrir(m, 1, abc, abc))
    }

    @Test fun unaVersionConCarasMarcaSoloLasQueLlegaron() =
        assertEquals(Memoria(2, abc + "d", setOf("d")), alAbrir(Memoria(1, abc, setOf("c")), 2, abc + "d", emptySet()))

    @Test fun unaVersionSinCarasNuevasDejaLasMarcadas() {
        assertEquals(Memoria(2, abc, setOf("c")), alAbrir(Memoria(1, abc, setOf("c")), 2, abc, emptySet()))
        assertEquals(Memoria(2, setOf("a"), emptySet()), alAbrir(Memoria(1, abc, setOf("c")), 2, setOf("a"), emptySet()))
    }

    @Test fun losFiltros() {
        val caras = listOf("a" to "Digital", "b" to "Animada", "c" to "Digital")
        fun ids(f: String?) = filtrar(caras, f, setOf("b"), setOf("c", "a"), { it.first }, { it.second }, { if (it.first == "a") emptyList() else listOf("Clima") }).map { it.first }
        assertEquals(listOf("a", "b", "c"), ids(null))
        assertEquals(listOf("b"), ids(FILTRO_NUEVAS))
        assertEquals(listOf("a", "c"), ids(FILTRO_FAVORITAS))
        assertEquals(listOf("a", "c"), ids("Digital"))
        assertEquals(listOf("b", "c"), ids("Clima"))
        assertEquals(emptyList<String>(), ids("Juegos"))
    }

    @Test fun unFiltroVacioMuestraTodas() {
        assertEquals(null, filtroVigente(FILTRO_NUEVAS, emptySet(), setOf("a")))
        assertEquals(null, filtroVigente(FILTRO_FAVORITAS, setOf("a"), emptySet()))
        assertEquals(FILTRO_FAVORITAS, filtroVigente(FILTRO_FAVORITAS, emptySet(), setOf("a")))
        assertEquals("Clima", filtroVigente("Clima", emptySet(), emptySet()))
    }

    @Test fun losTemasSeCuentanDeMayorAMenor() {
        val caras = listOf(listOf("Juegos"), emptyList(), listOf("Clima", "Juegos"))
        assertEquals(listOf("Juegos" to 2, "Clima" to 1), contarTemas(caras) { it })
    }

    @Test fun elOrden() {
        val caras = listOf("Bola" to "", "Ñandú" to "2026-12-22", "alba" to "", "Ártico" to "2026-12-23", "Nácar" to "2026-12-22")
        fun nombres(o: Orden) = ordenar(caras, o, { it.first }, { it.second }).map { it.first }
        assertEquals(listOf("Ártico", "Ñandú", "Nácar", "Bola", "alba"), nombres(Orden.MasNuevas))
        assertEquals(listOf("alba", "Ártico", "Bola", "Nácar", "Ñandú"), nombres(Orden.PorNombre))
    }
}
