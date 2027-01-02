// Las cuatro pantallas del teléfono: Mis caras, Ficha, Aplicando y Ajustes. Todo cuadrado salvo los previews.
package org.duckdns.terwatch.phone

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.AnimatedVisibilityScope
import androidx.compose.animation.ExperimentalSharedTransitionApi
import androidx.compose.animation.SharedTransitionScope
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.lazy.grid.LazyGridState
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import kotlinx.coroutines.launch
import androidx.compose.runtime.produceState
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import org.duckdns.terwatch.marca.tocable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items as itemsDeFila
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.CustomAccessibilityAction
import androidx.compose.ui.semantics.customActions
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import org.duckdns.terwatch.marca.Boton
import org.duckdns.terwatch.marca.ConAcento
import org.duckdns.terwatch.marca.Icono
import org.duckdns.terwatch.marca.Kicker
import org.duckdns.terwatch.marca.LineaProgreso
import org.duckdns.terwatch.marca.Lucide
import org.duckdns.terwatch.marca.NombreTerwatch
import org.duckdns.terwatch.marca.PreviewRedondo
import org.duckdns.terwatch.marca.Regla
import org.duckdns.terwatch.marca.Simbolo
import org.duckdns.terwatch.marca.Ter
import org.duckdns.terwatch.marca.TerColor
import org.duckdns.terwatch.marca.TerControl
import org.duckdns.terwatch.marca.TerDuracion
import org.duckdns.terwatch.marca.TerEspacio
import org.duckdns.terwatch.marca.TerTelefono
import org.duckdns.terwatch.marca.Texto
import org.duckdns.terwatch.marca.Variante
import org.duckdns.terwatch.protocolo.Activacion
import org.duckdns.terwatch.protocolo.CaraEnReloj

private val margen = TerTelefono.margen

/** La cara de Terwatch que tiene el reloj, si hay. */
private fun enReloj(c: Conexion): CaraEnReloj? = (c as? Conexion.Conectado)?.estado?.caras?.firstOrNull()

/** El preview de una cara: si ya está en memoria aparece en el acto; si no, se lee aparte y entra con un fundido. */
@Composable
private fun rememberPreview(catalogo: Catalogo, id: String, ambiente: Boolean = false): ImageBitmap? {
    val img by produceState(catalogo.previewListo(id, ambiente), id, ambiente) { value = catalogo.preview(id, ambiente) }
    return img
}

// Transición entre pantallas: el preview de la cara viaja de la lista a la ficha (y a Aplicando) en vez de aparecer.
@OptIn(ExperimentalSharedTransitionApi::class)
val LocalTransicion = staticCompositionLocalOf<SharedTransitionScope?> { null }
val LocalEscena = staticCompositionLocalOf<AnimatedVisibilityScope?> { null }

@OptIn(ExperimentalSharedTransitionApi::class)
@Composable
private fun Modifier.compartido(clave: String): Modifier {
    val t = LocalTransicion.current ?: return this
    val e = LocalEscena.current ?: return this
    return with(t) { this@compartido.sharedElement(rememberSharedContentState(clave), e) }
}

/** Plural del estilo para los filtros de Mis caras. */
private fun plural(estilo: String): String = when (estilo) {
    "Digital" -> "Digitales"
    "Palabras" -> "Palabras"
    "" -> "Otras"
    else -> estilo + "s"
}

private fun nombreDeFiltro(filtro: String, esTema: Boolean): String = when {
    filtro == FILTRO_NUEVAS -> "Nuevas"
    filtro == FILTRO_FAVORITAS -> "Favoritas"
    esTema -> filtro
    else -> plural(filtro)
}

// ---------- Mis caras ----------

