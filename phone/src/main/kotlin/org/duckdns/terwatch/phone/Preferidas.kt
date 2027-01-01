// Lo que el teléfono recuerda de las caras: cuáles llegaron con la última versión cuáles son favoritas y en qué orden se ven.
package org.duckdns.terwatch.phone

import android.content.Context
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/** Filtros de Mis caras que no son un estilo (los estilos empiezan con mayúscula: no se pisan). */
internal const val FILTRO_NUEVAS = "nuevas"
internal const val FILTRO_FAVORITAS = "favoritas"

/** Qué caras había en la [version] de la app que se abrió por última vez y cuáles de ellas se marcan como nuevas. */
internal data class Memoria(val version: Long, val conocidas: Set<String>, val nuevas: Set<String>)

/**
 * Al abrir la app: si la versión cambió, las nuevas son las caras que antes no estaban. Si la versión nueva no trajo
 * caras, siguen marcadas las de antes. [previa] es null la primera vez: ahí se marcan las de [deArranque].
 */
internal fun alAbrir(previa: Memoria?, version: Long, caras: Set<String>, deArranque: Set<String>): Memoria {
    if (previa == null) return Memoria(version, caras, deArranque intersect caras)
    if (previa.version == version) return previa
    val llegaron = caras - previa.conocidas
    return Memoria(version, caras, llegaron.ifEmpty { previa.nuevas intersect caras })
}

/** El [filtro] elegido, o null (todas) si quedó vacío: se sacó la última favorita, o no hay nuevas. */
internal fun filtroVigente(filtro: String?, nuevas: Set<String>, favoritas: Set<String>): String? = when (filtro) {
    FILTRO_NUEVAS -> filtro.takeIf { nuevas.isNotEmpty() }
    FILTRO_FAVORITAS -> filtro.takeIf { favoritas.isNotEmpty() }
    else -> filtro
}

/** Las caras que deja ver [filtro]: null (todas), las nuevas, las favoritas, un estilo o un tema. */
internal fun <T> filtrar(
    lista: List<T>,
    filtro: String?,
    nuevas: Set<String>,
    favoritas: Set<String>,
    idDe: (T) -> String,
    estiloDe: (T) -> String,
    temasDe: (T) -> List<String>,
): List<T> = when (filtro) {
    null -> lista
    FILTRO_NUEVAS -> lista.filter { idDe(it) in nuevas }
    FILTRO_FAVORITAS -> lista.filter { idDe(it) in favoritas }
    else -> lista.filter { estiloDe(it) == filtro || filtro in temasDe(it) }
}

/** Los temas de las caras con cuántas tiene cada uno, del que más tiene al que menos. */
internal fun <T> contarTemas(lista: List<T>, temasDe: (T) -> List<String>): List<Pair<String, Int>> =
    lista.flatMap(temasDe).groupingBy { it }.eachCount().toList().sortedByDescending { it.second }

/** Cuántas de la [lista] deja ver cada filtro (los que no dejan ninguna no están). Con lo que se está buscando, cuenta sólo eso. */
internal fun <T> contarPorFiltro(
    lista: List<T>,
    nuevas: Set<String>,
    favoritas: Set<String>,
    idDe: (T) -> String,
    estiloDe: (T) -> String,
    temasDe: (T) -> List<String>,
): Map<String, Int> = lista.flatMap { c ->
    // Sin repetir: un estilo que se llame igual que un tema no cuenta dos veces.
    (temasDe(c) + estiloDe(c) + listOfNotNull(FILTRO_NUEVAS.takeIf { idDe(c) in nuevas }, FILTRO_FAVORITAS.takeIf { idDe(c) in favoritas })).distinct()
}.groupingBy { it }.eachCount()

/** Cuántas se muestran en "Las últimas que miraste". */
internal const val CUANTAS_ULTIMAS = 5

/** Las [ultimas] miradas, de la más reciente a la más vieja, después de mirar [id]: pasa adelante, sin repetirse. */
internal fun alMirar(ultimas: List<String>, id: String): List<String> = (listOf(id) + (ultimas - id)).take(CUANTAS_ULTIMAS)

/** Orden de Mis caras. */
enum class Orden { MasNuevas, PorNombre }

/**
 * La [lista] en el [orden] pedido. Más nuevas: por el día en que llegaron (AAAA-MM-DD); las que no lo tienen van al
 * final y las del mismo día conservan su orden. Por nombre: alfabético, sin importar tildes ni mayúsculas.
 */
internal fun <T> ordenar(lista: List<T>, orden: Orden, nombreDe: (T) -> String, agregadaDe: (T) -> String): List<T> = when (orden) {
    Orden.MasNuevas -> lista.sortedByDescending(agregadaDe)
    Orden.PorNombre -> lista.map { simplificar(nombreDe(it)) to it }.sortedBy { it.first }.map { it.second }
}

class Preferidas(private val ctx: Context, private val catalogo: Catalogo) {
    private val prefs = ctx.getSharedPreferences("caras", Context.MODE_PRIVATE)

    /** Ids de las caras que llegaron con la última versión. */
    val nuevas: Set<String> by lazy {
        val info = ctx.packageManager.getPackageInfo(ctx.packageName, 0)
        val version = info.longVersionCode
        val previa = if ("version" in prefs) Memoria(prefs.getLong("version", 0), leer("conocidas"), leer("nuevas")) else null
        // La primera vez no hay con qué comparar: en una app recién instalada no se marca ninguna; en una que venía
        // de antes, las que tienen fecha de llegada (las de antes de esto no la tienen).
        val deArranque = if (info.firstInstallTime == info.lastUpdateTime) emptySet()
        else catalogo.caras.filter { it.agregada.isNotEmpty() }.map { it.id }.toSet()
        val ids = catalogo.caras.map { it.id }.toSet()
        val m = alAbrir(previa, version, ids, deArranque)
        if (m != previa && ids.isNotEmpty()) {
            prefs.edit().putLong("version", m.version).putStringSet("conocidas", m.conocidas).putStringSet("nuevas", m.nuevas).apply()
        }
        m.nuevas
    }

    private val _favoritas = MutableStateFlow(leer("favoritas"))
    val favoritas: StateFlow<Set<String>> = _favoritas.asStateFlow()

    fun cambiarFavorita(id: String) {
        val f = _favoritas.value.let { if (id in it) it - id else it + id }
        _favoritas.value = f
        prefs.edit().putStringSet("favoritas", f).apply()
    }

    private val _ultimas = MutableStateFlow(prefs.getString("ultimas", null)?.split(",")?.filter { it.isNotEmpty() } ?: emptyList())

    /** Ids de las últimas caras miradas, la más reciente primero. */
    val ultimas: StateFlow<List<String>> = _ultimas.asStateFlow()

    fun mirar(id: String) {
        val u = alMirar(_ultimas.value, id)
        _ultimas.value = u
        prefs.edit().putString("ultimas", u.joinToString(",")).apply()
    }

    private val _orden = MutableStateFlow(Orden.entries.find { it.name == prefs.getString("orden", null) } ?: Orden.MasNuevas)
    val orden: StateFlow<Orden> = _orden.asStateFlow()

    fun cambiarOrden() {
        val o = if (_orden.value == Orden.MasNuevas) Orden.PorNombre else Orden.MasNuevas
        _orden.value = o
        prefs.edit().putString("orden", o.name).apply()
    }

    // Copia: el conjunto que devuelve SharedPreferences no se puede tocar.
    private fun leer(clave: String): Set<String> = prefs.getStringSet(clave, null)?.toSet() ?: emptySet()
}
