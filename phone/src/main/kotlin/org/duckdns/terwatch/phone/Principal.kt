// La app del teléfono: elegir una cara y aplicarla al reloj.
package org.duckdns.terwatch.phone

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import org.duckdns.terwatch.marca.TerColor
import org.duckdns.terwatch.marca.TerTheme
import android.widget.Toast

class Principal : ComponentActivity() {
    private val modelo: Modelo by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        setContent { TerTheme { App(modelo) } }
    }

    override fun onResume() {
        super.onResume()
        modelo.refrescar()
    }
}

@Composable
private fun App(modelo: Modelo) {
    val conexion by modelo.conexion.collectAsStateWithLifecycle()
    val aplicacion by modelo.aplicacion.collectAsStateWithLifecycle()
    val aviso by modelo.aviso.collectAsStateWithLifecycle()
    // Navegación: null = Mis caras; "ajustes"; o el id de una cara (Ficha). Aplicando tapa todo mientras dura.
    var ruta by rememberSaveable { mutableStateOf<String?>(null) }
    val ctx = androidx.compose.ui.platform.LocalContext.current

    LaunchedEffect(aviso) {
        aviso?.let { Toast.makeText(ctx, it, Toast.LENGTH_LONG).show(); modelo.olvidarAviso() }
    }

    Box(Modifier.fillMaxSize().background(TerColor.fondo).windowInsetsPadding(WindowInsets.safeDrawing)) {
        val a = aplicacion
        val cara = ruta?.let { modelo.catalogo.cara(it) }
        when {
            a != null -> {
                BackHandler { modelo.cerrarAplicacion() }
                Aplicando(a, modelo.catalogo, reintentar = { modelo.aplicar(a.cara) }, cerrar = {
                    if (a.paso is Paso.Listo) ruta = null
                    modelo.cerrarAplicacion()
                })
            }
            ruta == "ajustes" -> {
                BackHandler { ruta = null }
                Ajustes(modelo, conexion, volver = { ruta = null })
            }
            cara != null -> {
                BackHandler { ruta = null }
                Ficha(cara, modelo.catalogo, conexion, aplicar = { modelo.aplicar(cara) }, volver = { ruta = null })
            }
            else -> MisCaras(modelo.catalogo, conexion, abrir = { ruta = it.id }, ajustes = { ruta = "ajustes" })
        }
    }
}
