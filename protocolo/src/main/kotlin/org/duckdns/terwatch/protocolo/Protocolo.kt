// Cómo se hablan el teléfono y el reloj (Wearable Data Layer). Mensajes en JSON (org.json, viene con Android).
//
// Aplicar una cara:
//   1. Teléfono → reloj: pedido APLICAR (PedidoAplicar). El reloj contesta si acepta (atiende de a una).
//   2. Teléfono → reloj: abre el canal CANAL_CARA + transferencia y manda el APK de la cara.
//   3. Reloj → teléfono: mensajes AVANCE + transferencia (Avance): recibiendo, instalando, listo o error.
// Estado del reloj (para Mis caras y Ajustes): pedido ESTADO, contesta EstadoReloj.
// Quitar la cara del reloj: pedido QUITAR (PedidoQuitar).
// Actualizar la app del reloj (la manda el teléfono, etapa 4): pedido ACTUALIZAR_RELOJ y canal CANAL_RELOJ.
package org.duckdns.terwatch.protocolo

import org.json.JSONArray
import org.json.JSONObject

/** Paquete de la app, igual en teléfono y reloj (requisito del Data Layer). */
const val PAQUETE = "org.duckdns.terwatch"

/** Paquete de una cara (lo exige Watch Face Push). */
fun paqueteDeCara(id: String) = "$PAQUETE.watchfacepush.$id"

/** Id de la cara a partir de su paquete (null si no es de Terwatch). */
fun idDeCara(paquete: String): String? = paquete.removePrefix("$PAQUETE.watchfacepush.").takeIf { it != paquete }

object Rutas {
    /** Capacidades declaradas en res/values/wear.xml de cada app: así se encuentran. */
    const val CAPACIDAD_RELOJ = "terwatch_reloj"
    const val CAPACIDAD_TELEFONO = "terwatch_telefono"

    const val ESTADO = "/terwatch/estado"
    const val APLICAR = "/terwatch/aplicar"
    const val QUITAR = "/terwatch/quitar"
    const val ACTUALIZAR_RELOJ = "/terwatch/actualizar-reloj"
    const val CANAL_CARA = "/terwatch/apk/"
    const val CANAL_RELOJ = "/terwatch/apk-reloj/"
    const val AVANCE = "/terwatch/avance/"
}

/** Qué tiene que pasar para que una cara instalada quede puesta. */
enum class Activacion {
    /** Terwatch ya tiene la cara puesta (se reemplaza y sigue puesta) o la puede poner sola. */
    AUTOMATICA,
    /** Falta que aceptes el permiso en el reloj (se pide una sola vez). */
    PERMISO,
    /** Hay que elegirla en el reloj: mantener apretada la pantalla y elegir la de Terwatch. */
    A_MANO,
}

enum class Etapa { RECIBIENDO, INSTALANDO, LISTO, ERROR }

data class CaraEnReloj(val paquete: String, val nombre: String?, val version: Long, val puesta: Boolean) {
    val id: String? get() = idDeCara(paquete)
    fun json(): JSONObject = JSONObject().put("paquete", paquete).put("nombre", nombre).put("version", version).put("puesta", puesta)

    companion object {
        fun de(j: JSONObject) = CaraEnReloj(
            paquete = j.getString("paquete"),
            nombre = j.optString("nombre").ifEmpty { null },
            version = j.optLong("version"),
            puesta = j.optBoolean("puesta"),
        )
    }
}

data class EstadoReloj(
    /** Watch Face Push está (Wear OS 6 o más). */
    val soportado: Boolean,
    val versionApp: Long,
    val versionNombre: String,
    val caras: List<CaraEnReloj>,
    val lugaresLibres: Int,
    val activacion: Activacion,
) {
    fun bytes(): ByteArray = JSONObject()
        .put("soportado", soportado).put("versionApp", versionApp).put("versionNombre", versionNombre)
        .put("caras", JSONArray(caras.map { it.json() })).put("lugaresLibres", lugaresLibres)
        .put("activacion", activacion.name)
        .toString().toByteArray()

    companion object {
        fun de(b: ByteArray): EstadoReloj {
            val j = JSONObject(String(b))
            val caras = j.optJSONArray("caras") ?: JSONArray()
            return EstadoReloj(
                soportado = j.optBoolean("soportado"),
                versionApp = j.optLong("versionApp"),
                versionNombre = j.optString("versionNombre"),
                caras = (0 until caras.length()).map { CaraEnReloj.de(caras.getJSONObject(it)) },
                lugaresLibres = j.optInt("lugaresLibres"),
                activacion = enumDe(j.optString("activacion"), Activacion.A_MANO),
            )
        }
    }
}

