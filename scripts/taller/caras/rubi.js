// Rubí: el primer digital de LED de los 70. Caja de oro cepillado en horizontal, brazalete integrado y una pantalla de
// rubí oscuro donde se encienden las cifras rojas inclinadas. Siempre en 24 horas.
T.cara("rubi", () => {
  const C = T.C, imagenes = {};
  const P = { x: 62, y: 168, w: 326, h: 114, r: 30 };   // la pantalla
  const c = T.lienzo(), g = T.g(c), az = T.azar(41);
  const cepillar = (x0, y0, x1, y1, fuerza = 1) => { for (let y = y0; y < y1; y += 0.6) { g.strokeStyle = az() < 0.5 ? `rgba(255,246,205,${az() * 0.26 * fuerza})` : `rgba(60,36,0,${az() * 0.22 * fuerza})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); } };

  // ---------- caja de oro ----------
  g.save(); T.disco(g, C, C, 225); g.clip();
  g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#f0d58a"], [0.2, "#d9b55c"], [0.5, "#c59d43"], [0.8, "#b08733"], [1, "#8a6620"]]); g.fillRect(0, 0, 450, 450);
  cepillar(0, 0, 450, 450);
  // la caja se abomba: más luz arriba a la izquierda, sombra abajo a la derecha
  g.fillStyle = T.lineal(g, 40, 40, 410, 410, [[0, "rgba(255,250,220,.30)"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(50,28,0,.38)"]]); g.fillRect(0, 0, 450, 450);

  // ---------- brazalete integrado (arriba y abajo) ----------
  const eslabones = (y0, y1) => {
    // eslabón central pulido, entre dos cepillados
    g.save(); g.beginPath(); g.rect(158, y0, 134, y1 - y0); g.clip();
    g.fillStyle = T.lineal(g, 158, 0, 292, 0, [[0, "#8a6620"], [0.12, "#fff3c4"], [0.35, "#e2c069"], [0.6, "#a47c2c"], [0.85, "#f1d78a"], [1, "#7a5a1a"]]); g.fillRect(158, y0, 134, y1 - y0);
    g.restore();
    for (const x of [158, 292]) { g.fillStyle = "rgba(40,22,0,.75)"; g.fillRect(x - 1, y0, 2, y1 - y0); g.fillStyle = "rgba(255,246,205,.55)"; g.fillRect(x + 1, y0, 0.8, y1 - y0); }
  };
  const ranura = (y) => { g.fillStyle = "rgba(30,16,0,.85)"; g.fillRect(0, y - 1.2, 450, 2.4); g.fillStyle = "rgba(255,246,205,.6)"; g.fillRect(0, y + 1.2, 450, 0.9); g.fillStyle = T.lineal(g, 0, y - 9, 0, y - 1, [[0, "rgba(40,22,0,0)"], [1, "rgba(40,22,0,.3)"]]); g.fillRect(0, y - 9, 450, 8); };
  eslabones(0, 84); eslabones(366, 450);
  [48, 84, 366, 402].forEach(ranura);
  g.restore();
  // canto pulido de la caja
  T.chaflan(g, 217, 225, { paradas: T.ORO });
  g.strokeStyle = "rgba(50,28,0,.5)"; g.lineWidth = 1; T.disco(g, C, C, 216.5); g.stroke();

  // letras grabadas
  const grabado = (s, x, y, o) => { T.texto(g, s, x + 0.7, y + 0.8, { ...o, color: "rgba(255,246,205,.7)" }); T.texto(g, s, x, y, { ...o, color: "#3a2606" }); };
  grabado("RUBÍ", C, 122, { fuente: "orbitron600", tam: 19, espaciado: 9 });
  grabado("RELOJ ELECTRÓNICO", C, 143, { fuente: "inter600", tam: 6.6, espaciado: 2.6 });
  grabado("CUARZO · ESTADO SÓLIDO", C, 318, { fuente: "inter600", tam: 6.6, espaciado: 2.6 });
  // botón de consulta, embutido
  T.hundido(g, () => T.disco(g, C, 340, 9), { fondo: "#7a5a1a", prof: 2, cx: C, cy: 340, r: 9 });
  T.disco(g, C, 340, 6.5); g.fillStyle = T.metal(g, C - 7, 333, 14, 14, T.ORO); g.fill();

  // ---------- pantalla de rubí ----------
  const forma = (m = 0) => T.caja(g, P.x - m, P.y - m, P.w + 2 * m, P.h + 2 * m, P.r + m);
  forma(6); g.fillStyle = T.lineal(g, P.x, P.y, P.x + P.w, P.y + P.h, [[0, "#fff3c4"], [0.3, "#d9b55c"], [0.55, "#8a6620"], [0.8, "#f1d78a"], [1, "#6d4f16"]]); g.fill();
  forma(2.5); g.fillStyle = "#120708"; g.fill();
  T.hundido(g, forma, { fondo: "#2a0407", prof: 4 });
  g.save(); forma(0); g.clip();
  g.fillStyle = T.lineal(g, 0, P.y, 0, P.y + P.h, [[0, "#4d070d"], [0.5, "#2a0407"], [1, "#160203"]]); g.fillRect(P.x, P.y, P.w, P.h);
  g.fillStyle = T.radial(g, C, P.y + P.h / 2, 180, [[0, "rgba(255,40,20,.22)"], [0.6, "rgba(255,40,20,.06)"], [1, "rgba(255,40,20,0)"]]); g.fillRect(P.x, P.y, P.w, P.h);
  g.fillStyle = T.lineal(g, 0, P.y, 0, P.y + 16, [[0, "rgba(0,0,0,.55)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(P.x, P.y, P.w, 16);
  g.restore();
  T.grano(c, 1.8, 17);
  imagenes.fondo = c;

  // reflejo del rubí tallado, por encima de las cifras
  const v = T.lienzo(), gv = T.g(v);
  gv.save(); T.caja(gv, P.x, P.y, P.w, P.h, P.r); gv.clip();
  gv.fillStyle = T.lineal(gv, P.x, P.y, P.x + P.w * 0.55, P.y + P.h, [[0, "rgba(255,200,200,.22)"], [0.34, "rgba(255,200,200,.05)"], [0.35, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); gv.fillRect(P.x, P.y, P.w, P.h);
  gv.fillStyle = T.lineal(gv, 0, P.y, 0, P.y + P.h, [[0, "rgba(255,255,255,.10)"], [0.12, "rgba(255,255,255,0)"], [0.9, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.35)"]]); gv.fillRect(P.x, P.y, P.w, P.h);
  gv.restore();
  imagenes.cristal = v;

  // ---------- cifras ----------
  const rojo = "#FF4032", partes = [T.xml.imagen("fondo", "fondo")];
  const brillo = (s) => `<OutGlow color="#D0FF1808" radius="8">${s}</OutGlow>`;
  const led = (nombre, x, y, w, h, contenido, lleno) => {
    partes.push(T.xml.texto(nombre + "_f", x, y, w, h, lleno, { fuente: "segmentos", tam: h, color: "#FF2010", alinear: "START", alpha: 17 }));
    partes.push(T.xml.texto(nombre, x, y, w, h, brillo(contenido), { fuente: "segmentos", tam: h, color: rojo, alinear: "START" }));
  };
  led("hora", 86, 192, 236, 66, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), "88:88");
  led("segundos", 322, 230, 52, 28, T.xml.plantilla("%02d", ["[SECOND]"]), "88");
  partes.push(T.xml.imagen("cristal", "cristal"));
  const ambiente = [T.xml.texto("hora_amb", C - 118, 192, 236, 66, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "segmentos", tam: 66, color: "#A82A1E", alinear: "START" })];
  return {
    ficha: { nombre: "Rubí", descripcion: "El primer digital de LED de los 70: caja de oro cepillado, brazalete integrado y cifras rojas inclinadas que brillan detrás de un rubí. Siempre en 24 horas.", estilo: "Digital", acento: "#FF4032" },
    tipo: "DIGITAL", comentario: "Digital de LED rojo de los 70 con caja de oro (segmentos DSEG itálica, licencia OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { segmentos: { archivo: "dseg7italica.ttf", texto: "0123456789:" } },
  };
});
