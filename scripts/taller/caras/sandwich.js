// Sándwich: buzo militar italiano de los años 40. Caja cojín pulida, esfera negra mate de dos capas: la de arriba
// tiene los números y bastones calados y deja ver, hundida, la capa luminosa de abajo. Segundero chico a las 9.
T.cara("sandwich", () => {
  const C = T.C, imagenes = {}, R = 168, lume = ["#efe3b4", "#d9c98f"];
  const sx = C - 86, sy = C, sr = 33; // subesfera del segundero
  const c = T.lienzo(), g = T.g(c);
  // Cojín: superelipse |x|^n + |y|^n = a^n
  const cojin = (a, n = 3.1) => { g.beginPath(); for (let i = 0; i <= 360; i += 2) { const t = T.rad(i), cs = Math.cos(t), sn = Math.sin(t); const x = C + a * Math.sign(cs) * Math.abs(cs) ** (2 / n), y = C + a * Math.sign(sn) * Math.abs(sn) ** (2 / n); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };

  // ---------- caja cojín pulida ----------
  T.disco(g, C, C, 225); g.fillStyle = "#040404"; g.fill();
  g.save(); cojin(214); g.clip();
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#ffffff"], [0.18, "#d2d6da"], [0.36, "#868d94"], [0.5, "#c3c8cc"], [0.62, "#f1f2f3"], [0.8, "#737a81"], [1, "#3b4046"]]); g.fillRect(0, 0, 450, 450);
  // reflejos largos del pulido espejo
  g.fillStyle = T.conico(g, C, C, -45, [[0, "rgba(255,255,255,.45)"], [0.07, "rgba(255,255,255,0)"], [0.22, "rgba(0,0,0,.28)"], [0.3, "rgba(0,0,0,0)"], [0.47, "rgba(255,255,255,.3)"], [0.55, "rgba(255,255,255,0)"], [0.7, "rgba(0,0,0,.35)"], [0.82, "rgba(0,0,0,0)"], [1, "rgba(255,255,255,.45)"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1; cojin(213.2); g.stroke();
  // ---------- bisel redondo pulido ----------
  T.conSombra(g, () => { T.disco(g, C, C, 198); g.fillStyle = "#000"; g.fill(); }, { blur: 7, dx: 2, dy: 4, color: "rgba(0,0,0,.7)" });
  g.save(); T.aro(g, C, C, R, 198); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -45, [[0, "#ffffff"], [0.09, "#d5d9dd"], [0.2, "#6f767d"], [0.31, "#c9ced2"], [0.43, "#f6f7f8"], [0.52, "#a3a9af"], [0.63, "#4f555b"], [0.75, "#9aa1a7"], [0.87, "#eceef0"], [1, "#ffffff"]]);
  g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.radial(g, C, C, 198, [[0, "rgba(0,0,0,0)"], [0.86, "rgba(0,0,0,.22)"], [0.93, "rgba(255,255,255,.18)"], [1, "rgba(0,0,0,.3)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1; T.disco(g, C, C, 198); g.stroke();

  // ---------- capa de abajo (luminosa) y capa de arriba (negra, calada) ----------
  // Lo calado se dibuja una vez y se usa tres veces: para el lume, para la sombra interior y para el ambiente.
  const calado = (ctx, color) => {
    ctx.fillStyle = color;
    for (let h = 1; h <= 12; h++) {
      if (h === 9) continue;
      if (h % 3 === 0) { const [x, y] = T.pol(117, h * 30); ctx.font = `72px "barlow600"`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(h), x, y + 2); }
      else T.girado(ctx, h * 30, () => { ctx.beginPath(); ctx.roundRect(C - 4.6, C - 153, 9.2, 40, 1.2); ctx.fill(); });
    }
    for (let i = 0; i < 60; i++) if (i % 5) { const [x, y] = T.pol(154, i * 6); if (Math.hypot(x - sx, y - sy) > sr + 4) { ctx.beginPath(); ctx.arc(x, y, 1.5, 0, 7); ctx.fill(); } }
  };
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.2, [[0, "#1d1d1e"], [0.7, "#131314"], [1, "#0a0a0b"]], C - 50, C - 60); g.fill();
  const capa = T.lienzo(), gc = T.g(capa);
  calado(gc, "#000"); gc.globalCompositeOperation = "source-in"; gc.fillStyle = T.lineal(gc, 60, 60, 390, 390, [[0, lume[0]], [1, lume[1]]]); gc.fillRect(0, 0, 450, 450);
  // grano del material luminoso
  gc.globalCompositeOperation = "source-atop"; const az = T.azar(6);
  for (let i = 0; i < 5000; i++) { gc.fillStyle = az() < 0.5 ? "rgba(255,255,255,.12)" : "rgba(90,70,20,.12)"; gc.fillRect(az() * 450, az() * 450, 1.2, 1.2); }
  // sombra interior: la chapa de arriba (negra, con los huecos) tira sombra hacia abajo a la derecha
  const chapa = T.lienzo(), gp = T.g(chapa);
  gp.fillStyle = "#000"; gp.fillRect(0, 0, 450, 450); gp.globalCompositeOperation = "destination-out"; calado(gp, "#000");
  gc.filter = "blur(1.5px)"; gc.globalAlpha = 0.85; gc.drawImage(chapa, 1.6, 2.4); gc.filter = "none"; gc.globalAlpha = 1;
  g.drawImage(capa, 0, 0);
  // filo claro abajo a la derecha de cada hueco (el canto de la chapa)
  const filo = T.lienzo(), gf = T.g(filo);
  calado(gf, "rgba(255,255,255,.22)"); gf.globalCompositeOperation = "destination-out"; gf.drawImage(capa, -0.8, -1);
  g.drawImage(filo, 0, 0);

  // subesfera del segundero: apenas hundida, con cruz y marcas pintadas
  T.hundido(g, () => T.disco(g, sx, sy, sr), { fondo: "#0c0c0d", prof: 1.6, cx: sx, cy: sy, r: sr });
  g.strokeStyle = "rgba(255,255,255,.1)"; g.lineWidth = 0.8; g.beginPath(); g.arc(sx, sy, sr + 0.6, T.rad(-20), T.rad(110)); g.stroke();
  for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => { g.fillStyle = lume[1]; if (i % 3 === 0) g.fillRect(sx - 0.9, sy - sr + 3, 1.8, 9); else g.fillRect(sx - 0.6, sy - sr + 3, 1.2, 5); }, sx, sy);

  // textos pintados
  T.texto(g, "SÁNDWICH", C + 6, 250, { fuente: "barlow600", tam: 17, color: "#e4d8a8", espaciado: 3 });
  T.texto(g, "MARINA MILITAR", C + 6, 268, { fuente: "barlow500", tam: 8, color: "#e4d8a8", espaciado: 2.2 });
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 5, cx: C, cy: C, r: R });
  T.grano(c, 3, 23);
  imagenes.esfera = c;

  // ---------- ambiente: sólo lo luminoso, apagado ----------
  const a = T.lienzo(); calado(T.g(a), "#7f8f5c");
  imagenes.esfera_amb = a;

  // ---------- agujas lápiz doradas ----------
  const lapiz = (ancho, largo) => T.aguja((g2) => {
    const x = C - ancho / 2, pts = [[x + 1.6, C + 6], [x, C - largo + ancho * 1.1], [C, C - largo], [x + ancho, C - largo + ancho * 1.1], [x + ancho - 1.6, C + 6]];
    T.poligono(g2, pts); g2.fillStyle = T.lineal(g2, x, 0, x + ancho, 0, [[0, "#fff1bd"], [0.35, "#e0bc62"], [0.6, "#a57c2c"], [1, "#6f5216"]]); g2.fill();
    const m = 2.3, pl = [[x + m + 0.6, C - 22], [x + m, C - largo + ancho * 1.15], [C, C - largo + m * 2.4], [x + ancho - m, C - largo + ancho * 1.15], [x + ancho - m - 0.6, C - 22]];
    T.poligono(g2, pl); g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C, [[0, lume[0]], [1, lume[1]]]); g2.fill();
    g2.strokeStyle = "rgba(60,40,0,.45)"; g2.lineWidth = 0.8; g2.stroke();
    T.disco(g2, C, C, ancho * 0.72); g2.fillStyle = T.metal(g2, C - ancho, C - ancho, 2 * ancho, 2 * ancho, T.ORO); g2.fill();
    T.disco(g2, C, C, 1.8); g2.fillStyle = "rgba(60,40,0,.7)"; g2.fill();
  }, ancho * 1.5, { sombraAlfa: 0.7 });
  const hora = lapiz(15, 96), minuto = lapiz(12.5, 148);
  const ch = T.chica(70, (g2, c0) => {
    g2.fillStyle = T.lineal(g2, c0 - 3, 0, c0 + 3, 0, [[0, "#fff1bd"], [0.5, "#d9b257"], [1, "#7d5d1a"]]);
    T.poligono(g2, [[c0 - 1.4, c0 + 8], [c0 - 0.8, c0 - 26], [c0, c0 - 29], [c0 + 0.8, c0 - 26], [c0 + 1.4, c0 + 8]]); g2.fill();
    T.disco(g2, c0, c0, 3.2); g2.fill();
  }, { sombraAlfa: 0.7 });
  imagenes.chico = ch.img; imagenes.chico_s = ch.sombra;

  const apagar = T.xml.ambiente("alpha", 0);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.xml.vueltaPorMinuto("chico_s", sx, sy, 70, { dx: 1, dy: 2, extra: apagar }) + T.xml.vueltaPorMinuto("chico", sx, sy, 70, { extra: apagar })
    + T.juegoDeAgujas(imagenes, { hora, minuto });
  imagenes.cristal = T.cristal(R, 0.075);
  return {
    ficha: { nombre: "Sándwich", descripcion: "Buzo militar italiano: caja cojín pulida y esfera negra de dos capas, con los números calados y el material luminoso hundido debajo. Segundero chico a las 9.", estilo: "Analógica", acento: "#E0BC62" },
    tipo: "ANALOG", comentario: "Esfera sándwich: números calados sobre una capa luminosa, caja cojín y segundero chico a las 9.",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
  };
});
