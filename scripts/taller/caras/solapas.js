// Solapas: reloj de solapas (split-flap) de terminal de trenes. Cada cifra es la imagen de la solapa entera, con su
// bisagra al medio y la sombra que la mitad de arriba tira sobre la de abajo. Siempre en 24 horas.
T.cara("solapas", () => {
  const C = T.C, imagenes = {};
  const W = 82, H = 136, Y = 137;          // caja de cada solapa
  const X = [42, 130, 238, 326];           // las cuatro, con el hueco entre horas y minutos
  const c = T.lienzo(), g = T.g(c), az = T.azar(14);

  // ---------- cuerpo: aluminio anodizado oscuro, cepillado en horizontal ----------
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#3b3d42"], [0.5, "#27292d"], [1, "#151619"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (let y = 0; y < 450; y += 0.7) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.07})` : `rgba(0,0,0,${az() * 0.16})`; g.lineWidth = 0.7; g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); }
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.10)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.35)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  g.strokeStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.35)"], [0.5, "rgba(255,255,255,.04)"], [1, "rgba(0,0,0,.6)"]]); g.lineWidth = 2; T.disco(g, C, C, 222); g.stroke();
  T.texto(g, "SOLAPAS", C, 80, { fuente: "oswald500", tam: 15, color: "rgba(0,0,0,.7)", espaciado: 7 });
  T.texto(g, "SOLAPAS", C, 79, { fuente: "oswald500", tam: 15, color: "#c9cbd0", espaciado: 7 });
  T.texto(g, "HORA OFICIAL", C, 99, { fuente: "inter500", tam: 6.6, color: "#8e9096", espaciado: 2.6 });

  // ---------- el hueco donde giran las solapas ----------
  const M = { x: 30, y: 121, w: 390, h: 168 };
  // marco pulido
  T.caja(g, M.x - 4, M.y - 4, M.w + 8, M.h + 8, 15); g.fillStyle = T.lineal(g, M.x, M.y, M.x + M.w, M.y + M.h, [[0, "#f4f5f6"], [0.3, "#9da2a8"], [0.55, "#54585e"], [0.8, "#c5c9cd"], [1, "#4b4f55"]]); g.fill();
  T.hundido(g, (m = 0) => T.caja(g, M.x - m, M.y - m, M.w + 2 * m, M.h + 2 * m, 11), { fondo: "#050506", prof: 5 });
  // tambores: el eje y los discos que se ven a los costados de cada solapa
  for (const x of X) {
    const eje = Y + H / 2;
    g.fillStyle = T.lineal(g, 0, eje - 7, 0, eje + 7, [[0, "#1a1b1d"], [0.35, "#8a8e94"], [0.5, "#c9ccd0"], [0.7, "#4a4d52"], [1, "#101112"]]);
    g.fillRect(x - 6, eje - 6, W + 12, 12);
    for (const dx of [-5, W + 1]) { g.fillStyle = T.lineal(g, 0, eje - 26, 0, eje + 26, [[0, "#0b0b0c"], [0.3, "#5d6065"], [0.5, "#8c9095"], [0.75, "#33363a"], [1, "#0b0b0c"]]); T.caja(g, x + dx, eje - 26, 4, 52, 1.5); g.fill(); }
  }
  T.grano(c, 1.6, 6);
  imagenes.fondo = c;

  // ---------- las solapas ----------
  for (const n of "0123456789") {
    const s = T.lienzo(W, H), gs = T.g(s), medio = H / 2;
    // el canto de las solapas que esperan detrás (arriba) y de las que ya cayeron (abajo)
    for (let k = 0; k < 4; k++) { gs.fillStyle = k % 2 ? "#3a3b3f" : "#18191b"; T.caja(gs, 2 + k * 0.4, k * 1.3, W - 4 - k * 0.8, 6, 2); gs.fill(); }
    for (let k = 0; k < 3; k++) { gs.fillStyle = k % 2 ? "#2c2d30" : "#121314"; T.caja(gs, 2 + k * 0.4, H - 6 - k * 1.2, W - 4 - k * 0.8, 6, 2); gs.fill(); }
    const mitad = (arriba) => { gs.beginPath(); if (arriba) gs.roundRect(0, 5, W, medio - 6, [6, 6, 1, 1]); else gs.roundRect(0, medio + 1, W, medio - 5, [1, 1, 6, 6]); };
    // mitad de arriba: recibe la luz
    gs.save(); mitad(true); gs.clip();
    gs.fillStyle = T.lineal(gs, 0, 5, 0, medio, [[0, "#3a3c40"], [0.08, "#2d2f33"], [1, "#232528"]]); gs.fillRect(0, 0, W, H);
    gs.font = `124px "bebas"`; gs.textAlign = "center"; gs.textBaseline = "alphabetic"; gs.fillStyle = "#f3f0e7"; gs.fillText(n, W / 2, medio + 44);
    gs.fillStyle = "rgba(255,255,255,.22)"; gs.fillRect(0, 5, W, 1);
    gs.restore();
    // mitad de abajo: en sombra, más oscura cerca de la bisagra
    gs.save(); mitad(false); gs.clip();
    gs.fillStyle = T.lineal(gs, 0, medio, 0, H, [[0, "#1b1c1f"], [1, "#222427"]]); gs.fillRect(0, 0, W, H);
    gs.font = `124px "bebas"`; gs.textAlign = "center"; gs.textBaseline = "alphabetic"; gs.fillStyle = "#e4e1d8"; gs.fillText(n, W / 2, medio + 44);
    gs.fillStyle = T.lineal(gs, 0, medio, 0, medio + 30, [[0, "rgba(0,0,0,.62)"], [0.35, "rgba(0,0,0,.22)"], [1, "rgba(0,0,0,0)"]]); gs.fillRect(0, medio, W, 30);
    gs.fillStyle = "rgba(255,255,255,.10)"; gs.fillRect(0, medio + 1, W, 0.8);
    gs.restore();
    gs.fillStyle = "#050506"; gs.fillRect(5, medio - 1, W - 10, 2.2);
    // muescas de la bisagra
    for (const x of [0, W - 5]) { gs.clearRect(x, medio - 9, 5, 18); gs.fillStyle = "#77797e"; gs.fillRect(x + (x ? 0 : 1), medio - 2.5, 4, 5); }
    imagenes["n" + n] = s;
  }

  // plaquitas chicas para el día y la fecha (el texto va vivo por encima)
  const placas = [[112, 318, 84, 34], [203, 318, 44, 34], [254, 318, 84, 34]];
  for (const [x, y, w, h] of placas) {
    T.hundido(g, (m = 0) => T.caja(g, x - 3 - m, y - 3 - m, w + 6 + 2 * m, h + 6 + 2 * m, 5), { fondo: "#050506", prof: 2.5 });
    g.save(); T.caja(g, x, y, w, h, 3); g.clip();
    g.fillStyle = T.lineal(g, 0, y, 0, y + h, [[0, "#34363a"], [0.49, "#25272a"], [0.5, "#1a1b1e"], [1, "#222427"]]); g.fillRect(x, y, w, h);
    g.restore();
  }

  // ---------- XML ----------
  const cifras = ["floor([HOUR_0_23] / 10)", "[HOUR_0_23] % 10", "floor([MINUTE] / 10)", "[MINUTE] % 10"], tope = [2, 9, 5, 9];
  const partes = [T.xml.imagen("fondo", "fondo")];
  X.forEach((x, i) => partes.push(...T.xml.cifra("s" + i, "n", x, Y, W, H, cifras[i], tope[i])));
  const chico = (nombre, i, contenido) => { const [x, y, w, h] = placas[i]; return T.xml.texto(nombre, x, y, w, h, contenido, { fuente: "letras", tam: 27, color: "#EFECE3", espaciado: 0.06 }); };
  partes.push(chico("dia", 0, T.xml.plantilla("%s", ["[DAY_OF_WEEK_S]"], true)), chico("fecha", 1, T.xml.plantilla("%d", ["[DAY]"])), chico("mes", 2, T.xml.plantilla("%s", ["[MONTH_S]"], true)));
  // la raya de la bisagra de las plaquitas, por encima del texto
  const r = T.lienzo(), gr = T.g(r);
  for (const [x, y, w, h] of placas) { gr.fillStyle = "rgba(0,0,0,.85)"; gr.fillRect(x, y + h / 2 - 0.7, w, 1.4); gr.fillStyle = T.lineal(gr, 0, y + h / 2, 0, y + h / 2 + 8, [[0, "rgba(0,0,0,.4)"], [1, "rgba(0,0,0,0)"]]); gr.fillRect(x, y + h / 2, w, 8); }
  // reflejo suave del vidrio sobre el hueco
  gr.save(); T.caja(gr, M.x, M.y, M.w, M.h, 11); gr.clip();
  gr.fillStyle = T.lineal(gr, M.x, M.y, M.x + M.w * 0.6, M.y + M.h, [[0, "rgba(255,255,255,.10)"], [0.4, "rgba(255,255,255,.02)"], [0.41, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); gr.fillRect(M.x, M.y, M.w, M.h);
  gr.restore();
  imagenes.rayas = r;
  partes.push(T.xml.imagen("rayas", "rayas"));
  const ambiente = [T.xml.texto("hora_amb", 65, 150, 320, 110, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letras", tam: 112, color: "#8F8D87" })];
  return {
    ficha: { nombre: "Solapas", descripcion: "Reloj de solapas de terminal: cada número cae en su chapa, con la bisagra al medio y la sombra de la mitad de arriba. Siempre en 24 horas.", estilo: "Digital", acento: "#C9CCD0" },
    tipo: "DIGITAL", comentario: "Reloj de solapas (split-flap): cada cifra es la imagen de la solapa entera.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letras: { archivo: "bebas.ttf", texto: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ0123456789:. " } },
  };
});
