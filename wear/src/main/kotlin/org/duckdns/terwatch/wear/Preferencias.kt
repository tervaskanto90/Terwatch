package org.duckdns.terwatch.wear

import android.content.Context
import androidx.core.content.edit

/** Lo que el reloj tiene que recordar entre reinicios. */
class Preferencias(ctx: Context) {
    private val p = ctx.getSharedPreferences("terwatch", Context.MODE_PRIVATE)

    /** Ya se usó setWatchFaceAsActive (Android lo deja una sola vez). */
    var activacionUsada: Boolean
        get() = p.getBoolean("activacionUsada", false)
        set(v) = p.edit(commit = true) { putBoolean("activacionUsada", v) }

    /** El permiso de dejar la cara puesta se rechazó (se pide una sola vez; después, desde los ajustes del reloj). */
    var permisoDenegado: Boolean
        get() = p.getBoolean("permisoDenegado", false)
        set(v) = p.edit(commit = true) { putBoolean("permisoDenegado", v) }

    /** Se pidió el permiso alguna vez (para no volver a pedirlo al abrir la app). */
    var permisoPedido: Boolean
        get() = p.getBoolean("permisoPedido", false)
        set(v) = p.edit(commit = true) { putBoolean("permisoPedido", v) }

    fun nombre(paquete: String): String? = p.getString("nombre:$paquete", null)
    fun guardarNombre(paquete: String, nombre: String) = p.edit(commit = true) { putString("nombre:$paquete", nombre) }
}
