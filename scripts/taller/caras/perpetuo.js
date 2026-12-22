// Perpetuo: calendario perpetuo de los 40. Esfera salmón cepillada, tres subesferas con aguja (día de la semana,
// fecha y mes) y la luna en su abertura, a las 6.
T.cara("perpetuo", () => {
  const C = T.C, imagenes = {}, R = 205, tinta = "#2a1712";
  const D = { x: C, y: 137, r: 45 }, S = { x: 133, y: 232, r: 43 }, M = { x: 317, y: 232, r: 43 }, L = { x: C, y: 318, r: 45 };
  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 208, 225, "acero"); T.chaflan(g, R, 209, { invertido: true });
  // salmón con cepillado vertical fino
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = T.lineal(g, 60, 30, 390, 420, [[0, "#f3bd9c"], [0.4, "#e5a080"], [0.7, "#d88e6e"], [1, "#c67a5c"]]); g.fillRect(0, 0, 450, 450);
  const az = T.azar(8); for (let x = 15; x < 435; x += 0.7) { g.strokeStyle = az() < 0.5 ? `rgba(255,240,225,${az() * 0.17})` : `rgba(90,30,10,${az() * 0.13})`; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 0.4, 450); g.stroke(); }
  g.fillStyle = T.conico(g, C, C, -40, [[0, "rgba(255,245,235,.28)"], [0.2, "rgba(120,40,10,.12)"], [0.5, "rgba(255,240,225,.2)"], [0.75, "rgba(120,40,10,.14)"], [1, "rgba(255,245,235,.28)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 3, cx: C, cy: C, r: R });
  // vía de minutos
  g.strokeStyle = tinta; g.lineWidth = 0.8; for (const r of [199, 192]) { T.disco(g, C, C, r); g.stroke(); }
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = tinta; g.fillRect(C - (i % 5 ? 0.4 : 1.1), C - 199, i % 5 ? 0.8 : 2.2, 7); });
  // índices aplicados
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => { const f = { paradas: ["#ffffff", "#9aa1a7", "#454b51"] }; if (h) T.apliqueFacetado(g, C - 3, C - 187, 6, h === 6 ? 9 : h % 3 ? 24 : 15, f); else { T.apliqueFacetado(g, C - 8, C - 187, 6, 7.5, f); T.apliqueFacetado(g, C + 2, C - 187, 6, 7.5, f); } });
  // subesferas hundidas con surcos de disco
  const sub = ({ x, y, r }) => {
    T.hundido(g, () => T.disco(g, x, y, r), { fondo: T.lineal(g, x - r, y - r, x + r, y + r, [[0, "#dc9474"], [0.5, "#eab090"], [1, "#f2c2a4"]]), prof: 2.4, cx: x, cy: y, r });
    for (let k = 2; k < r - 1; k += 1.7) { g.strokeStyle = "rgba(100,35,12,.13)"; g.lineWidth = 0.6; T.disco(g, x, y, k); g.stroke(); }
    g.strokeStyle = "rgba(255,245,235,.7)"; g.lineWidth = 0.9; T.disco(g, x, y, r + 0.6); g.stroke();
  };
  sub(D); sub(S); sub(M);
  const letras = (d, lista, tam, r) => lista.forEach((s, i) => { const a = i * (360 / lista.length), [x, y] = T.pol(r, a, d.x, d.y), abajo = a > 100 && a < 260; g.save(); g.translate(x, y); g.rotate(T.rad(a + (abajo ? 180 : 0))); T.texto(g, s, 0, 0.3, { fuente: "inter600", tam, color: tinta }); g.restore(); });
  letras(S, ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"], 9.4, 33);
  letras(M, ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"], 7.2, 35);
  for (let d = 1; d <= 31; d++) { const a = ((d - 1) * 360) / 31; const [x, y] = T.pol(36.5, a, D.x, D.y); if (d % 2) T.texto(g, String(d), x, y + 0.3, { fuente: "inter600", tam: 7, color: d === 1 ? "#a3201a" : tinta }); else { T.disco(g, x, y, 0.95); g.fillStyle = tinta; g.fill(); } }
  T.texto(g, "PERPETUO", C, 361, { fuente: "cormorant600", tam: 17, color: tinta, espaciado: 4 });
  // abertura de la luna: media ventana con dos lomas
  const boca = (k) => { k.beginPath(); k.arc(L.x, L.y, L.r - 3, Math.PI, 0); k.lineTo(L.x + L.r - 3, L.y + 3); k.arc(L.x + 22.5, L.y + 3, 19.5, 0, Math.PI, true); k.lineTo(L.x - 3, L.y + 3); k.arc(L.x - 22.5, L.y + 3, 19.5, 0, Math.PI, true); k.closePath(); };
  g.save(); g.globalCompositeOperation = "destination-out"; boca(g); g.fill(); g.restore();
  g.save(); g.lineJoin = "round"; boca(g); g.strokeStyle = "rgba(60,20,8,.55)"; g.lineWidth = 3.4; g.stroke(); boca(g); g.strokeStyle = T.metal(g, L.x - 45, L.y - 45, 90, 60, T.ORO_BLANCO); g.lineWidth = 2; g.stroke(); g.restore();
  imagenes.esfera = c;
  // disco de la luna: dos lunas opuestas sobre un cielo de esmalte
  const disco = T.chica(130, (k, m) => {
    T.disco(k, m, m, 64); k.fillStyle = T.radial(k, m, m, 64, [[0, "#2b4aa8"], [1, "#0c1a55"]]); k.fill();
    k.save(); T.disco(k, m, m, 64); k.clip(); const r = T.azar(12); for (let i = 0; i < 60; i++) { const [x, y] = T.pol(12 + r() * 50, r() * 360, m, m); k.fillStyle = `rgba(255,236,180,${0.4 + r() * 0.6})`; T.disco(k, x, y, 0.4 + r() * 0.8); k.fill(); } k.restore();
    for (const s of [0, 180]) { const [x, y] = T.pol(24, s, m, m); k.fillStyle = T.radial(k, x, y, 15, [[0, "#fffbe4"], [0.7, "#f3dc9a"], [1, "#c79f4e"]], x - 5, y - 5); T.disco(k, x, y, 14.5); k.fill(); k.fillStyle = "rgba(150,105,40,.28)"; for (const [dx, dy, q] of [[4, 3, 3.4], [-4, 5, 2.4], [2, -6, 2.2], [-6, -2, 1.8]]) { T.disco(k, x + dx, y + dy, q); k.fill(); } }
  });
  imagenes.luna = disco.img;

  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => { ga.fillStyle = "#c08a70"; if (h) ga.fillRect(C - 1.6, C - 187, 3.2, h === 6 ? 9 : h % 3 ? 24 : 15); else { ga.fillRect(C - 7, C - 187, 3.2, 8); ga.fillRect(C + 3.8, C - 187, 3.2, 8); } });
  ga.strokeStyle = "#7a4a36"; ga.lineWidth = 1.2; for (const d of [D, S, M]) { T.disco(ga, d.x, d.y, d.r); ga.stroke(); } boca(ga); ga.stroke();
  imagenes.esfera_amb = a;

  const oscuro = (k, w = 6, cx = C) => T.lineal(k, cx - w / 2, 0, cx + w / 2, 0, [[0, "#8d9299"], [0.4, "#3b3f45"], [1, "#0d0e11"]]);
  const hoja = (largo, ancho, cola, pintar) => T.aguja((k) => {
    k.fillStyle = pintar(k, ancho); k.beginPath(); k.moveTo(C, C - largo); k.quadraticCurveTo(C + ancho * 0.95, C - largo * 0.45, C + 1.6, C - 6); k.lineTo(C + 1.6, C + cola); k.lineTo(C - 1.6, C + cola); k.lineTo(C - 1.6, C - 6); k.quadraticCurveTo(C - ancho * 0.95, C - largo * 0.45, C, C - largo); k.closePath(); k.fill(); T.disco(k, C, C, 6); k.fill(); T.disco(k, C, C, 2); k.fillStyle = "rgba(255,255,255,.5)"; k.fill();
  }, ancho + 4, { sombraAlfa: 0.45 });
  const def = { hora: hoja(110, 12, 20, oscuro), minuto: hoja(174, 10, 24, oscuro), horaAmb: hoja(110, 12, 20, T.A.claro), minutoAmb: hoja(174, 10, 24, T.A.claro) };
  const segundo = T.aguja((k) => { k.fillStyle = "#26282c"; T.poligono(k, [[C - 0.4, C - 194], [C + 0.4, C - 194], [C + 1, C + 38], [C - 1, C + 38]]); k.fill(); T.disco(k, C, C, 3.6); k.fill(); }, 10, { sombraAlfa: 0.35 });
  const punt = T.chica(80, (k, m) => { k.fillStyle = oscuro(k, 5, m); T.poligono(k, [[m, m - 29], [m + 1.8, m - 3], [m + 1.2, m + 9], [m - 1.2, m + 9], [m - 1.8, m - 3]]); k.fill(); T.disco(k, m, m, 3.4); k.fill(); T.disco(k, m, m, 1); k.fillStyle = "#ccc"; k.fill(); }, { sombraAlfa: 0.4 });
  Object.assign(imagenes, { punt: punt.img, punt_s: punt.sombra });
  imagenes.cristal = T.cristal(R, 0.06);
  const calendario = (s) => [
    ...T.xml.giro("dia", "punt", D.x, D.y, 80, "([DAY] - 1) * 11.6129", { sombra: s }),
    ...T.xml.giro("semana", "punt", S.x, S.y, 80, "([DAY_OF_WEEK] - 1) * 51.4286", { sombra: s }),
    ...T.xml.giro("mes", "punt", M.x, M.y, 80, "([MONTH] - 1) * 30", { sombra: s })];
  return {
    ficha: { nombre: "Perpetuo", descripcion: "Calendario completo de los años 40 en esfera salmón: tres agujitas marcan el día de la semana, la fecha y el mes, y la luna asoma en su ventana como está hoy en el cielo.", estilo: "Analógica", acento: "#E5A080" },
    tipo: "ANALOG", comentario: "Calendario perpetuo: semana, fecha y mes por aguja; disco de luna con [MOON_PHASE_POSITION].", imagenes,
    xml: T.xml.soloActiva([...T.xml.giro("luna", "luna", L.x, L.y, 130, "90 - [MOON_PHASE_POSITION] / 29.53 * 180"), T.xml.imagen("esfera", "esfera"), ...calendario("punt_s")])
      + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")]) + T.A.agujas(imagenes, def) + T.A.segundero(imagenes, segundo) + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
  };
});
