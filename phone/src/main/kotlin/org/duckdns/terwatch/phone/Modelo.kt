// Estado de la app del teléfono: el reloj (conectado o no, qué tiene) y la cara que se está aplicando.
package org.duckdns.terwatch.phone

import android.app.Application
import androidx.core.content.pm.PackageInfoCompat
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import org.duckdns.terwatch.actualizador.Instalador
import org.duckdns.terwatch.protocolo.EstadoReloj

sealed interface Conexion {
    data object Buscando : Conexion
    data object SinReloj : Conexion
    data class Conectado(val nombre: String, val estado: EstadoReloj?) : Conexion
}

/** Una aplicación en curso (o terminada) de una cara. */
data class Aplicacion(val cara: Cara, val paso: Paso)

class Modelo(app: Application) : AndroidViewModel(app) {
    val catalogo = Catalogo(app)
    val preferidas = Preferidas(app, catalogo)
    private val reloj = Reloj(app)

    private val _conexion = MutableStateFlow<Conexion>(Conexion.Buscando)
    val conexion: StateFlow<Conexion> = _conexion.asStateFlow()

    private val _aplicacion = MutableStateFlow<Aplicacion?>(null)
    val aplicacion: StateFlow<Aplicacion?> = _aplicacion.asStateFlow()

    private val _aviso = MutableStateFlow<String?>(null)
    val aviso: StateFlow<String?> = _aviso.asStateFlow()

    val version: Pair<String, Long> = app.packageManager.getPackageInfo(app.packageName, 0).let {
        (it.versionName ?: "") to PackageInfoCompat.getLongVersionCode(it)
    }

    private var trabajo: Job? = null

    init {
        refrescar()
        // Lee las fichas y los primeros previews antes de que hagan falta: la lista abre sin esperas.
        viewModelScope.launch(Dispatchers.Default) { preferidas.nuevas; catalogo.caras.take(10).forEach { catalogo.preview(it.id) } }
    }

    fun refrescar() {
        viewModelScope.launch {
            if (_conexion.value !is Conexion.Conectado) _conexion.value = Conexion.Buscando
            val n = reloj.nodo()
            _conexion.value = if (n == null) Conexion.SinReloj else Conexion.Conectado(n.displayName, reloj.estado(n))
        }
    }

    fun aplicar(cara: Cara) {
        trabajo?.cancel()
        _aplicacion.value = Aplicacion(cara, Paso.Mandando)
        trabajo = viewModelScope.launch {
            reloj.aplicar(cara, catalogo).collect { paso ->
                _aplicacion.value = Aplicacion(cara, paso)
                if (paso is Paso.Listo) refrescar()
            }
        }
    }

    fun cerrarAplicacion() {
        trabajo?.cancel()
        _aplicacion.value = null
    }

    fun quitar(paquete: String) {
        viewModelScope.launch {
            val n = reloj.nodo() ?: run { _aviso.value = SIN_RELOJ; return@launch }
            val r = reloj.quitar(n, paquete)
            if (!r.acepta) _aviso.value = r.motivo
            refrescar()
        }
    }

    fun olvidarAviso() { _aviso.value = null }

    // ---------- actualizaciones ----------

    val novedad = Sincronizacion.novedad
    val ultimaRevision = Sincronizacion.ultima

    /** Revisa lo publicado y pone al día reloj, caras y teléfono (sin instalar el teléfono encima de la app abierta). */
    fun revisar() {
        viewModelScope.launch {
            Sincronizacion.correr(getApplication(), enPrimerPlano = true)
            refrescar()
        }
    }

    fun instalarNovedad() {
        val n = novedad.value ?: return
        viewModelScope.launch(Dispatchers.IO) {
            runCatching { Instalador.instalar(getApplication(), n.apk, n.sha256) }.onFailure { _aviso.value = it.message }
        }
    }
}