@Composable
fun MisCaras(
    catalogo: Catalogo,
    conexion: Conexion,
    novedad: Sincronizacion.Novedad?,
    grilla: LazyGridState,
    filtro: String?,
    elegirFiltro: (String?) -> Unit,
    nuevas: Set<String>,
    favoritas: Set<String>,
    ultimas: List<String>,
    orden: Orden,
    cambiarOrden: () -> Unit,
    busqueda: String,
    buscar: (String) -> Unit,
    instalar: () -> Unit,
    abrir: (Cara) -> Unit,
    ajustes: () -> Unit,
) {
    val actual = enReloj(conexion)
    val estilos = remember(catalogo) { catalogo.caras.groupingBy { it.estilo }.eachCount().entries.sortedByDescending { it.value } }
    val temas = remember(catalogo) { contarTemas(catalogo.caras, Cara::temas) }
    val vigente = filtroVigente(filtro, nuevas, favoritas)
    val ordenadas = remember(catalogo, orden) { ordenar(catalogo.caras, orden, Cara::nombre, Cara::agregada) }
    // Primero lo buscado y después el filtro: así cada filtro dice cuántas hay de lo que se está buscando.
    val coinciden = remember(ordenadas, busqueda) { buscarCaras(ordenadas, busqueda) }
    val caras = remember(coinciden, vigente, nuevas, favoritas) {
        filtrar(coinciden, vigente, nuevas, favoritas, Cara::id, Cara::estilo, Cara::temas)
    }
    val cuantas = remember(coinciden, nuevas, favoritas) {
        contarPorFiltro(coinciden, nuevas, favoritas, Cara::id, Cara::estilo, Cara::temas)
    }
    // Sólo cambia al cruzar el límite: mirar el índice directo redibujaría la lista en cada paso del scroll.
    val lejos by remember(grilla) { derivedStateOf { grilla.firstVisibleItemIndex > 12 } }
    val alcance = rememberCoroutineScope()
    Box(Modifier.fillMaxSize()) {
        LazyVerticalGrid(
            columns = GridCells.Fixed(2),
            state = grilla,
            modifier = Modifier.fillMaxSize(),
            contentPadding = androidx.compose.foundation.layout.PaddingValues(margen),
            horizontalArrangement = Arrangement.spacedBy(TerEspacio.e4),
            verticalArrangement = Arrangement.spacedBy(TerEspacio.e5),
        ) {
            item(span = { GridItemSpan(2) }, key = "cabeza", contentType = "cabeza") {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Simbolo(tamano = 36.dp)
                    Spacer(Modifier.width(TerEspacio.e2))
                    NombreTerwatch(Modifier.weight(1f))
                    Boton(null, ajustes, variante = Variante.Fantasma, tamano = TerControl.medio, icono = Lucide.settings, descripcion = "Ajustes")
                }
            }
            if (novedad != null) {
                item(span = { GridItemSpan(2) }, key = "novedad", contentType = "novedad") {
                    Column(
                        Modifier.fillMaxWidth().background(TerColor.superficie).padding(TerEspacio.e4).animateItem(),
                        verticalArrangement = Arrangement.spacedBy(TerEspacio.e3),
                    ) {
                        Kicker("VERSIÓN NUEVA")
                        Texto("Terwatch ${novedad.versionName} está lista. Se instala sola cuando no la estés usando.", estilo = Ter.tipo.chico)
                        Boton("Instalar ahora", instalar, tamano = TerControl.medio, icono = Lucide.download)
                    }
                }
            }
            item(span = { GridItemSpan(2) }, key = "reloj", contentType = "reloj") {
                Column(verticalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Kicker("EN EL RELOJ", Modifier.weight(1f))
                        // Elige entre las que se están viendo (respeta el filtro y la búsqueda), nunca la que ya está puesta.
                        val puesta = actual?.let { catalogo.porPaquete(it.paquete)?.id }
                        Boton(
                            "Una al azar", { alAzar(caras, setOfNotNull(puesta), Cara::id)?.let(abrir) },
                            variante = Variante.Fantasma, tamano = TerControl.chico, descripcion = "Ver una cara al azar",
                        )
                    }
                    EnElReloj(catalogo, conexion, actual, abrir)
                }
            }
            // Buscando no aparecen: ahí molestarían.
            val miradas = ultimas.mapNotNull(catalogo::cara)
            if (miradas.size > 1 && busqueda.isBlank()) {
                item(span = { GridItemSpan(2) }, key = "ultimas", contentType = "ultimas") { Ultimas(miradas, catalogo, abrir) }
            }
            item(span = { GridItemSpan(2) }, key = "filtros", contentType = "filtros") {
                Column(Modifier.padding(top = TerEspacio.e2), verticalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Kicker("MIS CARAS · ${caras.size}", Modifier.weight(1f))
                        val nombreOrden = if (orden == Orden.MasNuevas) "Más nuevas primero" else "Por nombre"
                        Boton(nombreOrden, cambiarOrden, variante = Variante.Fantasma, tamano = TerControl.chico, descripcion = "Orden: $nombreOrden. Tocá para cambiarlo")
                    }
                    Buscador(busqueda, buscar)
                    if (estilos.size > 1) {
                        // Arranca en el filtro elegido: los temas están al final y no se verían al llegar desde una ficha.
                        // Los que no tienen nada de lo buscado no se muestran, salvo el elegido (para poder soltarlo).
                        val seVe = { f: String -> f == vigente || f in cuantas }
                        val estilosVistos = estilos.filter { seVe(it.key) }
                        val temasVistos = temas.filter { seVe(it.first) }
                        val enFila = listOfNotNull(FILTRO_NUEVAS.takeIf(seVe), "", FILTRO_FAVORITAS.takeIf(seVe)) +
                            estilosVistos.map { it.key } + temasVistos.map { it.first }
                        val fila = rememberLazyListState(if (vigente == null) 0 else enFila.indexOf(vigente).coerceAtLeast(0))
                        LazyRow(state = fila, horizontalArrangement = Arrangement.spacedBy(TerEspacio.e2)) {
                            if (seVe(FILTRO_NUEVAS)) item(key = FILTRO_NUEVAS) { Filtro("Nuevas ${cuantas[FILTRO_NUEVAS] ?: 0}", FILTRO_NUEVAS, vigente, elegirFiltro) }
                            item(key = "todas") { Filtro(if (busqueda.isBlank()) "Todas" else "Todas ${coinciden.size}", null, vigente, elegirFiltro) }
                            if (seVe(FILTRO_FAVORITAS)) item(key = FILTRO_FAVORITAS) { Filtro("Favoritas ${cuantas[FILTRO_FAVORITAS] ?: 0}", FILTRO_FAVORITAS, vigente, elegirFiltro) }
                            itemsDeFila(estilosVistos, key = { it.key }) { (estilo, _) ->
                                Filtro("${plural(estilo)} ${cuantas[estilo] ?: 0}", estilo, vigente, elegirFiltro)
                            }
                            itemsDeFila(temasVistos, key = { "tema-${it.first}" }) { (tema, _) ->
                                Filtro("$tema ${cuantas[tema] ?: 0}", tema, vigente, elegirFiltro)
                            }
                        }
                    }
                }
            }
            if (caras.isEmpty()) {
                item(span = { GridItemSpan(2) }, key = "nada", contentType = "nada") {
                    // Si con el filtro no hay pero sin él sí, un botón para verlas sin volver a escribir.
                    val enOtras = if (vigente == null) 0 else coinciden.size
                    Column(verticalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
                        Texto(
                            if (vigente == null || enOtras == 0) "No hay caras con eso. Probá con otra palabra."
                            else "No hay caras con eso en ${nombreDeFiltro(vigente, temas.any { it.first == vigente })}.",
                            estilo = Ter.tipo.chico, color = TerColor.texto2,
                        )
                        if (enOtras > 0) {
                            Boton("Ver en todas ($enOtras)", { elegirFiltro(null) }, tamano = TerControl.medio, variante = Variante.Secundario)
                        }
                    }
                }
            }
            items(caras, key = { it.id }, contentType = { "cara" }) { cara ->
                val esLaDelReloj = actual?.paquete == cara.paquete
                Column(
                    Modifier.animateItem().tocable("ver la cara") { abrir(cara) },
                    verticalArrangement = Arrangement.spacedBy(TerEspacio.e2),
                ) {
                    // Sin descripción: el nombre está escrito abajo y Talkback lo leería dos veces.
                    PreviewRedondo(
                        rememberPreview(catalogo, cara.id), null,
                        Modifier.compartido("cara-${cara.id}").fillMaxWidth().aspectRatio(1f),
                        aro = if (esLaDelReloj) cara.acento else TerColor.borde,
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(TerEspacio.e2), verticalAlignment = Alignment.CenterVertically) {
                        Texto(cara.nombre, Modifier.weight(1f, fill = false), estilo = Ter.tipo.t4, maxLineas = 1)
                        if (cara.id in favoritas) {
                            Icono(Lucide.heart, Modifier.semantics { contentDescription = "Favorita" }, tamano = 16.dp, color = TerColor.acento)
                        }
                        if (cara.id in nuevas) Texto("Nueva", estilo = Ter.tipo.meta, color = TerColor.acento, maxLineas = 1)
                    }
                    Texto(if (esLaDelReloj) "${cara.estilo} · En el reloj" else cara.estilo, estilo = Ter.tipo.meta, color = TerColor.texto2, maxLineas = 1)
                }
            }
        }
        AnimatedVisibility(
            lejos, Modifier.align(Alignment.BottomCenter).padding(bottom = TerEspacio.e3),
            enter = fadeIn(tween(TerDuracion.media)), exit = fadeOut(tween(TerDuracion.rapida)),
        ) {
            Boton("Volver arriba", { alcance.launch { grilla.animateScrollToItem(0) } }, tamano = TerControl.medio)
        }
    }
}

