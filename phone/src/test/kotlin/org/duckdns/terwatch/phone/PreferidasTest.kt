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
        fun ids(f: String?) = filtrar(caras, f, setOf("b"), setOf("c", "a"), { it.first }, { it.second }).map { it.first }
        assertEquals(listOf("a", "b", "c"), ids(null))
        assertEquals(listOf("b"), ids(FILTRO_NUEVAS))
        assertEquals(listOf("a", "c"), ids(FILTRO_FAVORITAS))
        assertEquals(listOf("a", "c"), ids("Digital"))
    }
}
