package org.duckdns.terwatch.actualizador

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

/** El version.json tal cual lo escribe scripts/publicar.sh. */
class PublicacionTest {
    private val sha1 = "32d9a5397c2b5ac577220eb6f0de3a1b02c912167595a824f0c511dd057642f1"
    private val sha2 = "b983cbf6a6ba1f78e6b28ca46fd2801f069b17ebfb7c289abaf658a3046b0d58"
    private val json = """
        {"versionCode": 26121601, "versionName": "0.1.0", "notas": "Una.\nOtra.\nTercera.",
         "telefono": {"apk": "terwatch-telefono-26121601.apk", "sha256": "$sha1", "tamano": 2240187},
         "reloj": {"apk": "terwatch-reloj-26121601.apk", "sha256": "$sha2", "tamano": 1774937}}
    """

    @Test fun leeLoQuePublicaElScript() {
        val p = Publicacion.interpretar(json, "https://terwatch.duckdns.org/version.json")
        assertEquals(26121601L, p.versionCode)
        assertEquals("0.1.0", p.versionName)
        assertEquals("https://terwatch.duckdns.org/terwatch-telefono-26121601.apk", p.telefono.url)
        assertEquals(sha2, p.reloj!!.sha256)
        assertEquals(1774937L, p.reloj!!.tamano)
    }

    @Test fun sinRelojSigueSirviendo() {
        val p = Publicacion.interpretar(json.replace(""""reloj"""", """"otro""""), "https://terwatch.duckdns.org/version.json")
        assertNull(p.reloj)
    }

    @Test(expected = Instalador.Falla::class) fun shaMalFormadoNoSirve() {
        Publicacion.interpretar(json.replace(sha1, "abc"), "https://terwatch.duckdns.org/version.json")
    }

    @Test fun apkPorHttpNoSirve() {
        val p = Publicacion.interpretar(json.replace("terwatch-reloj-26121601.apk", "http://otro.com/x.apk"), "https://terwatch.duckdns.org/version.json")
        assertNull(p.reloj)
    }
}
