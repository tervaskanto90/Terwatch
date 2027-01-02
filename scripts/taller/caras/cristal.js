// Cristal tallado: el fondo de una copa antigua, con estrella y puntas de diamante que largan destellos de colores.
T.cara("cristal", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(44), c = T.lienzo(), g = T.g(c), b = T.lienzo(), q = T.g(b), b2 = T.lienzo(), q2 = T.g(b2);
  const TIN = [[196, 226, 255], [150, 196, 250], [90, 140, 214], [48, 86, 160], [22, 44, 100], [232, 246, 255]], IRIS = ["255,120,150", "255,210,110", "130,255,190", "120,200,255", "200,150,255"];
  g.fillStyle = "#0c1a40"; g.fillRect(0, 0, 450, 450);
  // cada faceta refleja distinto según hacia dónde mira
  let nf = 0; const cara = (P, ang, pr = 0) => { const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length, l = Math.cos(T.rad(ang - 315)), v = Math.max(0, Math.min(1, 0.45 + l * 0.38 + (az() - 0.5) * 0.34 + pr)), i = Math.min(4, Math.floor((1 - v) * 4.99)), A1 = v > 0.86 ? TIN[5] : TIN[i], B1 = TIN[Math.min(4, i + 1)]; T.poligono(g, P); const [x0, y0] = P[0], pf = P[Math.floor(P.length / 2)]; g.fillStyle = T.lineal(g, x0, y0, pf[0], pf[1], [[0, `rgb(${A1})`], [1, `rgb(${B1})`]]); g.fill(); g.strokeStyle = "rgba(228,244,255,.5)"; g.lineWidth = 0.7; g.stroke(); nf++;
    const z = az(); if (z < 0.34) { const k = z < 0.17 ? q : q2, col = IRIS[Math.floor(az() * 5)]; T.poligono(k, P); k.fillStyle = T.lineal(k, x0, y0, pf[0], pf[1], [[0, "rgba(255,255,255,.95)"], [0.45, `rgba(${col},.75)`], [1, `rgba(${col},0)`]]); k.fill(); if (az() < 0.3) { k.save(); k.translate(cx, cy); k.rotate(0.3); for (const r of [0, Math.PI / 2]) { k.rotate(r); const L = 9 + az() * 12; k.fillStyle = T.radial(k, 0, 0, L, [[0, "#fff"], [1, "rgba(255,255,255,0)"]]); T.poligono(k, [[-L, 0], [0, -1.3], [L, 0], [0, 1.3]]); k.fill(); } k.restore(); } } };
  const N = 24, P = (r, a) => T.pol(r, a), pa = 360 / N;
  // estrella central: 24 rayos de dos caras
  for (let i = 0; i < N; i++) { const a = i * pa; cara([P(0, 0), P(62, a), P(104, a + pa / 2)], a + 80); cara([P(0, 0), P(62, a + pa), P(104, a + pa / 2)], a - 70); }
  // cuñas entre los rayos y puntas de diamante en dos vueltas
  for (let i = 0; i < N; i++) { const a = i * pa; cara([P(62, a), P(104, a + pa / 2), P(118, a)], a + 30, 0.06); cara([P(62, a), P(104, a - pa / 2), P(118, a)], a - 30, -0.05); }
  const dia = (r0, r1, a0) => { const m = (r0 + r1) / 2; for (let i = 0; i < N; i++) { const a = a0 + i * pa, ce = P(m, a), e = [P(r0, a), P(m, a + pa / 2), P(r1, a), P(m, a - pa / 2)]; e.forEach((p, j) => cara([ce, p, e[(j + 1) % 4]], a + 135 + j * 90)); } };
  dia(104, 138, pa / 2); dia(121, 155, 0); dia(138, 174, pa / 2);
  // gajos del borde
  for (let i = 0; i < N; i++) { const a = i * pa; cara([P(155, a), P(156, a + pa / 2), P(204, a + pa / 2), P(206, a)], a + 60); cara([P(155, a), P(156, a - pa / 2), P(204, a - pa / 2), P(206, a)], a - 60); }
  g.fillStyle = T.radial(g, C, C, 210, [[0, "rgba(255,255,255,.24)"], [0.3, "rgba(8,20,60,0)"], [0.75, "rgba(8,20,60,.14)"], [1, "rgba(4,10,40,.5)"]], C - 50, C - 60); g.fillRect(0, 0, 450, 450);
  T.B.bisel(g, 205, 225, "acero");
  for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => { const w = i % 3 ? 5 : 8.4, y = 22, L = i % 3 ? 26 : 42, pts = [[C, y], [C + w, y + 9], [C + w * 0.7, y + L], [C, y + L + 7], [C - w * 0.7, y + L], [C - w, y + 9]]; T.conSombra(g, () => { T.poligono(g, pts); g.fillStyle = "#06102c"; g.fill(); }, { blur: 6, dx: 2, dy: 3, color: "rgba(0,4,24,.95)" }); T.poligono(g, pts); g.strokeStyle = "#06102c"; g.lineWidth = 3; g.stroke(); T.poligono(g, pts); g.fillStyle = T.dosCaras(g, "#ffffff", "#8c98b0"); g.fill(); });
  const rec = (l) => { T.recortarDisco(l, 204); return l; }; imagenes.esfera = CL_P.redondo(c); imagenes.brillo = rec(b); imagenes.brillo2 = rec(b2);
  const a = T.lienzo(), k = T.g(a); k.strokeStyle = "rgba(150,205,255,.85)"; k.lineWidth = 1.2; for (let i = 0; i < N; i++) { const t = i * pa; k.beginPath(); k.moveTo(...P(62, t)); k.lineTo(...P(104, t + pa / 2)); k.lineTo(...P(62, t + pa)); k.stroke(); k.beginPath(); k.moveTo(...P(138, t)); k.lineTo(...P(156, t + pa / 2)); k.lineTo(...P(138, t + pa)); k.stroke(); } for (let i = 0; i < 12; i++) T.girado(k, i * 30, () => { const w = i % 3 ? 4 : 7, L = i % 3 ? 22 : 36; T.poligono(k, [[C, 20], [C + w, 29], [C + w * 0.7, 20 + L], [C - w * 0.7, 20 + L], [C - w, 29]]); k.strokeStyle = "#fff"; k.lineWidth = 1.8; k.stroke(); }); imagenes.amb = a;
  const aguja = (L, w, amb) => T.aguja((h) => { const f = (e) => T.poligono(h, [[C, C - L - e * 2], [C + w + e, C - L * 0.66], [C + w * 0.5 + e, C + 30 + e], [C - w * 0.5 - e, C + 30 + e], [C - w - e, C - L * 0.66]]); if (amb) { f(0); h.fillStyle = "#000"; h.fill(); h.strokeStyle = "#fff"; h.lineWidth = 2.5; h.stroke(); return; } f(2.4); h.fillStyle = "#040a20"; h.fill(); f(0); h.fillStyle = T.dosCaras(h, "#fff6d8", "#c08c34"); h.fill(); T.eje(h, 10, { paradas: T.ORO }); }, w * 2 + 10, { sombraAlfa: 1, sombraBlur: 5 }), seg = T.aguja((h) => { h.fillStyle = "#ffdc84"; h.fillRect(C - 1, C - 178, 2, 214); T.disco(h, C, C, 4.6); h.fill(); }, 12, { sombraAlfa: 0.9 });
  // los destellos se prenden y se apagan según cómo esté inclinada la muñeca
  const des = (f) => X.transform("alpha", `150 + sin(([ACCELEROMETER_ANGLE_X] + [ACCELEROMETER_ANGLE_Y]) * 0.16 + ${f}) * 105`);
  return {
    ficha: { nombre: "Cristal tallado", descripcion: "El fondo de una copa antigua, tallado a mano en cientos de facetas. Cuando movés la muñeca, los destellos de colores cambian de lugar.", estilo: "Analógica", temas: ["Retro"], acento: "#7CB8F8" },
    tipo: "ANALOG", comentario: "Facetas con su propia luz; dos juegos de destellos que se turnan con la inclinación.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera"), X.imagen("brillo", "brillo", { extra: des(1) }), X.imagen("brillo2", "brillo2", { extra: des(4.1) })]) + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(104, 9.6), minuto: aguja(168, 8), horaAmb: aguja(104, 9.6, 1), minutoAmb: aguja(168, 8, 1) }) + T.A.segundero(imagenes, seg),
  };
});
