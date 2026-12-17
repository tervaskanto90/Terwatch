// Orfebre: esfera de plata grabada a mano en torno de guilloché. Centro de "clous de Paris", anillo de rombos
// cruzados, aro de horas satinado con romanos, bisel de canto de moneda y agujas Breguet azuladas.
// La fecha va por aguja a las 6 y la reserva de marcha (batería) en un abanico arriba.
T.cara("orfebre", () => {
  const C = T.C, imagenes = {}, R = 206, tinta = "#15161a";
  const plata = (b) => T.A.rampa(b, T.A.PLATA);
  const F = { x: C, y: C + 82, r: 51 };             // fecha
  const P = { x: C, y: C - 46, r0: 31, r1: 48, a: 62 }; // reserva
  const romanos = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  const filete = (g, cx, cy, r) => { g.lineWidth = 1; g.strokeStyle = "rgba(0,0,0,.45)"; T.disco(g, cx, cy, r); g.stroke(); g.strokeStyle = "rgba(255,255,255,.9)"; T.disco(g, cx, cy, r + 1); g.stroke(); };
  const abanico = (g, r0, r1, a0, a1) => { g.beginPath(); g.arc(P.x, P.y, r1, T.rad(a0 - 90), T.rad(a1 - 90)); g.arc(P.x, P.y, r0, T.rad(a1 - 90), T.rad(a0 - 90), true); g.closePath(); };

  const c = T.lienzo(), g = T.g(c);
  // ---------- bisel de canto de moneda ----------
  T.disco(g, C, C, 225); g.fillStyle = plata(0.3); g.fill();
  const N = 150, paso = 360 / N;
  for (let i = 0; i < N; i++) for (const lado of [0, 1]) {
    const a0 = i * paso + lado * paso / 2, a1 = a0 + paso / 2;
    g.beginPath(); g.moveTo(...T.pol(211, a0)); g.lineTo(...T.pol(224, a0)); g.lineTo(...T.pol(224, a1)); g.lineTo(...T.pol(211, a1)); g.closePath();
    g.fillStyle = plata(T.A.luz((a0 + a1) / 2 + (lado ? 66 : -66))); g.fill();
  }
  T.A.biselPulido(g, R, 211.5);
  g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();

  // ---------- esfera ----------
  T.disco(g, C, C, R); g.fillStyle = "#e9e8e2"; g.fill();
  // aro de horas, satinado circular
  T.cepilladoCircular(g, 150, 197, { base: "#e2e1db", contraste: 0.3, lineas: 320, semilla: 9 });
  // anillo de rombos: dos familias de espirales cruzadas, cada surco con su filo de luz
  g.save(); T.aro(g, C, C, 100, 150); g.clip("evenodd");
  g.fillStyle = "#dddcd5"; g.fillRect(0, 0, 450, 450);
  const espiral = (a, giro, corr) => { g.beginPath(); for (let k = 0; k <= 12; k++) { const [x, y] = T.pol(98 + k * 4.5, a + corr + (giro * k) / 12); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
  for (let i = 0; i < 90; i++) for (const giro of [15, -15]) {
    g.lineWidth = 0.9; g.strokeStyle = "rgba(0,0,0,.26)"; espiral(i * 4, giro, 0);
    g.strokeStyle = "rgba(255,255,255,.85)"; espiral(i * 4, giro, 0.55);
  }
  g.fillStyle = T.conico(g, C, C, -45, [[0, "rgba(255,255,255,.3)"], [0.25, "rgba(0,0,0,.12)"], [0.5, "rgba(255,255,255,.2)"], [0.75, "rgba(0,0,0,.14)"], [1, "rgba(255,255,255,.3)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // centro: clous de Paris (pirámides en diagonal)
  const t = T.lienzo(7, 7), gt = T.g(t);
  [["#ffffff", [[0, 0], [7, 0], [3.5, 3.5]]], ["#e3e2dc", [[0, 0], [3.5, 3.5], [0, 7]]], ["#c2c1ba", [[7, 0], [7, 7], [3.5, 3.5]]], ["#a3a29b", [[0, 7], [3.5, 3.5], [7, 7]]]].forEach(([col, pts]) => { gt.fillStyle = col; T.poligono(gt, pts); gt.fill(); });
  g.save(); T.disco(g, C, C, 100); g.clip(); g.translate(C, C); g.rotate(-Math.PI / 4); g.fillStyle = g.createPattern(t, "repeat"); g.fillRect(-160, -160, 320, 320); g.restore();
  g.save(); T.disco(g, C, C, 100); g.clip(); g.fillStyle = T.lineal(g, 130, 130, 320, 320, [[0, "rgba(255,255,255,.28)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.16)"]]); g.fillRect(0, 0, 450, 450); g.restore();
  for (const r of [99.5, 149.5, 197]) filete(g, C, C, r);
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 3.5, cx: C, cy: C, r: R });

  // romanos y perlitas de los minutos
  romanos.forEach((n, h) => {
    const [x, y] = T.pol(173.5, h * 30);
    g.save(); g.translate(x, y); g.rotate(T.rad(h * 30)); g.scale(n.length >= 4 ? 0.72 : 0.9, 1); T.texto(g, n, 0, 1, { fuente: "playfair600", tam: 29, color: tinta }); g.restore();
  });
  for (let i = 0; i < 60; i++) { const [x, y] = T.pol(201.5, i * 6); T.disco(g, x, y, i % 5 ? 0.9 : 1.6); g.fillStyle = tinta; g.fill(); }

  // placa de la fecha
  const placa = (trazo) => {
    T.conSombra(g, () => { trazo(); g.fillStyle = "#000"; g.fill(); }, { blur: 4, dx: 1.5, dy: 2.5, color: "rgba(0,0,0,.45)" });
    g.save(); trazo(); g.clip(); g.fillStyle = T.lineal(g, 150, 150, 300, 320, [[0, "#f3f2ee"], [0.5, "#e2e1db"], [1, "#d2d1ca"]]); g.fillRect(0, 0, 450, 450);
    const az = T.azar(4); for (let y = 0; y < 450; y += 0.8) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.3})` : `rgba(0,0,0,${az() * 0.07})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); }
    g.restore();
    g.lineWidth = 1; g.strokeStyle = "rgba(255,255,255,.95)"; trazo(); g.stroke(); g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 0.6; trazo(); g.stroke();
  };
  placa(() => T.disco(g, F.x, F.y, F.r));
  g.strokeStyle = tinta; g.lineWidth = 0.7; T.disco(g, F.x, F.y, F.r - 4); g.stroke();
  for (let d = 1; d <= 31; d++) {
    const ang = (d * 360) / 31;
    if (d % 2) { const [x, y] = T.pol(F.r - 12.5, ang, F.x, F.y); T.texto(g, String(d), x, y + 0.4, { fuente: "garamond500", tam: 8.4, color: tinta }); }
    else { const [x, y] = T.pol(F.r - 12.5, ang, F.x, F.y); T.disco(g, x, y, 0.9); g.fillStyle = tinta; g.fill(); }
    T.girado(g, ang, () => { g.fillStyle = tinta; g.fillRect(F.x - 0.4, F.y - F.r + 4, 0.8, 3); }, F.x, F.y);
  }
  // placa de la reserva de marcha
  placa(() => abanico(g, P.r0, P.r1, -P.a - 6, P.a + 6));
  g.strokeStyle = tinta; g.lineWidth = 0.7; g.beginPath(); g.arc(P.x, P.y, P.r1 - 4, T.rad(-P.a - 90), T.rad(P.a - 90)); g.stroke();
  for (let i = 0; i <= 10; i++) T.girado(g, -P.a + (i * 2 * P.a) / 10, () => { g.fillStyle = tinta; g.fillRect(P.x - (i % 5 ? 0.35 : 0.6), P.y - P.r1 + 4, i % 5 ? 0.7 : 1.2, i % 5 ? 3 : 5); }, P.x, P.y);
  [["0", -P.a], ["50", 0], ["100", P.a]].forEach(([n, ang]) => { g.save(); const [x, y] = T.pol(P.r0 + 5, ang, P.x, P.y); g.translate(x, y); g.rotate(T.rad(ang)); T.texto(g, n, 0, 0, { fuente: "garamond500", tam: 6.6, color: tinta }); g.restore(); });
  // cartela con el nombre
  placa(() => T.caja(g, C - 38, C - 31, 76, 14, 2));
  T.texto(g, "ORFEBRE", C, C - 23.6, { fuente: "cinzel500", tam: 8.2, color: tinta, espaciado: 2.6 });
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  romanos.forEach((n, h) => {
    const [x, y] = T.pol(173.5, h * 30);
    ga.save(); ga.translate(x, y); ga.rotate(T.rad(h * 30)); ga.scale(n.length >= 4 ? 0.72 : 0.9, 1); T.texto(ga, n, 0, 1, { fuente: "playfair600", tam: 29, color: "#7f8187" }); ga.restore();
  });
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const def = { hora: T.A.breguet(116, 5.4, 22, T.A.azul), minuto: T.A.breguet(170, 4.6, 24, T.A.azul), horaAmb: T.A.breguet(116, 5.4, 22, T.A.claro), minutoAmb: T.A.breguet(170, 4.6, 24, T.A.claro) };
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.A.azul(g2, 5);
    T.poligono(g2, [[C - 0.45, C - 192], [C + 0.45, C - 192], [C + 1.1, C + 34], [C - 1.1, C + 34]]); g2.fill();
    g2.beginPath(); g2.arc(C, C + 40, 6, 0, Math.PI * 2); g2.arc(C, C + 40, 3.6, 0, Math.PI * 2, true); g2.fill("evenodd");
    T.disco(g2, C, C, 3.6); g2.fill(); T.disco(g2, C, C, 1.2); g2.fillStyle = "rgba(255,255,255,.55)"; g2.fill();
  }, 16, { sombraAlfa: 0.34 });
  const puntero = (largo) => T.chica(104, (g2, m) => {
    g2.fillStyle = T.A.azul(g2, 6, m);
    T.poligono(g2, [[m, m - largo], [m + 1.9, m - 4], [m + 1.2, m + 8], [m - 1.2, m + 8], [m - 1.9, m - 4]]); g2.fill();
    T.disco(g2, m, m, 3.4); g2.fill(); T.disco(g2, m, m, 1.1); g2.fillStyle = "rgba(255,255,255,.55)"; g2.fill();
  }, { sombraAlfa: 0.36 });
  const pf = puntero(36), pr = puntero(44);
  Object.assign(imagenes, { pfecha: pf.img, pfecha_s: pf.sombra, preserva: pr.img, preserva_s: pr.sombra });

  imagenes.cristal = T.cristal(R, 0.05);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"),
    ...T.xml.giro("pfecha", "pfecha", F.x, F.y, 104, "[DAY] * 11.6129", { sombra: "pfecha_s" }),
    ...T.xml.giro("preserva", "preserva", P.x, P.y, 104, `[BATTERY_PERCENT] * ${(2 * P.a) / 100} - ${P.a}`, { sombra: "preserva_s" })])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.A.agujas(imagenes, def) + T.A.segundero(imagenes, segundo)
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Orfebre", descripcion: "Plata grabada a mano: centro de pirámides, anillo de rombos, romanos sobre aro satinado y agujas Breguet azuladas. Fecha por aguja y reserva de marcha con la batería.", estilo: "Analógica", acento: "#2F4BC4" },
    tipo: "ANALOG", comentario: "Guilloché de plata, fecha por aguja a las 6 y reserva de marcha (batería).",
    imagenes, xml,
  };
});
