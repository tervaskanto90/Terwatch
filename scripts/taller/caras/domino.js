// Dominó: la hora en dos fichas. En cada mitad, los puntos de una cifra (de 0 a 9): arriba las decenas, abajo las
// unidades. Alrededor, sesenta fichitas paradas que se van cayendo, una por segundo.
T.cara("domino", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(9);
  // ---------- mesa de paño bordó con costura ----------
  const f = T.lienzo(), g = T.g(f);
  g.fillStyle = T.radial(g, C, C, 230, [[0, "#1e6a6d"], [0.6, "#114549"], [1, "#06191c"]], C - 60, C - 80); g.fillRect(0, 0, 450, 450);
  for (let i = 0; i < 5200; i++) { const x = az() * 450, y = az() * 450, q = az() * 6.3; g.strokeStyle = az() < 0.5 ? "rgba(190,240,230,.07)" : "rgba(0,10,12,.16)"; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(q) * 5, y + Math.sin(q) * 5); g.stroke(); }
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 1.5; T.disco(g, C, C, 163); g.stroke(); g.strokeStyle = "rgba(226,190,120,.55)"; g.setLineDash([7, 5]); g.lineWidth = 1.6; T.disco(g, C, C, 162); g.stroke(); g.setLineDash([]);

  // ---------- las dos fichas grandes ----------
  const FW = 104, FH = 212, X1 = C - FW - 9, X2 = C + 9, Y = C - FH / 2;
  const ficha = (x) => {
    const p = (m = 0, r = 15) => T.caja(g, x + m, Y + m, FW - 2 * m, FH - 2 * m, r);
    T.conSombra(g, () => { T.caja(g, x + 3, Y + 5, FW, FH, 15); g.fillStyle = "#000"; g.fill(); }, { blur: 16, dx: 5, dy: 9, color: "rgba(0,0,0,.75)" });
    T.caja(g, x + 3, Y + 6, FW, FH, 15); g.fillStyle = "#231612"; g.fill();   // dorso de ébano, asoma abajo
    p(); g.fillStyle = T.lineal(g, x, Y, x + FW, Y + FH, [[0, "#fffdf4"], [0.45, "#f4ead2"], [1, "#d3bf98"]]); g.fill();
    g.save(); p(); g.clip(); for (let i = 0; i < 46; i++) { const yy = Y + az() * FH; g.strokeStyle = `rgba(150,110,60,${az() * 0.12})`; g.lineWidth = 0.6 + az(); g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + 35, yy + az() * 6 - 3, x + 70, yy + az() * 6 - 3, x + FW, yy + az() * 4); g.stroke(); } g.restore();
    p(2, 13); g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 1.6; g.stroke(); p(0.5, 15); g.strokeStyle = "rgba(110,75,35,.55)"; g.lineWidth = 1; g.stroke();
    g.fillStyle = "rgba(60,35,15,.8)"; T.caja(g, x + 12, C - 1.6, FW - 24, 3.2, 1.6); g.fill(); g.fillStyle = "rgba(255,255,255,.8)"; g.fillRect(x + 13, C + 1.8, FW - 26, 1);
    T.disco(g, x + FW / 2, C, 5); g.fillStyle = T.metal(g, x + FW / 2 - 5, C - 5, 10, 10, T.ORO); g.fill(); g.strokeStyle = "rgba(60,35,10,.6)"; g.lineWidth = 0.8; g.stroke();
  };
  ficha(X1); ficha(X2);
  imagenes.mesa = f;

  // puntos hundidos: una imagen por cifra (90 × 90)
  const L = 24, POS = { a: [-L, -L], b: [0, -L], c: [L, -L], d: [-L, 0], e: [0, 0], f: [L, 0], g: [-L, L], h: [0, L], i: [L, L] };
  const CARAS = ["", "e", "ai", "aei", "acgi", "acegi", "adgcfi", "adgcfie", "abcghidf", "abcdefghi"];
  const COL = ["", "#b3261e", "#1f6f5b", "#b3261e", "#23408e", "#1f6f5b", "#b3261e", "#7a3f8f", "#23408e", "#1c1a19"];
  CARAS.forEach((s, n) => {
    const c = T.lienzo(90, 90), k = T.g(c);
    for (const l of s) { const [dx, dy] = POS[l], x = 45 + dx, y = 45 + dy, r = 9.4; T.disco(k, x + 0.7, y + 1, r + 0.6); k.fillStyle = "rgba(255,255,255,.9)"; k.fill(); T.disco(k, x, y, r); k.fillStyle = COL[n]; k.fill(); k.fillStyle = T.lineal(k, x - r, y - r, x + r, y + r, [[0, "rgba(0,0,0,.62)"], [0.5, "rgba(0,0,0,.12)"], [1, "rgba(255,255,255,.3)"]]); k.fill(); }
    imagenes["n" + n] = c;
    const q = T.lienzo(90, 90), kq = T.g(q); for (const l of s) { const [dx, dy] = POS[l]; T.disco(kq, 45 + dx, 45 + dy, 8.4); kq.fillStyle = "#d8ccb2"; kq.fill(); } imagenes["a" + n] = q;
  });
  // fichitas del borde: parada (se ve el canto) y caída (se ve la cara, tirada sobre la siguiente)
  const T0 = 46, pa = T.lienzo(T0, T0), kp = T.g(pa);
  T.conSombra(kp, () => { kp.fillStyle = "#000"; kp.fillRect(20, 12, 6, 22); }, { blur: 4, dx: 3, dy: 3, color: "rgba(0,0,0,.7)" });
  kp.fillStyle = "#2a1a14"; T.caja(kp, 23, 11, 4, 24, 1); kp.fill(); kp.fillStyle = T.lineal(kp, 19, 0, 24, 0, [[0, "#fffdf2"], [1, "#d9c7a0"]]); T.caja(kp, 19, 11, 5, 24, 1); kp.fill();
  imagenes.parada = pa;
  const ca = T.lienzo(T0, T0), kc = T.g(ca);
  T.conSombra(kc, () => { kc.fillStyle = "#000"; T.caja(kc, 17, 12, 17, 22, 2.5); kc.fill(); }, { blur: 3, dx: 1, dy: 2, color: "rgba(0,0,0,.6)" });
  T.caja(kc, 16, 11, 18, 24, 2.5); kc.fillStyle = T.lineal(kc, 16, 11, 34, 35, [[0, "#d8a94e"], [0.5, "#b8802c"], [1, "#7c4f16"]]); kc.fill(); kc.strokeStyle = "rgba(255,236,180,.8)"; kc.lineWidth = 0.9; kc.stroke(); kc.strokeStyle = "rgba(60,30,5,.6)"; kc.beginPath(); kc.moveTo(18, 23); kc.lineTo(32, 23); kc.stroke(); kc.fillStyle = "#3a1f08"; for (const [x, y] of [[25, 17], [21.5, 27], [28.5, 31]]) { T.disco(kc, x, y, 1.6); kc.fill(); }
  imagenes.caida = ca;

  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "rgba(200,180,140,.7)"; ga.lineWidth = 1.5; for (const x of [X1, X2]) { T.caja(ga, x, Y, FW, FH, 15); ga.stroke(); ga.beginPath(); ga.moveTo(x + 12, C); ga.lineTo(x + FW - 12, C); ga.stroke(); } imagenes.amb = a;

  const RB = 196, anillo = [];
  for (let i = 0; i < 60; i++) { const [x, y] = T.pol(RB, i * 6 + 3), o = { x: Math.round(x - T0 / 2), y: Math.round(y - T0 / 2), w: T0, h: T0, angle: i * 6 + 3 };
    anillo.push(X.imagen("p" + i, "parada", { ...o, extra: X.transform("alpha", `[SECOND] > ${i} ? 0 : 255`) })); }
  for (let i = 59; i >= 0; i--) { const [x, y] = T.pol(RB, i * 6 + 3), o = { x: Math.round(x - T0 / 2), y: Math.round(y - T0 / 2), w: T0, h: T0, angle: i * 6 + 3 };
    anillo.push(X.imagen("c" + i, "caida", { ...o, alpha: 0, extra: X.transform("alpha", `[SECOND] > ${i} ? 255 : 0`) })); }
  const cifras = (pre, nom) => [["h1", "floor([HOUR_0_23] / 10)", X1, 0, 2], ["h2", "[HOUR_0_23] % 10", X1, 1, 9], ["m1", "floor([MINUTE] / 10)", X2, 0, 5], ["m2", "[MINUTE] % 10", X2, 1, 9]]
    .flatMap(([n, e, x, abajo, tope]) => X.cifra(nom + n, pre, x + 7, Y + 8 + abajo * 106, 90, 90, e, tope));
  return {
    ficha: { nombre: "Dominó", descripcion: "La hora con dos fichas de dominó: contá los puntos. En la izquierda la hora y en la derecha los minutos; arriba las decenas y abajo las unidades. Alrededor, sesenta fichitas se van cayendo, una por segundo.", estilo: "Digital", acento: "#D8A94E" },
    tipo: "DIGITAL", comentario: "Cada mitad es una cifra (imagen por número); 60 fichitas en el borde caen con [SECOND].", imagenes,
    xml: X.soloActiva([X.imagen("mesa", "mesa"), ...anillo, ...cifras("n", "v")]) + X.soloAmbiente([X.imagen("amb", "amb"), ...cifras("a", "w")]),
  };
});
