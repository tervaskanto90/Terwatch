// Sólo en la versión de desarrollo. La pantalla del reloj, que además instala una cara como si la mandara el teléfono:
//   adb push salida/assets/caras/terminima/cara.apk /data/local/tmp/cara.apk
//   adb shell run-as org.duckdns.terwatch cp /data/local/tmp/cara.apk files/cara.apk
//   adb shell am start -n org.duckdns.terwatch/.wear.PruebaSinTelefono \
//     --es id terminima --es nombre "'Ter Mínima'" --es token "$(cat salida/assets/caras/terminima/token.txt)"
// Con --es quitar <paquete> quita esa cara. Con --es actualizar <sha256> instala files/nueva.apk como versión nueva de
// la app (lo que hace el reloj cuando el teléfono le manda una actualización). El resultado queda en logcat (etiqueta TerwatchPrueba).
// Es una actividad (y no un receptor) porque Android congela una app que trabaja sin nada en pantalla.
package org.duckdns.terwatch.wear

import android.content.Intent
import android.os.Bundle
import android.util.Log
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import org.duckdns.terwatch.actualizador.Instalador
import org.duckdns.terwatch.protocolo.PedidoAplicar
import java.io.File

class PruebaSinTelefono : Principal() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (savedInstanceState == null) probar(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        probar(intent)
    }

    private fun probar(intent: Intent) = lifecycleScope.launch(Dispatchers.IO) {
        try {
            intent.getStringExtra("quitar")?.let {
                Log.i(TAG, "quitar $it: ${caras.quitar(it)}")
                Estado.huboCambios()
                return@launch
            }
            intent.getStringExtra("actualizar")?.let { sha ->
                val apk = File(filesDir, "nueva.apk")
                Instalador.verificar(this@PruebaSinTelefono, apk, sha)
                Log.i(TAG, "verificada, instalando (instala sola: ${Instalador.instalaSola(this@PruebaSinTelefono)})")
                Instalador.instalar(this@PruebaSinTelefono, apk, sha)
                return@launch
            }
            val id = intent.getStringExtra("id") ?: return@launch
            val apk = File(filesDir, "cara.apk")
            val p = PedidoAplicar(
                transferencia = "prueba-${System.currentTimeMillis()}", id = id,
                nombre = intent.getStringExtra("nombre") ?: id, version = 1,
                token = intent.getStringExtra("token").orEmpty(), tamano = apk.length(), sha256 = sha256(apk),
            )
            Estado.mostrar(Pantalla.Instalando(p.nombre))
            val a = caras.instalar(apk, p)
            Log.i(TAG, "resultado: $a")
            Estado.mostrar(if (a.error != null) Pantalla.Fallo(a.error!!) else Pantalla.Lista(p.nombre, a.puesta, a.activacion))
            Estado.huboCambios()
            Log.i(TAG, "estado: ${caras.estado()}")
        } catch (e: Exception) {
            Log.e(TAG, "falló", e)
        }
    }

    private companion object { const val TAG = "TerwatchPrueba" }
}