/** Fila chica con las últimas caras miradas, para volver a una sin buscarla. */
@Composable
private fun Ultimas(caras: List<Cara>, catalogo: Catalogo, abrir: (Cara) -> Unit) {
    Column(Modifier.padding(top = TerEspacio.e2), verticalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
        Kicker("LAS ÚLTIMAS QUE MIRASTE")
        Row(horizontalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
            for (cara in caras) {
                PreviewRedondo(
                    rememberPreview(catalogo, cara.id), cara.nombre,
                    Modifier.weight(1f).tocable("ver la cara") { abrir(cara) }.aspectRatio(1f), aro = TerColor.borde,
                )
            }
            repeat(CUANTAS_ULTIMAS - caras.size) { Spacer(Modifier.weight(1f)) }
        }
    }
}

/** Un botón de la fila de filtros. Tocar el que ya está elegido vuelve a Todas. */
@Composable
private fun Filtro(texto: String, valor: String?, elegido: String?, elegir: (String?) -> Unit) {
    val puesto = valor == elegido
    Boton(texto, { elegir(if (puesto) null else valor) }, Modifier.semantics { selected = puesto }, tamano = TerControl.chico, variante = if (puesto) Variante.Primario else Variante.Secundario)
}

/** Campo para buscar caras mientras se escribe, con una cruz para borrar. */
@Composable
private fun Buscador(texto: String, cambiar: (String) -> Unit) {
    val foco = LocalFocusManager.current
    BasicTextField(
        value = texto,
        onValueChange = cambiar,
        modifier = Modifier.fillMaxWidth().semantics { contentDescription = "Buscar caras" },
        textStyle = Ter.tipo.cuerpo.copy(color = TerColor.texto),
        singleLine = true,
        cursorBrush = SolidColor(TerColor.acento),
        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
        keyboardActions = KeyboardActions(onSearch = { foco.clearFocus() }),
        decorationBox = { campo ->
            Row(
                Modifier.fillMaxWidth().height(TerControl.toque).background(TerColor.superficie).padding(start = TerEspacio.e3),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Icono(Lucide.search, tamano = 20.dp, color = TerColor.texto2)
                Spacer(Modifier.width(TerEspacio.e2))
                Box(Modifier.weight(1f)) {
                    if (texto.isEmpty()) Texto("Buscar por nombre o tema", color = TerColor.texto2, maxLineas = 1)
                    campo()
                }
                if (texto.isNotEmpty()) {
                    Boton(null, { cambiar("") }, variante = Variante.Fantasma, tamano = TerControl.medio, icono = Lucide.x, descripcion = "Borrar la búsqueda")
                }
            }
        },
    )
}

