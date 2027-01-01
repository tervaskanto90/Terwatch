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

    @Test fun cadaFiltroCuentaLoMismoQueDejaVer() {
        data class C(val id: String, val estilo: String, val temas: List<String>)
        val lista = listOf(C("a", "Digital", listOf("Clima", "Juegos")), C("b", "Digital", emptyList()), C("c", "Animada", listOf("Clima")))
        val n = contarPorFiltro(lista, setOf("b", "z"), emptySet(), C::id, C::estilo, C::temas)
        assertEquals(mapOf("Digital" to 2, "Animada" to 1, "Clima" to 2, "Juegos" to 1, FILTRO_NUEVAS to 1), n)
        for ((f, cuantas) in n) assertEquals(cuantas, filtrar(lista, f, setOf("b", "z"), emptySet(), C::id, C::estilo, C::temas).size)
    }

    @Test fun lasUltimasQueMiraste() {
        assertEquals(listOf("a"), alMirar(emptyList(), "a"))
        assertEquals(listOf("c", "a", "b"), alMirar(listOf("a", "b", "c"), "c"))
        assertEquals(listOf("f", "a", "b", "c", "d"), alMirar(listOf("a", "b", "c", "d", "e"), "f"))
    }
}
