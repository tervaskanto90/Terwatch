// Fileteado: chapa de colectivo pintada a mano. Volutas de acanto en espejo, flores, cintas y un sol, con sus luces
// blancas y sus sombras. La hora va en el medio, con letra de cartel, y abajo un dicho distinto por día.
T.cara("fileteado", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const f = T.lienzo(), g = T.g(f);
  g.fillStyle = T.radial(g, C, C, 230, [[0, "#1d3f8f"], [0.55, "#122a68"], [1, "#070f2c"]], C - 50, C - 70); g.fillRect(0, 0, 450, 450);
  // lienzo de medio dibujo: se pinta la mitad derecha y se espeja
  const med = T.lienzo(), m = T.g(med); m.lineCap = "round"; m.lineJoin = "round";
  const PAL = { oro: ["#7a4308", "#e8a020", "#ffd95e", "#fff6cf"], rojo: ["#5c0a10", "#c8202a", "#f4604e", "#ffd9c8"], verde: ["#0c3b26", "#1f8a52", "#6fd07c", "#e4ffd8"], celeste: ["#0b3a5c", "#3b9fd0", "#9adcf5", "#ffffff"], rosa: ["#6b1440", "#d84a86", "#ff9cc0", "#fff0f6"] };
  // Pincelada: sigue una curva que se va cerrando; ancho que nace fino, engorda y termina en punta o en rulo.
  const trazo = (x, y, ang, largo, k0, k1, ancho, col, { bulbo = true, pico = 0.35 } = {}) => {
    const [osc, med_, cla, luz] = PAL[col], n = Math.ceil(largo / 2), pts = []; let a = T.rad(ang);
    for (let i = 0; i <= n; i++) { const u = i / n; const w = ancho * (u < pico ? Math.sin((u / pico) * Math.PI / 2) : 1 - ((u - pico) / (1 - pico)) * 0.72); pts.push([x, y, a, Math.max(0.6, w)]); const k = k0 + (k1 - k0) * u * u; a += (k * 2 * Math.PI) / 180; x += Math.cos(a) * 2; y += Math.sin(a) * 2; }
    const lado = (s, e, d = 0) => pts.map(([px, py, pa, w]) => [px - Math.sin(pa) * (s * w * e + d), py + Math.cos(pa) * (s * w * e + d)]);
    const cuerpo = (extra) => { m.beginPath(); lado(1, 0.5, extra).forEach((p, i) => m[i ? "lineTo" : "moveTo"](...p)); lado(-1, 0.5, -extra).reverse().forEach((p) => m.lineTo(...p)); m.closePath(); };
    const fin = pts[n], rb = ancho * 0.42;
    m.save(); m.translate(2, 3); cuerpo(1.4); m.fillStyle = "rgba(0,0,10,.5)"; m.fill(); if (bulbo) { T.disco(m, fin[0], fin[1], rb + 1.4); m.fill(); } m.restore();
    cuerpo(1.2); m.fillStyle = osc; m.fill(); if (bulbo) { T.disco(m, fin[0], fin[1], rb + 1.2); m.fill(); }
    cuerpo(0); m.fillStyle = med_; m.fill();
    m.beginPath(); lado(-1, 0.42).forEach((p, i) => m[i ? "lineTo" : "moveTo"](...p)); lado(1, 0.02).reverse().forEach((p) => m.lineTo(...p)); m.closePath(); m.fillStyle = cla; m.fill();
    if (bulbo) { T.disco(m, fin[0], fin[1], rb); m.fillStyle = T.radial(m, fin[0], fin[1], rb, [[0, luz], [0.4, cla], [1, med_]], fin[0] - rb * 0.3, fin[1] - rb * 0.3); m.fill(); }
    m.strokeStyle = luz; m.lineWidth = Math.max(0.8, ancho * 0.1); m.beginPath(); lado(-1, 0.27).slice(Math.floor(n * 0.12), Math.floor(n * 0.8)).forEach((p, i) => m[i ? "lineTo" : "moveTo"](...p)); m.stroke();
  };
  const hoja = (x, y, ang, l, col, k = 1.4) => trazo(x, y, ang, l, k, k * 1.8, l * 0.34, col, { bulbo: false, pico: 0.4 });
  const flor = (k, x, y, r, col) => {
    const [osc, med_, cla, luz] = PAL[col];
    k.save(); k.translate(2, 3); k.fillStyle = "rgba(0,0,10,.5)"; T.disco(k, x, y, r * 1.02); k.fill(); k.restore();
    for (const [n, d, rr, giro] of [[6, 0.56, 0.5, 0], [5, 0.3, 0.42, 25]]) for (let i = 0; i < n; i++) { const [px, py] = T.pol(r * d, i * (360 / n) + giro, x, y); T.disco(k, px, py, r * rr + 1); k.fillStyle = osc; k.fill(); T.disco(k, px, py, r * rr); k.fillStyle = T.radial(k, px, py, r * rr * 1.2, [[0, luz], [0.35, cla], [1, med_]], px - r * 0.16, py - r * 0.2); k.fill(); }
    T.disco(k, x, y, r * 0.26); k.fillStyle = T.radial(k, x, y, r * 0.26, [[0, "#fff6cf"], [0.5, "#ffc83a"], [1, "#9a5a08"]], x - 2, y - 2); k.fill();
  };
  // ---- mitad derecha: ramo de arriba, costado y ramo de abajo ----
  // arriba
  hoja(262, 92, -62, 34, "verde", 1.2); hoja(276, 98, -30, 40, "verde", 1.6); hoja(300, 118, -52, 32, "verde", -1.4);
  trazo(238, 104, -6, 150, 0.2, 7.2, 17, "oro"); trazo(252, 112, 18, 118, -0.4, -8.5, 13, "celeste"); trazo(286, 98, -40, 76, 1.2, 10, 11, "rojo");
  trazo(330, 122, 18, 92, 1.4, 8.6, 12, "oro"); hoja(338, 118, -24, 30, "verde", 2);
  // costado
  trazo(384, 158, 62, 118, 0.6, 7, 15, "rojo"); trazo(396, 214, 96, 84, -0.8, -9, 12, "oro"); hoja(388, 176, 22, 28, "verde", 1.8); hoja(398, 246, 40, 26, "verde", 1.6);
  trazo(394, 262, 104, 92, 1, 8.4, 13, "celeste");
  // abajo
  trazo(240, 352, 8, 150, -0.2, -7.2, 17, "oro"); trazo(254, 342, -14, 112, 0.4, 8.6, 12, "rojo"); trazo(290, 364, 42, 74, -1.2, -10, 11, "celeste");
  trazo(334, 338, -20, 88, -1.4, -8.8, 12, "oro"); hoja(262, 362, 60, 32, "verde", -1.2); hoja(280, 356, 30, 38, "verde", -1.6); hoja(342, 344, 22, 30, "verde", -2);
  for (const [x, y, r] of [[352, 92, 3], [366, 108, 2.4], [377, 126, 2], [356, 366, 3], [369, 350, 2.4], [380, 332, 2], [262, 66, 2.4], [272, 58, 2], [420, 200, 2.2], [421, 212, 1.8], [420, 236, 2.2]]) { T.disco(m, x + 1, y + 1.4, r); m.fillStyle = "rgba(0,0,10,.5)"; m.fill(); T.disco(m, x, y, r); m.fillStyle = "#ffd95e"; m.fill(); T.disco(m, x - r * 0.3, y - r * 0.3, r * 0.4); m.fillStyle = "#fff"; m.fill(); }
  g.drawImage(med, 0, 0); g.save(); g.translate(450, 0); g.scale(-1, 1); g.drawImage(med, 0, 0); g.restore();
  // sol arriba, entre dos flores
  const S = { x: C, y: 76 };
  for (let i = 0; i < 32; i++) T.girado(g, i * 11.25, () => { const l = i % 2 ? 31 : 38; g.beginPath(); g.moveTo(S.x - 3.6, S.y - 18); if (i % 2) g.lineTo(S.x, S.y - l); else g.bezierCurveTo(S.x - 6, S.y - 26, S.x + 4, S.y - 30, S.x, S.y - l); g.lineTo(S.x + 3.6, S.y - 18); g.closePath(); g.strokeStyle = "#6b3a06"; g.lineWidth = 2; g.stroke(); g.fillStyle = i % 2 ? "#e8a020" : "#ffd95e"; g.fill(); }, S.x, S.y);
  T.disco(g, S.x, S.y, 20); g.fillStyle = "#6b3a06"; g.fill(); T.disco(g, S.x, S.y, 18.6); g.fillStyle = T.radial(g, S.x, S.y, 20, [[0, "#fff6cf"], [0.6, "#ffd04a"], [1, "#d98a14"]], S.x - 6, S.y - 7); g.fill();
  g.strokeStyle = "#7a4308"; g.fillStyle = "#7a4308"; g.lineWidth = 1.4; g.lineCap = "round"; for (const s of [-1, 1]) { T.disco(g, S.x + s * 6.4, S.y - 3, 1.7); g.fill(); g.beginPath(); g.moveTo(S.x + s * 3.4, S.y - 7.5); g.quadraticCurveTo(S.x + s * 6.5, S.y - 10, S.x + s * 10, S.y - 6.8); g.stroke(); } g.beginPath(); g.moveTo(S.x, S.y - 5); g.lineTo(S.x - 1.4, S.y + 2.4); g.lineTo(S.x + 1.4, S.y + 2.6); g.moveTo(S.x - 6, S.y + 7); g.quadraticCurveTo(S.x, S.y + 11.6, S.x + 6, S.y + 7); g.stroke();
  flor(g, 178, 100, 19, "rosa"); flor(g, 272, 100, 19, "rosa"); flor(g, 196, 352, 17, "rojo"); flor(g, 254, 352, 17, "rojo"); flor(g, C, 362, 23, "rosa");
  // cartel del medio: panel con filete doble y puntas en rulo
  const panel = (k, d) => { const x0 = 66 - d, x1 = 384 + d, y0 = 152 - d, y1 = 262 + d, q = 16; k.beginPath(); k.moveTo(x0 + q, y0); k.lineTo(x1 - q, y0); k.quadraticCurveTo(x1 - q, y0 + q, x1, y0 + q); k.lineTo(x1, y1 - q); k.quadraticCurveTo(x1 - q, y1 - q, x1 - q, y1); k.lineTo(x0 + q, y1); k.quadraticCurveTo(x0 + q, y1 - q, x0, y1 - q); k.lineTo(x0, y0 + q); k.quadraticCurveTo(x0 + q, y0 + q, x0 + q, y0); k.closePath(); };
  T.conSombra(g, () => { panel(g, 4); g.fillStyle = "#000"; g.fill(); }, { blur: 9, dx: 3, dy: 5, color: "rgba(0,0,0,.7)" });
  panel(g, 4); g.fillStyle = T.lineal(g, 60, 150, 390, 270, [[0, "#fff2b8"], [0.3, "#e8a020"], [0.6, "#ffd95e"], [1, "#8a4d0a"]]); g.fill();
  panel(g, 0); g.fillStyle = T.lineal(g, 0, 150, 0, 264, [[0, "#a3141c"], [0.5, "#c9232c"], [1, "#7a0b14"]]); g.fill(); panel(g, -5); g.strokeStyle = "rgba(255,226,140,.8)"; g.lineWidth = 1.3; g.stroke();
  // cinta celeste y blanca para el dicho
  const cinta = (k) => { k.beginPath(); k.moveTo(84, 284); k.quadraticCurveTo(C, 268, 366, 284); k.lineTo(366, 316); k.quadraticCurveTo(C, 300, 84, 316); k.closePath(); };
  for (const s of [-1, 1]) { const x = (v) => C + s * v; g.beginPath(); g.moveTo(x(130), 292); g.lineTo(x(172), 300); g.lineTo(x(160), 314); g.lineTo(x(170), 330); g.lineTo(x(130), 322); g.closePath(); g.fillStyle = "#0b3a5c"; g.fill(); g.save(); g.clip(); g.fillStyle = "#4ba7d6"; g.fillRect(0, 290, 450, 12); g.fillStyle = "#dff2fb"; g.fillRect(0, 303, 450, 9); g.fillStyle = "#3b8fc0"; g.fillRect(0, 313, 450, 20); g.fillStyle = "rgba(0,10,40,.3)"; g.fillRect(0, 280, 450, 60); g.restore(); }
  T.conSombra(g, () => { cinta(g); g.fillStyle = "#000"; g.fill(); }, { blur: 6, dx: 2, dy: 4, color: "rgba(0,0,0,.6)" });
  cinta(g); g.fillStyle = T.lineal(g, 84, 0, 366, 0, [[0, "#d9eef8"], [0.5, "#ffffff"], [1, "#cfe6f2"]]); g.fill(); g.save(); cinta(g); g.clip(); g.strokeStyle = "#57b2de"; g.lineWidth = 5; for (const y of [285.5, 314.5]) { g.beginPath(); g.moveTo(84, y); g.quadraticCurveTo(C, y - 16, 366, y); g.stroke(); } g.restore(); cinta(g); g.strokeStyle = "#0b3a5c"; g.lineWidth = 1.3; g.stroke();
  // filete del borde
  for (const [r, w, c] of [[219, 5, "#e8a020"], [219, 1.6, "#fff2b8"], [211, 1.3, "#ffd95e"]]) { g.strokeStyle = c; g.lineWidth = w; T.disco(g, C, C, r); g.stroke(); }
  imagenes.chapa = f;
  // dichos: uno por día, en arco sobre la cinta
  const DICHOS = ["Domingo sin apuro", "Lunes, pero con mate", "Despacio y con calma", "Mitad de camino", "Falta un cachito", "Hoy se festeja", "Sábado, qué lindo"];
  DICHOS.forEach((d, i) => { const c = T.lienzo(290, 50), k = T.g(c); T.textoArco(k, d, 1242, 0, { fuente: "playfairitalica", tam: 20, color: "#7a0b14", espaciado: 0.4, cx: 145, cy: 1262.5 }); imagenes["dicho" + i] = c; });
  // brillo de esmalte que cruza la chapa
  const b = T.lienzo(110, 225), gb = T.g(b); gb.fillStyle = T.lineal(gb, 0, 0, 110, 0, [[0, "rgba(255,255,255,0)"], [0.45, "rgba(255,255,255,.2)"], [0.55, "rgba(255,255,255,.2)"], [1, "rgba(255,255,255,0)"]]); T.poligono(gb, [[50, 0], [110, 0], [60, 225], [0, 225]]); gb.fill(); imagenes.brillo = b;

  // ambiente: el cartel y unas volutas en hilo
  const a = T.lienzo(), ga = T.g(a); ga.lineWidth = 1.4; ga.lineCap = "round"; panel(ga, 0); ga.strokeStyle = "#a87a2c"; ga.stroke();
  const voluta = (x, y, ang, largo, k0, k1, col) => { for (const s of [1, -1]) { let px = x, py = y, q = T.rad(ang); ga.strokeStyle = col; ga.beginPath(); const n = largo / 2; for (let i = 0; i <= n; i++) { ga.lineTo(s > 0 ? px : 450 - px, py); const u = i / n; q += ((k0 + (k1 - k0) * u * u) * 2 * Math.PI) / 180; px += Math.cos(q) * 2; py += Math.sin(q) * 2; } ga.stroke(); } };
  voluta(238, 118, -10, 150, 0.2, 7.2, "#8f6a2a"); voluta(252, 124, 18, 100, -0.4, -9, "#4a86a8"); voluta(238, 312, 10, 150, -0.2, -7.2, "#8f6a2a"); voluta(252, 304, -16, 100, 0.4, 9, "#9a3a40");
  imagenes.amb = a;

  const hora = (color, extra) => X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const txt = (n, dx, dy, color) => X.texto(n, 66 + dx, 152 + dy, 318, 110, hora(), { fuente: "letra", tam: 104, color });
  const partes = [
    X.imagen("chapa", "chapa"),
    txt("hora_s3", 5, 7, "#3A0408"), txt("hora_s2", 3, 5, "#5C0A10"), txt("hora_s1", 2, 3, "#8A4D0A"),
    X.texto("hora", 66, 152, 318, 110, `<Outline color="#FFF2B8" width="1.5">${hora()}</Outline>`, { fuente: "letra", tam: 104, color: "#FFD04A" }),
    ...DICHOS.map((_, i) => X.imagen("dicho" + i, "dicho" + i, { x: 80, y: 272, w: 290, h: 50, alpha: 0, extra: X.transform("alpha", `[DAY_OF_WEEK] == ${i + 1} ? 255 : 0`) })),
    X.texto("fecha", 165, 395, 120, 24, X.plantilla("%d/%d", ["[DAY]", "[MONTH]"]), { fuente: "letra", tam: 20, color: "#FFE59A" }),
    X.imagen("brillo", "brillo", { x: -260, y: 0, w: 220, h: 450, extra: X.transform("x", `-260 + clamp((${T.anim.ciclo(10)}) * 4, 0, 1) * 760`) }),
  ];
  return {
    ficha: { nombre: "Fileteado", descripcion: "Una chapa de colectivo pintada a mano por un filetero: volutas, flores, sol y cinta celeste y blanca, con la hora en letra de cartel. Cada día de la semana trae su dicho y un brillo de esmalte la recorre cada tanto.", estilo: "Digital", acento: "#E8A020" },
    tipo: "DIGITAL", comentario: "Fileteado porteño: volutas con pinceladas calculadas, dicho por día de la semana.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("hora_amb", 66, 152, 318, 110, hora(), { fuente: "letra", tam: 104, color: "#D9B45A" })]),
    fuentes: { letra: { archivo: "playfair600.ttf", texto: "0123456789:/" } },
  };
});