@Composable
private fun EnElReloj(catalogo: Catalogo, conexion: Conexion, actual: CaraEnReloj?, abrir: (Cara) -> Unit) {
    when {
        conexion is Conexion.Buscando -> Texto("Buscando el reloj…", estilo = Ter.tipo.chico, color = TerColor.texto2)
        conexion is Conexion.SinReloj -> Aviso(SIN_RELOJ, Lucide.bluetoothOff)
        (conexion as Conexion.Conectado).estado?.soportado == false ->
            Aviso("Tu reloj no deja instalar caras desde apps. Necesita Wear OS 6 o más nuevo.", Lucide.circleAlert)
        actual == null -> Texto("Todavía no aplicaste ninguna cara. Elegí una de abajo.", estilo = Ter.tipo.cuerpo, color = TerColor.texto2)
        else -> {
            val cara = catalogo.porPaquete(actual.paquete)
            Column(
                Modifier.fillMaxWidth().then(
                    if (cara != null) Modifier.tocable("ver la cara", escala = 0.98f) { abrir(cara) } else Modifier,
                ),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(TerEspacio.e3),
            ) {
                PreviewRedondo(
                    cara?.let { rememberPreview(catalogo, it.id) }, null, Modifier.size(224.dp),
                    aro = cara?.acento ?: TerColor.borde,
                )
                Texto(cara?.nombre ?: actual.nombre ?: actual.paquete, estilo = Ter.tipo.t2, alineacion = TextAlign.Center)
                Texto(
                    if (actual.puesta) "Puesta" else "Instalada, pero no puesta. Elegila en el reloj manteniendo apretada la esfera.",
                    estilo = Ter.tipo.meta, color = TerColor.texto2, alineacion = TextAlign.Center,
                )
            }
        }
    }
}

