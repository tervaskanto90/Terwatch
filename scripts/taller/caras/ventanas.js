// Ventanas: hora saltante mecánica. Un puente de alpaca cepillada atornillado sobre la esfera negra, con dos ventanas
// (horas y minutos) donde saltan los números, segundero chico a las 6 y reserva de marcha arriba (la batería).
T.cara("ventanas", () => {
  const C = T.C, imagenes = {}, R = 206, blanco = "#eeeeea";
  const sx = C, sy = 334, sr = 44;                       // segundero chico
  const rx = C, ry = 140, a0 = -68, a1 = 68;             // reserva de marcha: eje y abanico
  const VH = [68, 186, 110, 78], VM = [272, 186, 110, 78]; // ventanas: x, y, ancho, alto
  const c = T.lienzo(), g = T.g(c);

  // ---------- bisel pulido y esfera negra ----------
  g.save(); T.aro(g, C, C, R, 225); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -45, [[0, "#ffffff"], [0.1, "#cfd4d8"], [0.22, "#6f767d"], [0.34, "#d4d8dc"], [0.5, "#f1f2f3"], [0.62, "#666d74"], [0.78, "#b7bcc1"], [0.9, "#e9ebed"], [1, "#ffffff"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.15, [[0, "#222225"], [0.65, "#141416"], [1, "#09090a"]], C - 60, C - 80); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 5, cx: C, cy: C, r: R });
  // minutería fina en el borde
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = i % 5 ? "rgba(238,238,234,.55)" : blanco; g.fillRect(C - (i % 5 ? 0.45 : 0.8), C - 201, i % 5 ? 0.9 : 1.6, i % 5 ? 5 : 8); });

  // ---------- reserva de marcha ----------
  g.strokeStyle = blanco; g.lineWidth = 1; g.beginPath(); g.arc(rx, ry, 50, T.rad(a0 - 90), T.rad(a1 - 90)); g.stroke();
  g.strokeStyle = "#d8452e"; g.lineWidth = 3.4; g.beginPath(); g.arc(rx, ry, 47.6, T.rad(a0 - 90), T.rad(a0 + 27 - 90)); g.stroke(); // tramo de poca cuerda
  for (let i = 0; i <= 10; i++) T.girado(g, a0 + (i * (a1 - a0)) / 10, () => { g.fillStyle = blanco; g.fillRect(rx - (i % 5 ? 0.5 : 0.8), ry - 50, i % 5 ? 1 : 1.6, i % 5 ? 5 : 9); }, rx, ry);
  [["0", a0], ["50", 0], ["100", a1]].forEach(([n, a]) => { const [x, y] = T.pol(63, a, rx, ry); T.texto(g, n, x, y, { fuente: "jost400", tam: 9, color: blanco }); });
  T.texto(g, "RESERVA", rx, ry + 18, { fuente: "inter500", tam: 5.8, color: "#a9a9a4", espaciado: 2 });
  T.textoArco(g, "ALPACA · 68 RUBÍES", 188, 232, { fuente: "inter500", tam: 6.2, color: "#8d8d88", espaciado: 1.8, abajo: true });
  T.textoArco(g, "HECHO A MANO", 188, 131, { fuente: "inter500", tam: 6.2, color: "#8d8d88", espaciado: 1.8, abajo: true });
  T.grano(c, 3, 61);

  // ---------- puente de alpaca ----------
  const forma = (gx) => { gx.beginPath(); gx.rect(0, 170, 450, 110); gx.moveTo(sx + 63, sy); gx.arc(sx, sy, 63, 0, Math.PI * 2); };
  const puente = T.lienzo(), gp = T.g(puente), az = T.azar(19);
  gp.save(); T.disco(gp, C, C, 197); gp.clip(); forma(gp); gp.clip();
  gp.fillStyle = T.lineal(gp, 0, 150, 0, 400, [[0, "#e6e1d0"], [0.45, "#cfc9b6"], [1, "#b3ad99"]]); gp.fillRect(0, 0, 450, 450);
  for (let y = 150; y < 410; y += 0.55) { gp.strokeStyle = az() < 0.5 ? `rgba(255,255,250,${az() * 0.32})` : `rgba(70,60,35,${az() * 0.2})`; gp.lineWidth = 0.55; gp.beginPath(); gp.moveTo(0, y); gp.lineTo(450, y); gp.stroke(); }
  gp.fillStyle = T.lineal(gp, 20, 150, 430, 400, [[0, "rgba(255,255,250,.3)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(60,50,30,.25)"]]); gp.fillRect(0, 0, 450, 450);
  gp.restore();
  // anglage: el canto pulido. Lo de afuera del puente tira una "sombra" clara hacia adentro por un lado y oscura por el otro.
  const fuera = T.lienzo(), gf = T.g(fuera); gf.fillStyle = "#fff"; gf.fillRect(0, 0, 450, 450); gf.globalCompositeOperation = "destination-out"; gf.drawImage(puente, 0, 0);
  gp.save(); gp.globalCompositeOperation = "source-atop"; gp.shadowBlur = 1.4;
  gp.shadowColor = "rgba(255,255,252,1)"; gp.shadowOffsetX = 2.2; gp.shadowOffsetY = 2.2; gp.drawImage(fuera, 0, 0);
  gp.shadowColor = "rgba(70,60,35,.9)"; gp.shadowOffsetX = -2; gp.shadowOffsetY = -2; gp.drawImage(fuera, 0, 0);
  gp.restore();
  T.conSombra(g, () => g.drawImage(puente, 0, 0), { blur: 9, dx: 3, dy: 6, color: "rgba(0,0,0,.85)" });

  // tornillos de acero azulado
  const tornillo = (x, y, r, giro) => {
    T.disco(g, x, y, r + 1.6); g.fillStyle = "rgba(60,50,30,.55)"; g.fill();
    T.disco(g, x, y, r); g.fillStyle = T.lineal(g, x - r, y - r, x + r, y + r, [[0, "#8fa8ff"], [0.45, "#2f4bc4"], [1, "#0f1858"]]); g.fill();
    T.girado(g, giro, () => { g.fillStyle = "#070b2c"; g.fillRect(x - r, y - 0.9, 2 * r, 1.8); g.fillStyle = "rgba(160,185,255,.6)"; g.fillRect(x - r + 1, y + 0.9, 2 * r - 2, 0.6); }, x, y);
  };
  tornillo(46, 225, 7, 28); tornillo(404, 225, 7, -40);
  { const [x1, y1] = T.pol(53.5, 128, sx, sy), [x2, y2] = T.pol(53.5, 232, sx, sy); tornillo(x1, y1, 4.6, 70); tornillo(x2, y2, 4.6, 15); }
  // rubí en su chatón de oro, y el grabado
  T.disco(g, C, 252, 8.2); g.fillStyle = T.metal(g, C - 8, 244, 16, 16, T.ORO); g.fill();
  T.disco(g, C, 252, 5); g.fillStyle = T.radial(g, C, 252, 5.5, [[0, "#ff8aa0"], [0.4, "#c2143c"], [1, "#5c0518"]], C - 1.6, 250.2); g.fill();
  const grabado = (s, x, y, o) => { T.texto(g, s, x + 0.6, y + 0.7, { ...o, color: "rgba(255,255,250,.8)" }); T.texto(g, s, x, y, { ...o, color: "#2c2718" }); };
  grabado("VENTANAS", C, 203, { fuente: "jost400", tam: 10.5, espaciado: 3 });
  grabado("HORA SALTANTE", C, 219, { fuente: "inter600", tam: 5.4, espaciado: 1.6 });
  grabado("HORAS", VH[0] + VH[2] / 2, 273.5, { fuente: "inter600", tam: 5, espaciado: 2 });
  grabado("MINUTOS", VM[0] + VM[2] / 2, 273.5, { fuente: "inter600", tam: 5, espaciado: 2 });

  // ---------- ventanas ----------
  for (const [x, y, w, h] of [VH, VM]) {
    T.caja(g, x - 2.4, y - 2.4, w + 4.8, h + 4.8, 6.5); g.fillStyle = T.lineal(g, x, y, x + w, y + h, [[0, "#5f5a49"], [0.5, "#c9c4b2"], [1, "#f4f1e6"]]); g.fill(); // bisel hacia adentro
    T.hundido(g, (m = 0) => T.caja(g, x - m, y - m, w + 2 * m, h + 2 * m, 4.5), { fondo: "#f3f1e9", prof: 4.5 });
    g.save(); T.caja(g, x, y, w, h, 4.5); g.clip();
    g.fillStyle = T.lineal(g, 0, y, 0, y + h, [[0, "rgba(0,0,0,.20)"], [0.3, "rgba(0,0,0,0)"], [0.8, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.10)"]]); g.fillRect(x, y, w, h);
    g.restore();
  }

  // ---------- segundero chico ----------
  T.disco(g, sx, sy, sr + 2.4); g.fillStyle = T.lineal(g, sx - sr, sy - sr, sx + sr, sy + sr, [[0, "#5f5a49"], [0.5, "#c9c4b2"], [1, "#f4f1e6"]]); g.fill();
  T.hundido(g, () => T.disco(g, sx, sy, sr), { fondo: "#0d0d0f", prof: 3, cx: sx, cy: sy, r: sr });
  for (let r = 3; r < sr; r += 2) { g.strokeStyle = "rgba(255,255,255,.045)"; g.lineWidth = 0.7; T.disco(g, sx, sy, r); g.stroke(); }
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = blanco; g.fillRect(sx - (i % 5 ? 0.35 : 0.6), sy - sr + 3, i % 5 ? 0.7 : 1.2, i % 15 === 0 ? 8 : i % 5 === 0 ? 6 : 3); }, sx, sy);
  [["60", 0], ["15", 90], ["30", 180], ["45", 270]].forEach(([n, a]) => { const [x, y] = T.pol(sr - 17, a, sx, sy); T.texto(g, n, x, y + 0.5, { fuente: "jost400", tam: 8, color: blanco }); });
  imagenes.esfera = c;

  // ---------- piezas que giran ----------
  const acero = (gx, x0, x1) => T.lineal(gx, x0, 0, x1, 0, [[0, "#ffffff"], [0.5, "#cfd4d8"], [1, "#7f868d"]]);
  const seg = T.chica(96, (gx, m) => {
    gx.fillStyle = acero(gx, m - 2, m + 2); T.poligono(gx, [[m - 0.5, m - 39], [m + 0.5, m - 39], [m + 1.3, m + 12], [m - 1.3, m + 12]]); gx.fill();
    T.disco(gx, m, m, 3.6); gx.fill(); T.disco(gx, m, m, 1.2); gx.fillStyle = "#222"; gx.fill();
  }, { sombraAlfa: 0.6 });
  const res = T.chica(110, (gx, m) => {
    gx.fillStyle = acero(gx, m - 3, m + 3); T.poligono(gx, [[m, m - 47], [m + 2.6, m - 8], [m + 2, m + 9], [m - 2, m + 9], [m - 2.6, m - 8]]); gx.fill();
    T.eje(gx, 5, { cx: m, cy: m });
  }, { sombraAlfa: 0.6 });
  Object.assign(imagenes, { seg: seg.img, seg_s: seg.sombra, res: res.img, res_s: res.sombra });

  // ---------- XML ----------
  const apagar = T.xml.ambiente("alpha", 0);
  const numero = (nombre, [x, y, w, h], fmt, fuente, color) => T.xml.texto(nombre, x, y, w, h, T.xml.plantilla(fmt, [fuente]), { fuente: "numeros", tam: 64, color });
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"),
    numero("horas", VH, "%d", "[HOUR_0_23]", "#17171A"), numero("minutos", VM, "%02d", "[MINUTE]", "#17171A"),
    ...T.xml.giro("res", "res", rx, ry, 110, `${a0} + [BATTERY_PERCENT] * ${(a1 - a0) / 100}`, { sombra: "res_s" })])
    + T.xml.vueltaPorMinuto("seg_s", sx, sy, 96, { dx: 1, dy: 2, extra: apagar }) + T.xml.vueltaPorMinuto("seg", sx, sy, 96, { extra: apagar })
    + T.xml.soloAmbiente([numero("horas_amb", VH, "%d", "[HOUR_0_23]", "#A5A39B"), numero("minutos_amb", VM, "%02d", "[MINUTE]", "#A5A39B")]);
  imagenes.cristal = T.cristal(R, 0.05);
  return {
    ficha: { nombre: "Ventanas", descripcion: "Hora saltante mecánica: un puente de alpaca cepillada con dos ventanas donde saltan las horas y los minutos, segundero chico y reserva de marcha con la batería. Siempre en 24 horas.", estilo: "Digital", acento: "#CFC9B6" },
    tipo: "DIGITAL", comentario: "Hora saltante: números vivos en dos ventanas de un puente de alpaca; segundero chico y reserva (batería).",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
    fuentes: { numeros: { archivo: "oswald500.ttf", texto: "0123456789" } },
  };
});
