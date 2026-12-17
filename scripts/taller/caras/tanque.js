// Tanque: el rectangular de 1917. Caja de oro con dos largueros, esfera crema con romanos radiales estirados,
// minutería de ferrocarril, agujas espada de acero azulado y un zafiro en la corona.
T.cara("tanque", () => {
  const C = T.C, imagenes = {};
  const oro = (b) => T.A.rampa(b, T.A.ORO);
  const E = { x: 126, y: 75, w: 198, h: 300 };            // la esfera
  const L = { w: 26, y: 47, h: 356 };                     // los largueros
  // punto donde el rayo del ángulo dado corta un rectángulo centrado de medios lados (a, b)
  const corte = (a, b, grados) => { const s = Math.sin(T.rad(grados)), k = Math.cos(T.rad(grados)), t = Math.min(a / Math.abs(s || 1e-9), b / Math.abs(k || 1e-9)); return [C + t * s, C - t * k, t]; };

  const impresion = (g, color, ambiente) => {
    // minutería de ferrocarril
    g.strokeStyle = color; g.lineWidth = ambiente ? 0.8 : 1;
    g.strokeRect(C - 58, C - 100, 116, 200); g.strokeRect(C - 50.5, C - 92.5, 101, 185);
    for (let i = 0; i < 60; i++) {
      if (ambiente && i % 5) continue;
      const [x0, y0] = corte(50.5, 92.5, i * 6), [x1, y1] = corte(58, 100, i * 6);
      g.lineWidth = i % 5 ? 0.9 : 2.6; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    }
    // romanos radiales, estirados hasta llenar la franja
    const romanos = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    romanos.forEach((n, h) => {
      const ang = h * 30, [x, y] = corte(78.5, 125, ang);
      const arriba = Math.abs(Math.tan(T.rad(ang))) < 78.5 / 125;
      const franja = arriba ? 50 / Math.abs(Math.cos(T.rad(ang))) : 41 / Math.abs(Math.sin(T.rad(ang)));
      const esquina = h % 3 !== 0 && arriba, lleno = h % 3 === 0 ? 0.76 : esquina ? 0.6 : 0.66;
      const sy = (franja * lleno) / 20.4, sxx = n.length >= 4 ? 0.68 : n.length === 3 ? 0.8 : 0.92;
      g.save(); g.translate(x, y); g.rotate(T.rad(ang)); g.scale(sxx, sy);
      if (ambiente) { g.font = '29px "playfair600"'; g.textAlign = "center"; g.textBaseline = "middle"; g.strokeStyle = color; g.lineWidth = 0.9; g.strokeText(n, 0, 1); }
      else T.texto(g, n, 0, 1, { fuente: "playfair600", tam: 29, color });
      g.restore();
    });
    if (ambiente) return;
    T.texto(g, "TANQUE", C, C - 46, { fuente: "playfair600", tam: 10.5, color, espaciado: 3.2 });
    T.texto(g, "MECÁNICO", C, C + 50, { fuente: "inter500", tam: 5.4, color, espaciado: 1.8 });
  };

  const c = T.lienzo(), g = T.g(c);
  // ---------- correa de cuero ----------
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (const [y0, y1] of [[0, E.y - 8], [E.y + E.h + 8, 450]]) {
    g.fillStyle = T.lineal(g, 132, 0, 318, 0, [[0, "#0c0705"], [0.2, "#2b1a11"], [0.5, "#38241a"], [0.8, "#24150d"], [1, "#0a0604"]]); g.fillRect(132, y0, 186, y1 - y0);
    const az = T.azar(y0 + 3);
    for (let i = 0; i < 260; i++) { // escamas del cuero
      const x = 134 + az() * 182, y = y0 + az() * (y1 - y0), w = 5 + az() * 9, h = 3 + az() * 5;
      g.strokeStyle = az() < 0.5 ? `rgba(0,0,0,${0.25 + az() * 0.3})` : `rgba(255,200,160,${az() * 0.07})`; g.lineWidth = 0.7; T.caja(g, x, y, w, h, 1.5); g.stroke();
    }
    g.strokeStyle = "rgba(214,180,130,.5)"; g.lineWidth = 1; g.setLineDash([4, 3.2]);
    for (const x of [139, 311]) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); }
    g.setLineDash([]);
  }
  g.restore();

  // ---------- caja de oro ----------
  const larguero = (x) => {
    T.conSombra(g, () => { T.caja(g, x, L.y, L.w, L.h, 10); g.fillStyle = "#000"; g.fill(); }, { blur: 7, dx: 2, dy: 4, color: "rgba(0,0,0,.8)" });
    T.caja(g, x, L.y, L.w, L.h, 10); g.fillStyle = T.lineal(g, x, 0, x + L.w, 0, [[0, oro(0.45)], [0.18, oro(1)], [0.36, oro(0.78)], [0.62, oro(0.5)], [0.86, oro(0.12)], [1, oro(0.42)]]); g.fill();
    g.save(); T.caja(g, x, L.y, L.w, L.h, 10); g.clip();
    g.fillStyle = T.lineal(g, 0, L.y, 0, L.y + L.h, [[0, "rgba(255,255,240,.5)"], [0.06, "rgba(255,255,240,0)"], [0.6, "rgba(0,0,0,0)"], [1, "rgba(50,28,0,.5)"]]); g.fillRect(x, L.y, L.w, L.h);
    g.restore();
    g.strokeStyle = "rgba(60,36,0,.55)"; g.lineWidth = 0.8; T.caja(g, x + 0.4, L.y + 0.4, L.w - 0.8, L.h - 0.8, 10); g.stroke();
  };
  // travesaños de arriba y abajo
  for (const y of [E.y - 10, E.y + E.h]) {
    g.fillStyle = T.lineal(g, 0, y, 0, y + 10, [[0, oro(0.95)], [0.4, oro(0.6)], [1, oro(0.15)]]); g.fillRect(E.x - 2, y, E.w + 4, 10);
    g.fillStyle = "rgba(255,255,240,.6)"; g.fillRect(E.x, y, E.w, 0.9);
  }
  // corona estriada con cabujón de zafiro
  const kx = E.x + E.w + L.w;
  g.fillStyle = T.lineal(g, 0, 211, 0, 239, [[0, oro(0.9)], [0.5, oro(0.55)], [1, oro(0.12)]]); T.caja(g, kx - 2, 211, 15, 28, 3); g.fill();
  for (let y = 213; y < 238; y += 2.6) { g.fillStyle = "rgba(60,36,0,.5)"; g.fillRect(kx, y, 12, 0.9); g.fillStyle = "rgba(255,250,220,.5)"; g.fillRect(kx, y + 0.9, 12, 0.6); }
  T.disco(g, kx + 17, C, 8); g.fillStyle = T.radial(g, kx + 17, C, 8, [[0, "#9cc0ff"], [0.35, "#2a55d8"], [0.8, "#0c1f7a"], [1, "#050c3a"]], kx + 14, C - 3); g.fill();
  T.disco(g, kx + 14.4, C - 3, 2); g.fillStyle = "rgba(255,255,255,.8)"; g.fill();
  larguero(E.x - L.w); larguero(E.x + E.w);

  // ---------- esfera ----------
  T.hundido(g, (m = 0) => T.caja(g, E.x - m, E.y - m, E.w + 2 * m, E.h + 2 * m, 2), { fondo: "#efe9d8", prof: 4 });
  g.save(); T.caja(g, E.x, E.y, E.w, E.h, 2); g.clip();
  g.fillStyle = T.radial(g, C, C, 210, [[0, "rgba(255,255,250,.5)"], [0.6, "rgba(255,255,250,0)"], [1, "rgba(120,100,60,.22)"]], C - 40, C - 70); g.fillRect(E.x, E.y, E.w, E.h);
  g.restore();
  // guilloché de rayos en el centro
  g.save(); g.beginPath(); g.rect(C - 50, C - 92, 100, 184); g.clip();
  for (let i = 0; i < 144; i++) {
    const a0 = T.rad(i * 2.5 - 90), a1 = T.rad(i * 2.5 + 1.25 - 90);
    g.fillStyle = i % 2 ? "rgba(255,255,255,.4)" : "rgba(110,90,50,.1)";
    g.beginPath(); g.moveTo(C, C); g.lineTo(C + 140 * Math.cos(a0), C + 140 * Math.sin(a0)); g.lineTo(C + 140 * Math.cos(a1), C + 140 * Math.sin(a1)); g.closePath(); g.fill();
  }
  for (let r = 6; r < 120; r += 6) { g.strokeStyle = "rgba(110,90,50,.07)"; g.lineWidth = 0.7; T.disco(g, C, C, r); g.stroke(); }
  g.restore();
  impresion(g, "#1b1712", false);
  T.grano(c, 2, 27);
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  impresion(ga, "#8d8a84", true);
  ga.strokeStyle = "#6e5a26"; ga.lineWidth = 1.2;
  for (const x of [E.x - L.w, E.x + E.w]) { T.caja(ga, x + 1, L.y + 1, L.w - 2, L.h - 2, 9); ga.stroke(); }
  imagenes.esfera_amb = a;

  // ---------- agujas espada ----------
  const espada = (ancho, largo, pintar) => T.aguja((g2) => {
    const pts = [[C, C - largo], [C + ancho / 2, C - largo * 0.6], [C + ancho * 0.2, C + 8], [C - ancho * 0.2, C + 8], [C - ancho / 2, C - largo * 0.6]];
    T.poligono(g2, pts); g2.fillStyle = pintar(g2); g2.fill();
    T.disco(g2, C, C, 5); g2.fill();
    T.disco(g2, C, C, 1.4); g2.fillStyle = "rgba(255,255,255,.55)"; g2.fill();
  }, ancho + 4, { sombraAlfa: 0.4, sombraBlur: 2.5 });
  const azul = (g2) => T.lineal(g2, C - 6, 0, C + 6, 0, [[0, "#8aa2ff"], [0.5, "#3552cc"], [0.5, "#1b2a8c"], [1, "#0c1352"]]);
  const def = { hora: espada(12, 60, azul), minuto: espada(10, 90, azul), horaAmb: espada(12, 60, T.A.claro), minutoAmb: espada(10, 90, T.A.claro) };

  // cristal: reflejo en diagonal sólo sobre la esfera
  const cr = T.lienzo(), gc = T.g(cr);
  gc.save(); T.caja(gc, E.x, E.y, E.w, E.h, 2); gc.clip();
  gc.fillStyle = T.lineal(gc, E.x, E.y, E.x + E.w, E.y + E.h, [[0, "rgba(255,255,255,.13)"], [0.3, "rgba(255,255,255,.03)"], [0.31, "rgba(255,255,255,0)"], [0.66, "rgba(255,255,255,0)"], [0.67, "rgba(255,255,255,.035)"], [0.82, "rgba(255,255,255,0)"]]);
  gc.fillRect(E.x, E.y, E.w, E.h); gc.restore();
  imagenes.cristal = cr;

  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.A.agujas(imagenes, def)
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Tanque", descripcion: "El rectangular de 1917: caja de oro con dos largueros, romanos radiales, minutería de ferrocarril, agujas espada azuladas y un zafiro en la corona.", estilo: "Analógica", acento: "#3552CC" },
    tipo: "ANALOG", comentario: "Rectangular de oro con romanos radiales y agujas espada azuladas.",
    imagenes, xml,
  };
});
