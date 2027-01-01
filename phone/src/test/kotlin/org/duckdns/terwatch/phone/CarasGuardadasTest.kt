package org.duckdns.terwatch.phone

import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder
import java.io.File
import java.io.IOException
import java.util.concurrent.atomic.AtomicInteger

class CarasGuardadasTest {
    @get:Rule val tmp = TemporaryFolder()

    private val sha = "32d9a5397c2b5ac577220eb6f0de3a1b02c912167595a824f0c511dd057642f1"
    private val pava = ApkCara("pava", sha, 4)
    private val bajadas = AtomicInteger()
    private fun guardadas() = CarasGuardadas(File(tmp.root, "caras")) { _, f -> bajadas.incrementAndGet(); f.writeText("pava") }

    @Test fun leeLoQueEscribeCompilar() {
        assertEquals(pava, ApkCara.leer("pava", "$sha 4\n"))
        assertEquals("terwatch-cara-pava-32d9a5397c2b5ac5.apk", pava.archivo)
    }

    @Test(expected = IllegalArgumentException::class) fun shaMalFormadoNoSirve() { ApkCara.leer("pava", "abc 4") }

    @Test fun laBajaUnaSolaVez() = runBlocking {
        val g = guardadas()
        assertFalse(g.tiene(pava))
        List(5) { async(Dispatchers.IO) { g.traer(pava) } }.awaitAll()
        assertTrue(g.tiene(pava))
        assertEquals("pava", guardadas().traer(pava).readText())
        assertEquals(1, bajadas.get())
    }

    @Test fun siNoPudoBajarPruebaDeNuevo() = runBlocking {
        val sinRed = CarasGuardadas(File(tmp.root, "caras")) { _, _ -> throw IOException("sin red") }
        assertTrue(runCatching { sinRed.traer(pava) }.exceptionOrNull() is IOException)
        assertFalse(sinRed.tiene(pava))
        assertEquals("pava", guardadas().traer(pava).readText())
    }

    @Test fun limpiaLasQueCambiaron() = runBlocking {
        val g = guardadas()
        g.traer(pava)
        val nueva = pava.copy(sha256 = sha.reversed())
        g.traer(nueva)
        File(tmp.root, "caras/otra.apk.bajando").writeText("x")
        g.limpiar(listOf(nueva))
        assertFalse(g.tiene(pava))
        assertEquals(listOf(nueva.archivo), File(tmp.root, "caras").list()!!.toList())
    }
}
