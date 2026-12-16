package org.duckdns.terwatch.protocolo

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Test

class ProtocoloTest {
    @Test fun paquetes() {
        assertEquals("org.duckdns.terwatch.watchfacepush.terminima", paqueteDeCara("terminima"))
        assertEquals("terminima", idDeCara("org.duckdns.terwatch.watchfacepush.terminima"))
        assertNull(idDeCara("com.google.otra"))
    }

    @Test fun idaYVuelta() {
        val e = EstadoReloj(true, 26121601, "1.0.0", listOf(CaraEnReloj(paqueteDeCara("tertipo"), "Ter Tipo", 3, true)), 0, Activacion.PERMISO)
        assertEquals(e, EstadoReloj.de(e.bytes()))
        val p = PedidoAplicar("t1", "tertipo", "Ter Tipo", 3, "tok", 1234, "abc")
        assertEquals(p, PedidoAplicar.de(p.bytes()))
        val a = Avance("t1", Etapa.ERROR, error = "No pude. Probá de nuevo.")
        assertEquals(a, Avance.de(a.bytes()))
        val ok = Avance("t1", Etapa.LISTO, puesta = true)
        assertEquals(ok, Avance.de(ok.bytes()))
        val r = Respuesta(true)
        assertEquals(r, Respuesta.de(r.bytes()))
        assertFalse(Respuesta.de(null).acepta)
        val u = PedidoActualizarReloj("t2", 26121602, "1.0.1", 99, "ff")
        assertEquals(u, PedidoActualizarReloj.de(u.bytes()))
    }
}