@Composable
private fun Aviso(texto: String, icono: List<String>, color: androidx.compose.ui.graphics.Color = TerColor.texto2) {
    Row(horizontalArrangement = Arrangement.spacedBy(TerEspacio.e2)) {
        Icono(icono, tamano = 20.dp, color = color)
        Texto(texto, Modifier.weight(1f), estilo = Ter.tipo.chico, color = TerColor.texto)
    }
}

// ---------- Ficha ----------

/** Deslizar al costado: 1 pide la siguiente, -1 la anterior. Con el lector de pantalla, son dos acciones de la página. */
@Composable
private fun Modifier.alDeslizar(deslizar: (Int) -> Unit): Modifier {
    val pedir by rememberUpdatedState(deslizar)
    return pointerInput(Unit) {
        var corrido = 0f
        detectHorizontalDragGestures(
            onDragStart = { corrido = 0f },
            onDragEnd = { if (kotlin.math.abs(corrido) > 56.dp.toPx()) pedir(if (corrido < 0) 1 else -1) },
        ) { toque, cuanto ->
            toque.consume()
            corrido += cuanto
        }
    }.semantics {
        customActions = listOf(
            CustomAccessibilityAction("Cara siguiente") { pedir(1); true },
            CustomAccessibilityAction("Cara anterior") { pedir(-1); true },
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun Ficha(
    cara: Cara,
    catalogo: Catalogo,
    conexion: Conexion,
    aplicar: () -> Unit,
    volver: () -> Unit,
    favorita: Boolean,
    cambiarFavorita: () -> Unit,
    abrir: (Cara) -> Unit,
    lugar: String?,
    verTema: (String) -> Unit,
    deslizar: (Int) -> Unit,
) {
    var ambiente by rememberSaveable(cara.id) { mutableStateOf(false) }
    val contexto = LocalContext.current
    val alcance = rememberCoroutineScope()
    val estaEnElReloj = enReloj(conexion)?.paquete == cara.paquete
    ConAcento(cara.acento) {
        Pagina(volver, Modifier.alDeslizar(deslizar)) {
            PreviewRedondo(
                rememberPreview(catalogo, cara.id, ambiente), if (ambiente) "Así se ve en modo ambiente" else "Así se ve en el reloj",
                Modifier.compartido("cara-${cara.id}").fillMaxWidth(0.72f).widthIn(max = 288.dp).aspectRatio(1f)
                    .align(Alignment.CenterHorizontally),
                aro = if (estaEnElReloj) cara.acento else TerColor.borde,
            )
            if (lugar != null) {
                Texto(lugar, Modifier.align(Alignment.CenterHorizontally), estilo = Ter.tipo.meta, color = TerColor.texto3)
            }
            Spacer(Modifier.height(TerEspacio.e2))
            Texto(cara.nombre, estilo = Ter.tipo.t1)
            Texto(cara.descripcion, estilo = Ter.tipo.cuerpo, color = TerColor.texto2)
            Texto(
                listOfNotNull(
                    cara.estilo,
                    if (cara.ambiente) "Modo ambiente" else null,
                    if (cara.complicaciones > 0) "${cara.complicaciones} complicaciones" else null,
                    "Versión ${cara.versionNombre}",
                    if (estaEnElReloj) "En el reloj" else null,
                ).joinToString(" · "),
                estilo = Ter.tipo.meta, color = TerColor.texto3,
            )
            if (cara.temas.isNotEmpty()) {
                FlowRow(horizontalArrangement = Arrangement.spacedBy(TerEspacio.e2), verticalArrangement = Arrangement.spacedBy(TerEspacio.e2)) {
                    for (tema in cara.temas) {
                        Boton(tema, { verTema(tema) }, tamano = TerControl.chico, variante = Variante.Secundario, descripcion = "Ver las caras de $tema")
                    }
                }
            }
            Spacer(Modifier.height(TerEspacio.e3))
            Boton("Aplicar al reloj", aplicar, Modifier.fillMaxWidth(), lleno = true, icono = Lucide.watch, vibracion = HapticFeedbackType.Confirm)
            Boton(
                if (favorita) "Quitar de favoritas" else "Sumar a favoritas", cambiarFavorita, Modifier.fillMaxWidth(),
                lleno = true, variante = Variante.Secundario, icono = if (favorita) Lucide.x else Lucide.heart,
            )
            if (cara.ambiente) {
                Boton(
                    if (ambiente) "Ver modo normal" else "Ver modo ambiente", { ambiente = !ambiente }, Modifier.fillMaxWidth(),
                    lleno = true, variante = Variante.Secundario, icono = if (ambiente) Lucide.sun else Lucide.moon,
                )
            }
            Boton(
                "Compartir", { alcance.launch { compartir(contexto, cara) } }, Modifier.fillMaxWidth(),
                lleno = true, variante = Variante.Secundario, icono = Lucide.share2, descripcion = "Compartir la imagen de ${cara.nombre}",
            )
            Parecidas(cara, catalogo, abrir)
        }
    }
}

/** Al pie de la ficha: tres caras del mismo estilo o tema y un botón para saltar a cualquier otra. */
@Composable
private fun Parecidas(cara: Cara, catalogo: Catalogo, abrir: (Cara) -> Unit) {
    val lista = remember(cara.id, catalogo) { parecidas(catalogo.caras, cara, 3, Cara::estilo, Cara::descripcion, Cara::temas) }
    Column(Modifier.padding(top = TerEspacio.e3), verticalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
        Regla(Modifier.fillMaxWidth())
        Row(verticalAlignment = Alignment.CenterVertically) {
            Kicker(if (lista.isEmpty()) "SEGUIR MIRANDO" else "PARECIDAS", Modifier.weight(1f))
            Boton(
                "Otra al azar", { alAzar(catalogo.caras, setOf(cara.id), Cara::id)?.let(abrir) },
                variante = Variante.Fantasma, tamano = TerControl.chico, descripcion = "Ver otra cara al azar",
            )
        }
        if (lista.isNotEmpty()) {
            Row(horizontalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
                for (otra in lista) {
                    Column(
                        Modifier.weight(1f).tocable("ver la cara") { abrir(otra) },
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(TerEspacio.e2),
                    ) {
                        PreviewRedondo(rememberPreview(catalogo, otra.id), null, Modifier.fillMaxWidth().aspectRatio(1f), aro = TerColor.borde)
                        Texto(otra.nombre, estilo = Ter.tipo.meta, alineacion = TextAlign.Center, maxLineas = 1)
                    }
                }
                // Con una o dos, que no se agranden para llenar la fila.
                repeat(3 - lista.size) { Spacer(Modifier.weight(1f)) }
            }
        }
    }
}

// ---------- Aplicando ----------

@Composable
fun Aplicando(a: Aplicacion, catalogo: Catalogo, reintentar: () -> Unit, cerrar: () -> Unit) {
    val cara = a.cara
    // Vibra cuando termina: un toque firme si salió, uno de rechazo si falló.
    val vibrar = LocalHapticFeedback.current
    LaunchedEffect(a.paso) {
        when (a.paso) {
            is Paso.Listo -> vibrar.performHapticFeedback(HapticFeedbackType.Confirm)
            is Paso.Fallo -> vibrar.performHapticFeedback(HapticFeedbackType.Reject)
            else -> Unit
        }
    }
    ConAcento(cara.acento) {
        Column(
            Modifier.fillMaxSize().padding(margen),
            verticalArrangement = Arrangement.spacedBy(TerEspacio.e4, Alignment.CenterVertically),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            PreviewRedondo(rememberPreview(catalogo, cara.id), null, Modifier.compartido("cara-${cara.id}").size(224.dp), aro = cara.acento)
            Texto(cara.nombre, estilo = Ter.tipo.t2, alineacion = TextAlign.Center)
            val progreso = when (a.paso) {
                Paso.Bajando, Paso.Mandando, Paso.Instalando -> null
                is Paso.Listo -> 1f
                is Paso.Fallo -> 0f
            }
            LineaProgreso(progreso, Modifier.fillMaxWidth(0.6f), color = cara.acento)
            val (texto, color) = when (val p = a.paso) {
                Paso.Bajando -> "Bajando la cara…" to TerColor.texto2
                Paso.Mandando -> "Mandando al reloj…" to TerColor.texto2
                Paso.Instalando -> "Instalando…" to TerColor.texto2
                is Paso.Listo -> when {
                    p.puesta -> "Listo, ya la tenés puesta." to TerColor.texto
                    p.activacion == Activacion.PERMISO ->
                        "Está instalada. Abrí Terwatch en el reloj y aceptá el permiso para que quede puesta." to TerColor.texto
                    else -> "Está instalada. Para ponerla, mantené apretada la esfera del reloj y elegila." to TerColor.texto
                }
                is Paso.Fallo -> p.texto to TerColor.texto
            }
            Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(TerEspacio.e2)) {
                if (a.paso is Paso.Fallo) Icono(Lucide.circleAlert, tamano = 20.dp, color = TerColor.rojo)
                if (a.paso is Paso.Listo && (a.paso as Paso.Listo).puesta) Icono(Lucide.check, tamano = 20.dp, color = TerColor.ok)
                // Talkback avisa solo cuando cambia el paso.
                Texto(texto, Modifier.semantics { liveRegion = LiveRegionMode.Polite }, estilo = Ter.tipo.cuerpo, color = color, alineacion = TextAlign.Center)
            }
            when (a.paso) {
                is Paso.Fallo -> {
                    Boton("Probar de nuevo", reintentar, Modifier.fillMaxWidth(), lleno = true, icono = Lucide.refreshCw)
                    Boton("Volver", cerrar, Modifier.fillMaxWidth(), lleno = true, variante = Variante.Fantasma)
                }
                is Paso.Listo -> Boton("Listo", cerrar, Modifier.fillMaxWidth(), lleno = true)
                else -> Unit
            }
        }
    }
}

// ---------- Ajustes ----------

@Composable
fun Ajustes(
    modelo: Modelo,
    conexion: Conexion,
    volver: () -> Unit,
) {
    Pagina(volver) {
        Texto("Ajustes", estilo = Ter.tipo.t1)
        Seccion("CONEXIÓN") {
            when (conexion) {
                Conexion.Buscando -> Texto("Buscando el reloj…", estilo = Ter.tipo.cuerpo, color = TerColor.texto2)
                Conexion.SinReloj -> Aviso(SIN_RELOJ, Lucide.bluetoothOff)
                is Conexion.Conectado -> Texto("Conectado a ${conexion.nombre}.", estilo = Ter.tipo.cuerpo)
            }
            Boton("Buscar de nuevo", modelo::refrescar, variante = Variante.Secundario, tamano = TerControl.medio, icono = Lucide.refreshCw)
        }
        Seccion("EN EL RELOJ") {
            val actual = enReloj(conexion)
            if (conexion !is Conexion.Conectado || conexion.estado == null) {
                Texto("Sin datos: hace falta el reloj conectado.", estilo = Ter.tipo.cuerpo, color = TerColor.texto2)
            } else if (actual == null) {
                Texto("No hay ninguna cara de Terwatch en el reloj.", estilo = Ter.tipo.cuerpo, color = TerColor.texto2)
            } else {
                val nombre = modelo.catalogo.porPaquete(actual.paquete)?.nombre ?: actual.nombre ?: actual.paquete
                Texto(nombre + if (actual.puesta) " (puesta)" else "", estilo = Ter.tipo.cuerpo)
                Boton("Quitar del reloj", { modelo.quitar(actual.paquete) }, variante = Variante.Secundario, tamano = TerControl.medio, icono = Lucide.trash2)
                Texto(
                    "Si la quitás y después aplicás otra, puede que tengas que elegirla a mano en el reloj.",
                    estilo = Ter.tipo.meta, color = TerColor.texto3,
                )
            }
        }
        Seccion("ACTUALIZACIONES") {
            val novedad by modelo.novedad.collectAsStateWithLifecycle()
            val ultima by modelo.ultimaRevision.collectAsStateWithLifecycle()
            Texto(
                "Terwatch se actualiza sola: el teléfono, el reloj y las caras. Revisa al abrirse y cada 15 minutos.",
                estilo = Ter.tipo.chico, color = TerColor.texto2,
            )
            Texto(ultima?.let { "Última revisión: $it" } ?: "Todavía no revisó.", estilo = Ter.tipo.meta, color = TerColor.texto3)
            novedad?.let { Boton("Instalar ${it.versionName}", modelo::instalarNovedad, tamano = TerControl.medio, icono = Lucide.download) }
            Boton("Buscar ahora", modelo::revisar, variante = Variante.Secundario, tamano = TerControl.medio, icono = Lucide.refreshCw)
        }
        Seccion("VERSIÓN") {
            Texto("Teléfono: ${modelo.version.first} (${modelo.version.second})", estilo = Ter.tipo.cuerpo)
            val r = (conexion as? Conexion.Conectado)?.estado
            Texto(
                if (r != null) "Reloj: ${r.versionNombre} (${r.versionApp})" else "Reloj: sin datos",
                estilo = Ter.tipo.cuerpo, color = if (r != null) TerColor.texto else TerColor.texto2,
            )
            Texto("Caras en la app: ${modelo.catalogo.caras.size}", estilo = Ter.tipo.cuerpo)
        }
        QueTrajo(modelo)
    }
}

/** Las novedades de la última versión y, si las pedís, las de las anteriores de a cinco. */
@Composable
private fun QueTrajo(modelo: Modelo) {
    val versiones by produceState(emptyList<NovedadesDeVersion>()) { value = modelo.catalogo.novedades(modelo.version.second) }
    var cuantas by rememberSaveable { mutableIntStateOf(1) }
    if (versiones.isEmpty()) return
    Seccion("QUÉ TRAJO CADA VERSIÓN") {
        versiones.take(cuantas).forEach { v ->
            Column(verticalArrangement = Arrangement.spacedBy(TerEspacio.e1)) {
                Texto(v.nombre + if (v.fecha.isEmpty()) "" else " · ${v.fecha}", estilo = Ter.tipo.cuerpo)
                v.lineas.forEach { Texto("– $it", estilo = Ter.tipo.chico, color = TerColor.texto2) }
            }
        }
        if (cuantas < versiones.size) {
            Boton("Ver anteriores", { cuantas += 5 }, variante = Variante.Secundario, tamano = TerControl.medio)
        }
    }
}

// ---------- piezas ----------

@Composable
private fun Pagina(volver: () -> Unit, modifier: Modifier = Modifier, contenido: @Composable ColumnScope.() -> Unit) {
    Column(modifier.fillMaxSize()) {
        Box(Modifier.padding(horizontal = TerEspacio.e1, vertical = TerEspacio.e1)) {
            Boton(null, volver, variante = Variante.Fantasma, tamano = TerControl.medio, icono = Lucide.chevronLeft, descripcion = "Volver")
        }
        Column(
            Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(start = margen, end = margen, bottom = margen),
            verticalArrangement = Arrangement.spacedBy(TerEspacio.e3),
            content = contenido,
        )
    }
}

@Composable
private fun Seccion(titulo: String, contenido: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.padding(top = TerEspacio.e3), verticalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
        Regla(Modifier.fillMaxWidth())
        Kicker(titulo)
        contenido()
    }
}
