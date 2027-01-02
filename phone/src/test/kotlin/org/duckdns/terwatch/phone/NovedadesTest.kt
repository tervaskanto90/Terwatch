package org.duckdns.terwatch.phone

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class NovedadesTest {
    private val texto = """
        # Versiones publicadas de Terwatch

        ## 1.0.0 (26121601) — 2026-12-16
        - Primera versión.
        - Se actualiza sola.

        ## 1.14.0 (27010101) — 2027-01-01
        - 10 caras nuevas: llegamos a 200.
    """.trimIndent()

    @Test fun laMasNuevaPrimero() {
        val v = leerNovedades(texto)
        assertEquals(listOf("1.14.0", "1.0.0"), v.map { it.nombre })
        assertEquals("1 de enero de 2027", v[0].fecha)
        assertEquals(listOf("Primera versión.", "Se actualiza sola."), v[1].lineas)
    }

    @Test fun noMuestraMasNuevasQueLaInstalada() {
        assertEquals(listOf("1.0.0"), leerNovedades(texto, hasta = 26121601).map { it.nombre })
    }

    @Test fun loQueNoEntiendeLoSaltea() {
        val raro = "$texto\n\n## Sin número\n- No es de ninguna versión.\n\n## 1.15.0 (27010201) — 2027-01-02\n\n- \n"
        assertEquals(listOf("1.14.0", "1.0.0"), leerNovedades(raro).map { it.nombre })
        assertEquals(1, leerNovedades(raro)[0].lineas.size)
        assertTrue(leerNovedades("").isEmpty())
    }

    @Test fun fechaImposibleNoRompe() {
        assertEquals("", leerNovedades("## 1.0 (1) — 2026-99-01\n- Algo").single().fecha)
    }

    /** La lista de verdad se entiende entera: si cambia el formato, avisa acá y no en el teléfono. */
    @Test fun leeLaListaDeVerdad() {
        val archivo = listOf(File("../docs/CHANGELOG.md"), File("docs/CHANGELOG.md")).first { it.exists() }.readText()
        assertEquals(archivo.lineSequence().count { it.startsWith("## ") }, leerNovedades(archivo).size)
    }
}
