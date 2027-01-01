// La app del teléfono: elegir una cara y aplicarla al reloj.
package org.duckdns.terwatch.phone

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.ExperimentalSharedTransitionApi
import androidx.compose.animation.SharedTransitionLayout
import androidx.compose.animation.SizeTransform
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.lazy.grid.rememberLazyGridState
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.unit.IntOffset
import org.duckdns.terwatch.marca.TerCurva
import org.duckdns.terwatch.marca.TerDuracion
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import org.duckdns.terwatch.marca.TerColor
import org.duckdns.terwatch.marca.TerTheme
import android.widget.Toast
import kotlinx.coroutines.delay
import org.duckdns.terwatch.actualizador.Instalador

class Principal : ComponentActivity() {
    private val modelo: Modelo by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        setContent { TerTheme { App(modelo) } }
        Sincronizacion.programar(this)
    }

    override fun onStop() {
        super.onStop()
        // Si hay una versión nueva esperando, se instala apenas la app deja de verse.
        if (Sincronizacion.novedad.value != null) Sincronizacion.programar(this, alSalir = true)
    }

    override fun onResume() {
        super.onResume()
        modelo.refrescar()
    }
}

@OptIn(ExperimentalSharedTransitionApi::class)
@Composable
private fun App(modelo: Modelo) {
    val conexion by modelo.conexion.collectAsStateWithLifecycle()
    val aplicacion by modelo.aplicacion.collectAsStateWithLifecycle()
    val aviso by modelo.aviso.collectAsStateWithLifecycle()
    // Navegación: null = Mis caras; si no, los pasos separados por "/": "ajustes" o ids de caras (Ficha). Se ve el último.
    // Aplicando tapa todo mientras dura.
    var camino by rememberSaveable { mutableStateOf<String?>(null) }
    val ruta = actual(camino)
    // Hacia qué lado se deslizó en la ficha (1 siguiente, -1 anterior); 0 si se llegó tocando.
    var lado by remember { mutableIntStateOf(0) }
    val abrir = { c: Cara -> lado = 0; camino = avanzar(camino, c.id) }
    val volver = { lado = 0; camino = retroceder(camino) }
    val ctx = androidx.compose.ui.platform.LocalContext.current

    val novedad by modelo.novedad.collectAsStateWithLifecycle()
    val instalacion by Instalador.resultado.collectAsStateWithLifecycle()

    // Android 17: el permiso de red local, para llegar a la PC de casa. Al contestar (sí o no) se revisa.
    val pedirRedLocal = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { modelo.revisar() }

    // Al abrir y cada 6 h con la app abierta.
    LaunchedEffect(Unit) {
        if (RedLocal.falta(ctx)) pedirRedLocal.launch(RedLocal.PERMISO) else modelo.revisar()
        while (true) {
            delay(6 * 60 * 60 * 1000L)
            modelo.revisar()
        }
    }
    LaunchedEffect(instalacion) {
        when (val r = instalacion) {
            is Instalador.Resultado.Confirmar -> runCatching { ctx.startActivity(r.confirmar) }
            is Instalador.Resultado.Fallo -> Toast.makeText(ctx, r.texto, Toast.LENGTH_LONG).show()
            else -> Unit
        }
    }

    LaunchedEffect(aviso) {
        aviso?.let { Toast.makeText(ctx, it, Toast.LENGTH_LONG).show(); modelo.olvidarAviso() }
    }

    // Se guardan acá (y no en Mis caras) para que al volver de una ficha la lista siga donde estaba.
    val grilla = rememberLazyGridState()
    var filtro by rememberSaveable { mutableStateOf<String?>(null) }
    var busqueda by rememberSaveable { mutableStateOf("") }

    val favoritas by modelo.preferidas.favoritas.collectAsStateWithLifecycle()
    val ultimas by modelo.preferidas.ultimas.collectAsStateWithLifecycle()
    val orden by modelo.preferidas.orden.collectAsStateWithLifecycle()

    val a = aplicacion
    val cara = ruta?.let { modelo.catalogo.cara(it) }
    val destino: Destino = when {
        a != null -> Destino.Aplicando(a)
        ruta == "ajustes" -> Destino.Ajustes
        cara != null -> Destino.Ficha(cara, profundidad(camino))
        else -> Destino.Inicio
    }
    // Cuenta como mirada si se quedó un momento: al deslizar rápido, las del medio no.
    LaunchedEffect(cara?.id) {
        cara?.let { delay(1_500); modelo.preferidas.mirar(it.id) }
    }
    when (destino) {
        is Destino.Aplicando -> BackHandler { modelo.cerrarAplicacion() }
        Destino.Inicio -> BackHandler(enabled = busqueda.isNotEmpty()) { busqueda = "" }
        else -> BackHandler { volver() }
    }

    Box(Modifier.fillMaxSize().background(TerColor.fondo).windowInsetsPadding(WindowInsets.safeDrawing)) {
        SharedTransitionLayout {
            AnimatedContent(
                destino,
                contentKey = { it.clave },
                transitionSpec = {
                    val deslizando = lado != 0 && initialState is Destino.Ficha && targetState is Destino.Ficha
                    val adelante = if (deslizando) lado > 0 else targetState.nivel >= initialState.nivel
                    val curva = tween<IntOffset>(TerDuracion.lenta, easing = TerCurva)
                    val entra = fadeIn(tween(TerDuracion.media, delayMillis = 60, easing = TerCurva)) +
                        slideInHorizontally(curva) { if (adelante) it / 10 else -it / 10 }
                    val sale = fadeOut(tween(TerDuracion.rapida, easing = TerCurva)) +
                        slideOutHorizontally(curva) { if (adelante) -it / 16 else it / 16 }
                    (entra togetherWith sale).using(SizeTransform(clip = false))
                },
                label = "pantalla",
            ) { d ->
                CompositionLocalProvider(LocalTransicion provides this@SharedTransitionLayout, LocalEscena provides this) {
                    when (d) {
                        is Destino.Aplicando -> Aplicando(d.a, modelo.catalogo, reintentar = { modelo.aplicar(d.a.cara) }, cerrar = {
                            if (d.a.paso is Paso.Listo) camino = null
                            modelo.cerrarAplicacion()
                        })
                        Destino.Ajustes -> Ajustes(modelo, conexion, volver = volver)
                        is Destino.Ficha -> {
                            // La misma lista que se ve en Mis caras: por ahí se desliza.
                            val nuevas = modelo.preferidas.nuevas
                            val todas = remember(orden) { ordenar(modelo.catalogo.caras, orden, Cara::nombre, Cara::agregada) }
                            val vistas = remember(todas, filtro, favoritas, busqueda) {
                                buscarCaras(filtrar(todas, filtroVigente(filtro, nuevas, favoritas), nuevas, favoritas, Cara::id, Cara::estilo, Cara::temas), busqueda)
                            }
                            Ficha(d.cara, modelo.catalogo, conexion, aplicar = { modelo.aplicar(d.cara) }, volver = volver,
                                favorita = d.cara.id in favoritas, cambiarFavorita = { modelo.preferidas.cambiarFavorita(d.cara.id) },
                                abrir = abrir,
                                lugar = remember(vistas, d.cara.id) { lugar(vistas, todas, d.cara.id, Cara::id) },
                                verTema = { tema ->
                                    filtro = tema
                                    busqueda = ""
                                    lado = 0
                                    camino = null
                                    grilla.requestScrollToItem(0)
                                },
                                deslizar = { paso ->
                                    vecina(vistas, todas, d.cara.id, paso, Cara::id)?.let {
                                        lado = paso
                                        camino = reemplazar(camino, it.id)
                                    }
                                })
                        }
                        Destino.Inicio -> MisCaras(
                            modelo.catalogo, conexion, novedad, grilla, filtro, elegirFiltro = { filtro = it },
                            nuevas = modelo.preferidas.nuevas, favoritas = favoritas, ultimas = ultimas,
                            orden = orden, cambiarOrden = modelo.preferidas::cambiarOrden,
                            busqueda = busqueda, buscar = { busqueda = it },
                            instalar = modelo::instalarNovedad, abrir = abrir, ajustes = { camino = avanzar(null, "ajustes") },
                        )
                    }
                }
            }
        }
    }
}

/** Qué pantalla se ve. [nivel] dice si se va hacia adentro o hacia afuera (para el lado de la transición). */
private sealed interface Destino {
    val nivel: Int
    val clave: String

    data object Inicio : Destino { override val nivel = 0; override val clave = "inicio" }
    data object Ajustes : Destino { override val nivel = 1; override val clave = "ajustes" }
    data class Ficha(val cara: Cara, override val nivel: Int) : Destino { override val clave = "ficha:${cara.id}" }
    data class Aplicando(val a: Aplicacion) : Destino { override val nivel = 100; override val clave = "aplicando" }
}
