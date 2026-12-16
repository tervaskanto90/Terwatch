// La única pantalla del reloj: fondo negro puro, qué cara de Terwatch hay y el avance cuando llega una nueva.
package org.duckdns.terwatch.wear

import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.google.android.gms.wearable.Wearable
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await
import org.duckdns.terwatch.actualizador.Instalador
import org.duckdns.terwatch.marca.Boton
import org.duckdns.terwatch.marca.Icono
import org.duckdns.terwatch.marca.Kicker
import org.duckdns.terwatch.marca.LineaProgreso
import org.duckdns.terwatch.marca.Lucide
import org.duckdns.terwatch.marca.Simbolo
import org.duckdns.terwatch.marca.Ter
import org.duckdns.terwatch.marca.TerColor
import org.duckdns.terwatch.marca.TerControl
import org.duckdns.terwatch.marca.TerEspacio
import org.duckdns.terwatch.marca.TerTheme
import org.duckdns.terwatch.marca.Texto
import org.duckdns.terwatch.marca.Variante
import org.duckdns.terwatch.protocolo.Activacion
import org.duckdns.terwatch.protocolo.Avance
import org.duckdns.terwatch.protocolo.Etapa
import org.duckdns.terwatch.protocolo.EstadoReloj
import org.duckdns.terwatch.protocolo.Rutas

open class Principal : ComponentActivity() {
    protected val caras by lazy { Caras(this) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { TerTheme { Reloj(caras) } }
    }

    override fun onResume() {
        super.onResume()
        // Mientras llega o se instala una cara, que la pantalla no se apague.
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    }

    override fun onPause() {
        window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        super.onPause()
    }
}

@Composable
private fun Reloj(caras: Caras) {
    val ctx = androidx.compose.ui.platform.LocalContext.current
    val pantalla by Estado.pantalla.collectAsStateWithLifecycle()
    val cambios by Estado.cambios.collectAsStateWithLifecycle()
    val actualizacion by Instalador.resultado.collectAsStateWithLifecycle()
    var estado by remember { mutableStateOf<EstadoReloj?>(null) }
    val alcance = rememberCoroutineScope()

    LaunchedEffect(cambios) { estado = runCatching { caras.estado() }.getOrNull() }

    // Android pide confirmar la actualización de la app: se abre el diálogo.
    LaunchedEffect(actualizacion) {
        (actualizacion as? Instalador.Resultado.Confirmar)?.let { runCatching { ctx.startActivity(it.confirmar) } }
    }

    // Permiso para dejar la cara puesta sola. Android lo pregunta una sola vez.
    val pedirPermiso = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { dado ->
        caras.prefs.permisoPedido = true
        if (!dado) {
            caras.prefs.permisoDenegado = true
            Estado.huboCambios()
            return@rememberLauncherForActivityResult
        }
        alcance.launch {
            val puesta = runCatching { caras.activarLaInstalada() }.getOrDefault(false)
            val actual = Estado.pantalla.value
            if (actual is Pantalla.Lista) Estado.mostrar(actual.copy(puesta = puesta, activacion = caras.activacion(puesta)))
            Estado.huboCambios()
            val nodo = Estado.ultimoNodo
            val t = Estado.ultimaTransferencia
            if (nodo != null && t != null) {
                val a = Avance(t, Etapa.LISTO, puesta = puesta, activacion = caras.activacion(puesta))
                runCatching { Wearable.getMessageClient(ctx).sendMessage(nodo, Rutas.AVANCE + t, a.bytes()).await() }
            }
        }
    }

    // Se pide al abrir la app la primera vez (así la primera cara ya queda puesta), o cuando una cara llegó y lo necesita.
    LaunchedEffect(pantalla, estado) {
        val e = estado ?: return@LaunchedEffect
        val hayQuePedir = when (val p = pantalla) {
            is Pantalla.Lista -> p.activacion == Activacion.PERMISO
            Pantalla.Reposo -> e.soportado && !caras.prefs.permisoPedido && !caras.permisoConcedido()
            else -> false
        }
        if (hayQuePedir && !caras.prefs.permisoDenegado) pedirPermiso.launch(PERMISO_ACTIVAR)
    }

    Column(
        Modifier.fillMaxSize().background(TerColor.negro).padding(horizontal = 28.dp, vertical = TerEspacio.e6),
        verticalArrangement = Arrangement.spacedBy(TerEspacio.e2, Alignment.CenterVertically),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        when (val p = pantalla) {
            Pantalla.Reposo -> Reposo(estado)
            is Pantalla.Recibiendo -> Avanzando("RECIBIENDO", p.nombre, "Mandando al reloj…")
            is Pantalla.Instalando -> Avanzando("INSTALANDO", p.nombre, "Instalando…")
            is Pantalla.ActualizandoApp -> Avanzando("ACTUALIZANDO", "Terwatch ${p.version}", "Instalando la versión nueva…")
            is Pantalla.Lista -> {
                Kicker("EN EL RELOJ")
                Nombre(p.nombre)
                Texto(textoPuesta(p.puesta, p.activacion), estilo = Ter.tipo.chico, color = TerColor.texto2, alineacion = TextAlign.Center)
                Boton("Listo", { Estado.mostrar(Pantalla.Reposo) }, variante = Variante.Secundario, tamano = TerControl.chico)
            }
            is Pantalla.Fallo -> {
                Icono(Lucide.circleAlert, tamano = 24.dp, color = TerColor.rojo)
                Texto(p.texto, estilo = Ter.tipo.chico, alineacion = TextAlign.Center)
                Boton("Listo", { Estado.mostrar(Pantalla.Reposo) }, variante = Variante.Secundario, tamano = TerControl.chico)
            }
        }
    }
}

@Composable
private fun Reposo(e: EstadoReloj?) {
    Simbolo(tamano = 32.dp)
    when {
        e == null -> Unit
        !e.soportado -> Texto(
            "Este reloj no deja instalar caras desde apps. Necesita Wear OS 6 o más nuevo.",
            estilo = Ter.tipo.chico, color = TerColor.texto2, alineacion = TextAlign.Center,
        )
        e.caras.isEmpty() -> Texto(
            "Todavía no hay ninguna cara. Elegí una en el teléfono.",
            estilo = Ter.tipo.chico, color = TerColor.texto2, alineacion = TextAlign.Center,
        )
        else -> {
            val c = e.caras.first()
            Kicker("EN EL RELOJ")
            Nombre(c.nombre ?: c.id ?: "Cara de Terwatch")
            Texto(textoPuesta(c.puesta, e.activacion), estilo = Ter.tipo.chico, color = TerColor.texto2, alineacion = TextAlign.Center)
        }
    }
}

@Composable
private fun Avanzando(kicker: String, nombre: String, texto: String) {
    Kicker(kicker)
    Nombre(nombre)
    LineaProgreso(null, Modifier.width(96.dp).padding(vertical = TerEspacio.e1))
    Texto(texto, estilo = Ter.tipo.chico, color = TerColor.texto2, alineacion = TextAlign.Center)
}

@Composable
private fun Nombre(n: String) =
    Texto(n, Modifier.fillMaxWidth(), estilo = Ter.tipo.t3, alineacion = TextAlign.Center, maxLineas = 2)

private fun textoPuesta(puesta: Boolean, a: Activacion) = when {
    puesta -> "Listo, ya la tenés puesta."
    a == Activacion.PERMISO -> "Está instalada. Aceptá el permiso para que quede puesta."
    else -> "Está instalada. Para ponerla, mantené apretada la esfera y elegila."
}
