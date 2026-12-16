// Las cuatro pantallas del teléfono: Mis caras, Ficha, Aplicando y Ajustes. Todo cuadrado salvo los previews.
package org.duckdns.terwatch.phone

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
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
import org.duckdns.terwatch.marca.TerEspacio
import org.duckdns.terwatch.marca.TerTelefono
import org.duckdns.terwatch.marca.Texto
import org.duckdns.terwatch.marca.Variante
import org.duckdns.terwatch.protocolo.Activacion
import org.duckdns.terwatch.protocolo.CaraEnReloj

private val margen = TerTelefono.margen

/** La cara de Terwatch que tiene el reloj, si hay. */
private fun enReloj(c: Conexion): CaraEnReloj? = (c as? Conexion.Conectado)?.estado?.caras?.firstOrNull()

// ---------- Mis caras ----------

@Composable
fun MisCaras(
    catalogo: Catalogo,
    conexion: Conexion,
    novedad: Sincronizacion.Novedad?,
    instalar: () -> Unit,
    abrir: (Cara) -> Unit,
    ajustes: () -> Unit,
) {
    val actual = enReloj(conexion)
    LazyVerticalGrid(
        columns = GridCells.Fixed(2),
        modifier = Modifier.fillMaxSize(),
        contentPadding = androidx.compose.foundation.layout.PaddingValues(margen),
        horizontalArrangement = Arrangement.spacedBy(TerEspacio.e4),
        verticalArrangement = Arrangement.spacedBy(TerEspacio.e5),
    ) {
        item(span = { GridItemSpan(2) }) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Simbolo(tamano = 32.dp)
                Spacer(Modifier.width(TerEspacio.e2))
                NombreTerwatch(Modifier.weight(1f))
                Boton(null, ajustes, variante = Variante.Fantasma, tamano = TerControl.medio, icono = Lucide.settings, descripcion = "Ajustes")
            }
        }
        if (novedad != null) {
            item(span = { GridItemSpan(2) }) {
                Column(
                    Modifier.fillMaxWidth().background(TerColor.superficie).padding(TerEspacio.e4),
                    verticalArrangement = Arrangement.spacedBy(TerEspacio.e3),
                ) {
                    Kicker("VERSIÓN NUEVA")
                    Texto("Terwatch ${novedad.versionName} está lista. Se instala sola cuando no la estés usando.", estilo = Ter.tipo.chico)
                    Boton("Instalar ahora", instalar, tamano = TerControl.medio, icono = Lucide.download)
                }
            }
        }
        item(span = { GridItemSpan(2) }) {
            Column(verticalArrangement = Arrangement.spacedBy(TerEspacio.e3)) {
                Kicker("EN EL RELOJ")
                EnElReloj(catalogo, conexion, actual, abrir)
            }
        }
        item(span = { GridItemSpan(2) }) { Kicker("MIS CARAS", Modifier.padding(top = TerEspacio.e2)) }
        items(catalogo.caras, key = { it.id }) { cara ->
            val esLaDelReloj = actual?.paquete == cara.paquete
            Column(
                Modifier.clickable(remember { MutableInteractionSource() }, null, role = Role.Button) { abrir(cara) },
                verticalArrangement = Arrangement.spacedBy(TerEspacio.e2),
            ) {
                PreviewRedondo(
                    catalogo.preview(cara.id), cara.nombre, Modifier.fillMaxWidth().aspectRatio(1f),
                    aro = if (esLaDelReloj) cara.acento else TerColor.borde,
                )
                Texto(cara.nombre, estilo = Ter.tipo.t4, maxLineas = 1)
                Texto(if (esLaDelReloj) "${cara.estilo} · En el reloj" else cara.estilo, estilo = Ter.tipo.meta, color = TerColor.texto2, maxLineas = 1)
            }
        }
    }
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
                    if (cara != null) Modifier.clickable(remember { MutableInteractionSource() }, null) { abrir(cara) } else Modifier,
                ),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(TerEspacio.e3),
            ) {
                PreviewRedondo(
                    cara?.let { catalogo.preview(it.id) }, actual.nombre, Modifier.size(224.dp),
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

@Composable
fun Ficha(cara: Cara, catalogo: Catalogo, conexion: Conexion, aplicar: () -> Unit, volver: () -> Unit) {
    var ambiente by rememberSaveable(cara.id) { mutableStateOf(false) }
    val estaEnElReloj = enReloj(conexion)?.paquete == cara.paquete
    ConAcento(cara.acento) {
        Pagina(volver) {
            PreviewRedondo(
                catalogo.preview(cara.id, ambiente), cara.nombre,
                Modifier.fillMaxWidth(0.72f).widthIn(max = 288.dp).aspectRatio(1f).align(Alignment.CenterHorizontally),
                aro = if (estaEnElReloj) cara.acento else TerColor.borde,
            )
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
            Spacer(Modifier.height(TerEspacio.e3))
            Boton("Aplicar al reloj", aplicar, Modifier.fillMaxWidth(), lleno = true, icono = Lucide.watch)
            if (cara.ambiente) {
                Boton(
                    if (ambiente) "Ver modo normal" else "Ver modo ambiente", { ambiente = !ambiente }, Modifier.fillMaxWidth(),
                    lleno = true, variante = Variante.Secundario, icono = if (ambiente) Lucide.sun else Lucide.moon,
                )
            }
        }
    }
}

// ---------- Aplicando ----------

@Composable
fun Aplicando(a: Aplicacion, catalogo: Catalogo, reintentar: () -> Unit, cerrar: () -> Unit) {
    val cara = a.cara
    ConAcento(cara.acento) {
        Column(
            Modifier.fillMaxSize().padding(margen),
            verticalArrangement = Arrangement.spacedBy(TerEspacio.e4, Alignment.CenterVertically),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            PreviewRedondo(catalogo.preview(cara.id), cara.nombre, Modifier.size(224.dp), aro = cara.acento)
            Texto(cara.nombre, estilo = Ter.tipo.t2, alineacion = TextAlign.Center)
            val progreso = when (a.paso) {
                Paso.Mandando, Paso.Instalando -> null
                is Paso.Listo -> 1f
                is Paso.Fallo -> 0f
            }
            LineaProgreso(progreso, Modifier.fillMaxWidth(0.6f), color = cara.acento)
            val (texto, color) = when (val p = a.paso) {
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
                Texto(texto, estilo = Ter.tipo.cuerpo, color = color, alineacion = TextAlign.Center)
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
        }
    }
}

// ---------- piezas ----------

@Composable
private fun Pagina(volver: () -> Unit, contenido: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.fillMaxSize()) {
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
