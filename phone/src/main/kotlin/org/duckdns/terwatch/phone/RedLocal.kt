// Android 17 corta las conexiones a la red de casa (192.168.x.x) de las apps que no tienen el permiso de red local:
// sin él, leer terwatch.duckdns.org (que apunta a la PC de casa) se queda esperando hasta el límite de tiempo.
// El permiso es del grupo "Dispositivos cercanos" y se pide una vez, al abrir la app.
package org.duckdns.terwatch.phone

import android.content.Context
import android.content.pm.PackageManager
import android.os.Build

object RedLocal {
    const val PERMISO = "android.permission.ACCESS_LOCAL_NETWORK"

    /** Hace falta pedirlo: Android 17 o más nuevo y todavía no lo diste. */
    fun falta(ctx: Context): Boolean =
        Build.VERSION.SDK_INT >= 37 && ctx.checkSelfPermission(PERMISO) != PackageManager.PERMISSION_GRANTED

    const val AVISO = "falta el permiso de dispositivos cercanos (red local). Abrí Terwatch y aceptalo, o dalo en " +
        "Ajustes → Apps → Terwatch → Permisos."
}