data class PedidoAplicar(
    val transferencia: String,
    val id: String,
    val nombre: String,
    val version: Long,
    /** Token del validador de Watch Face Push (lo saca compilar.sh). */
    val token: String,
    val tamano: Long,
    val sha256: String,
) {
    val paquete: String get() = paqueteDeCara(id)
    fun bytes(): ByteArray = JSONObject()
        .put("transferencia", transferencia).put("id", id).put("nombre", nombre).put("version", version)
        .put("token", token).put("tamano", tamano).put("sha256", sha256)
        .toString().toByteArray()

    companion object {
        fun de(b: ByteArray): PedidoAplicar {
            val j = JSONObject(String(b))
            return PedidoAplicar(
                transferencia = j.getString("transferencia"), id = j.getString("id"), nombre = j.getString("nombre"),
                version = j.optLong("version"), token = j.getString("token"), tamano = j.optLong("tamano"),
                sha256 = j.optString("sha256"),
            )
        }
    }
}

data class PedidoQuitar(val paquete: String) {
    fun bytes(): ByteArray = JSONObject().put("paquete", paquete).toString().toByteArray()

    companion object {
        fun de(b: ByteArray) = PedidoQuitar(JSONObject(String(b)).getString("paquete"))
    }
}

/** Pedido para actualizar la app del reloj: el APK llega después por CANAL_RELOJ + transferencia. */
data class PedidoActualizarReloj(val transferencia: String, val versionCode: Long, val versionNombre: String, val tamano: Long, val sha256: String) {
    fun bytes(): ByteArray = JSONObject()
        .put("transferencia", transferencia).put("versionCode", versionCode).put("versionNombre", versionNombre)
        .put("tamano", tamano).put("sha256", sha256)
        .toString().toByteArray()

    companion object {
        fun de(b: ByteArray): PedidoActualizarReloj {
            val j = JSONObject(String(b))
            return PedidoActualizarReloj(
                j.getString("transferencia"), j.getLong("versionCode"), j.optString("versionNombre"),
                j.optLong("tamano"), j.getString("sha256"),
            )
        }
    }
}

/** Respuesta a un pedido: si lo acepta y, si no, por qué (texto para mostrar, en dos oraciones). */
data class Respuesta(val acepta: Boolean, val motivo: String? = null) {
    fun bytes(): ByteArray = JSONObject().put("acepta", acepta).put("motivo", motivo).toString().toByteArray()

    companion object {
        fun de(b: ByteArray?): Respuesta {
            if (b == null || b.isEmpty()) return Respuesta(false, "El reloj no contestó. Abrí Terwatch en el reloj y probá de nuevo.")
            val j = JSONObject(String(b))
            return Respuesta(j.optBoolean("acepta"), j.optString("motivo").ifEmpty { null })
        }
    }
}

data class Avance(
    val transferencia: String,
    val etapa: Etapa,
    /** Si quedó puesta (sólo en LISTO). */
    val puesta: Boolean = false,
    /** Qué falta para que quede puesta, si no quedó. */
    val activacion: Activacion = Activacion.AUTOMATICA,
    /** Qué pasó, en dos oraciones (sólo en ERROR). */
    val error: String? = null,
) {
    fun bytes(): ByteArray = JSONObject()
        .put("transferencia", transferencia).put("etapa", etapa.name).put("puesta", puesta)
        .put("activacion", activacion.name).put("error", error)
        .toString().toByteArray()

    companion object {
        fun de(b: ByteArray): Avance {
            val j = JSONObject(String(b))
            return Avance(
                transferencia = j.getString("transferencia"),
                etapa = enumDe(j.optString("etapa"), Etapa.ERROR),
                puesta = j.optBoolean("puesta"),
                activacion = enumDe(j.optString("activacion"), Activacion.A_MANO),
                error = j.optString("error").ifEmpty { null }.takeIf { it != "null" },
            )
        }
    }
}

private inline fun <reified E : Enum<E>> enumDe(s: String?, porDefecto: E): E =
    enumValues<E>().firstOrNull { it.name == s } ?: porDefecto
