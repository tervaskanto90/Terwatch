package org.duckdns.terwatch.wear

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import org.duckdns.terwatch.protocolo.Activacion

/** Lo que muestra la única pantalla del reloj (la actualizan el oyente y la actividad). */
sealed interface Pantalla {
    /** Sin nada en curso: muestra la cara de Terwatch que está en el reloj (o ninguna). */
    data object Reposo : Pantalla
    data class Recibiendo(val nombre: String) : Pantalla
    data class Instalando(val nombre: String) : Pantalla
    data class Lista(val nombre: String, val puesta: Boolean, val activacion: Activacion) : Pantalla
    data class Fallo(val texto: String) : Pantalla
    data class ActualizandoApp(val version: String) : Pantalla
}

/** Estado compartido del proceso del reloj. */
object Estado {
    private val _pantalla = MutableStateFlow<Pantalla>(Pantalla.Reposo)
    val pantalla: StateFlow<Pantalla> = _pantalla.asStateFlow()
    fun mostrar(p: Pantalla) { _pantalla.value = p }

    /** Del último pedido: a quién avisar si el permiso se acepta después (desde la pantalla del reloj). */
    @Volatile var ultimoNodo: String? = null
    @Volatile var ultimaTransferencia: String? = null

    /** Cambia cada vez que se instala o quita algo, para que la pantalla vuelva a leer qué hay en el reloj. */
    private val _cambios = MutableStateFlow(0)
    val cambios: StateFlow<Int> = _cambios.asStateFlow()
    fun huboCambios() { _cambios.value++ }
}
