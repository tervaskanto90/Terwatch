// Pavo real: esfera de plumas pegadas una por una. Tres vueltas de ojos tornasolados que apuntan a las horas.
T.cara("pavorreal", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c), az = T.azar(33);
  g.fillStyle = T.radial(g, C, C, 214, [[0, "#04222c"], [0.6, "#063a3c"], [1, "#021316"]]); g.fillRect(0, 0, 450, 450);
  // una pluma dibujada hacia las 12: barbas finas que se abren desde el raquis y el ojo en la punta
  const pluma = (R, s, tinte) => {
    const barbas = (y0, y1, largo, n, cols, gr) => { for (let i = 0; i < n; i++) { const t = i / n, y = y0 + (y1 - y0) * t, l = largo * (0.35 + 0.65 * Math.sin(Math.PI * (0.18 + t * 0.7))) * (0.86 + az() * 0.2), alza = l * (0.75 + 0.35 * t); for (const q of [-1, 1]) { g.strokeStyle = cols[Math.floor(az() * cols.length)]; g.lineWidth = gr * (0.7 + az() * 0.6); g.beginPath(); g.moveTo(C, y); g.quadraticCurveTo(C + q * l * 0.55, y - alza * 0.25, C + q * l, y - alza); g.stroke(); } } };
    const yo = C - R;
    g.save(); g.shadowColor = "rgba(0,10,12,.85)"; g.shadowBlur = 7; g.shadowOffsetX = 2; g.shadowOffsetY = 3; g.fillStyle = "rgba(4,46,44,.92)"; g.beginPath(); g.ellipse(C, yo + 6 * s, 25 * s, 36 * s, 0, 0, 7); g.fill(); g.restore();
    barbas(yo + 62 * s, yo - 8 * s, 27 * s, Math.round(80 * s), tinte, 1); 
    g.strokeStyle = "#e9d79a"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(C, yo + 66 * s); g.lineTo(C, yo); g.stroke();
    // ojo: anillos de oro, bronce, turquesa y azul noche con forma de corazón
    const ojo = (w, h, dy, f) => { g.beginPath(); g.moveTo(C, yo + dy + h); g.bezierCurveTo(C + w * 1.25, yo + dy + h * 0.55, C + w * 1.05, yo + dy - h, C, yo + dy - h); g.bezierCurveTo(C - w * 1.05, yo + dy - h, C - w * 1.25, yo + dy + h * 0.55, C, yo + dy + h); g.closePath(); g.fillStyle = f; g.fill(); };
    const LG = (a, b, w) => T.lineal(g, C - w, yo - w, C + w, yo + w, [[0, a], [1, b]]);
    ojo(20 * s, 25 * s, 0, LG("#d8e86a", "#4c8a2c", 20 * s)); ojo(17.5 * s, 22 * s, 0.4 * s, LG("#ffdf80", "#b06a1c", 18 * s)); ojo(14.4 * s, 18 * s, 1 * s, LG("#e08a3a", "#7a3410", 15 * s)); ojo(11.6 * s, 14.4 * s, 1.6 * s, LG("#6af4ea", "#0a86a4", 12 * s));
    g.beginPath(); const h0 = 10 * s, w0 = 8.8 * s, y1 = yo + 2.4 * s; g.moveTo(C, y1 + h0); g.bezierCurveTo(C + w0 * 1.3, y1 + h0 * 0.4, C + w0 * 1.1, y1 - h0 * 1.1, C, y1 - h0 * 0.5); g.bezierCurveTo(C - w0 * 1.1, y1 - h0 * 1.1, C - w0 * 1.3, y1 + h0 * 0.4, C, y1 + h0); g.fillStyle = T.radial(g, C, y1, h0 * 1.2, [[0, "#3a3ae0"], [0.6, "#1a1470"], [1, "#0a0630"]], C - 2 * s, y1 - 3 * s); g.fill();
    // hebras finas por encima: textura de pluma
    g.save(); g.beginPath(); g.ellipse(C, yo, 20 * s, 25 * s, 0, 0, 7); g.clip(); for (let i = 0; i < 60; i++) { const a = -Math.PI * (0.04 + 0.92 * (i / 59)), r = 27 * s; g.strokeStyle = i % 2 ? "rgba(255,255,230,.16)" : "rgba(0,20,20,.2)"; g.lineWidth = 0.7; g.beginPath(); g.moveTo(C, yo + 22 * s); g.quadraticCurveTo(C + Math.cos(a) * r * 0.7, yo + 8 * s, C + Math.cos(a) * r, yo + Math.sin(a) * r); g.stroke(); } g.restore();
  };
  const V1 = ["#0f8a6a", "#2fb87a", "#a7c84a", "#0a6a70", "#e0c25a", "#14a08c"], V2 = ["#0a7a8c", "#18a8a8", "#5cc88a", "#0a5a80", "#cdb850"], V3 = ["#1a60b8", "#1488b0", "#2fb0a0", "#143c90"];
  for (let i = 0; i < 12; i++) T.girado(g, i * 30 + 15, () => pluma(178, 1, V1));
  for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => pluma(150, 1, V1));
  for (let i = 0; i < 12; i++) T.girado(g, i * 30 + 15, () => pluma(106, 0.8, V2));
  for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => pluma(68, 0.62, V3));
  for (let i = 0; i < 9; i++) T.girado(g, i * 40, () => pluma(30, 0.42, V3));
  // brillo de seda y viñeta
  g.save(); T.disco(g, C, C, 206); g.clip(); g.globalCompositeOperation = "soft-light"; g.fillStyle = T.conico(g, C, C, -45, [[0, "rgba(255,255,255,.7)"], [0.15, "rgba(255,255,255,0)"], [0.3, "rgba(0,0,0,.5)"], [0.5, "rgba(255,255,255,.4)"], [0.7, "rgba(0,0,0,.5)"], [0.88, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,.7)"]]); g.fillRect(0, 0, 450, 450); g.restore();
  g.fillStyle = T.radial(g, C, C, 210, [[0.7, "rgba(0,0,0,0)"], [1, "rgba(0,12,14,.7)"]]); g.fillRect(0, 0, 450, 450);
  // horas: gemas en engaste de oro, y riel de minutos
  T.aro(g, C, C, 199, 214); g.fillStyle = "#03181c"; g.fill("evenodd"); g.strokeStyle = "#d8b45a"; g.lineWidth = 1.4; T.disco(g, C, C, 199); g.stroke();
  for (let i = 0; i < 60; i++) if (i % 5) T.girado(g, i * 6, () => { g.fillStyle = "#e4c878"; g.fillRect(C - 0.7, C - 210.5, 1.4, 7); });
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => { const l = h % 3 ? 17 : 26, w = h % 3 ? 8 : 11; T.conSombra(g, () => { T.poligono(g, [[C, C - 212], [C + w, C - 212 + l * 0.42], [C, C - 212 + l], [C - w, C - 212 + l * 0.42]]); g.fillStyle = "#6a4a10"; g.fill(); }, { blur: 4, dx: 1.5, dy: 2.5 });
    const y0 = C - 212, ym = y0 + l * 0.42; for (const [p, col] of [[[[C, y0], [C, ym], [C - w, ym]], "#fff6cc"], [[[C, y0], [C, ym], [C + w, ym]], "#e2bc5a"], [[[C, y0 + l], [C, ym], [C - w, ym]], "#c8983a"], [[[C, y0 + l], [C, ym], [C + w, ym]], "#80590f"]]) { T.poligono(g, p); g.fillStyle = col; g.fill(); } });
  T.B.bisel(g, 213, 225, "oro"); imagenes.esfera = c;
  // ambiente: el contorno de los ojos
  const a = T.lienzo(), k = T.g(a); for (let i = 0; i < 12; i++) T.girado(k, i * 30, () => { k.lineWidth = 1.3; k.strokeStyle = "#1c8a80"; k.beginPath(); k.ellipse(C, C - 150, 17, 23, 0, 0, 7); k.stroke(); k.strokeStyle = "#b08a30"; k.beginPath(); k.ellipse(C, C - 149, 10, 13, 0, 0, 7); k.stroke(); k.strokeStyle = "#1c6a70"; k.beginPath(); k.moveTo(C, C - 127); k.lineTo(C, C - 60); k.stroke(); k.fillStyle = "#c9a548"; T.poligono(k, [[C, C - 212], [C + 5, C - 203], [C, C - 190], [C - 5, C - 203]]); k.fill(); }); imagenes.amb = a;
  const aguja = (largo, w, amb) => T.aguja((q) => { const p = (e) => T.poligono(q, [[C, C - largo - e * 2.4], [C + w / 2 + e, C - largo * 0.2], [C + w * 0.24 + e, C + 28 + e], [C - w * 0.24 - e, C + 28 + e], [C - w / 2 - e, C - largo * 0.2]]); if (amb) { p(0); q.fillStyle = "#f0dca0"; q.fill(); return; } p(2); q.fillStyle = "#1c1204"; q.fill(); p(0); q.fillStyle = T.dosCaras(q, "#fffbe6", "#d9a83c"); q.fill(); T.eje(q, 9, { paradas: T.ORO }); }, w + 8, { sombraAlfa: 0.85, sombraBlur: 4 });
  const seg = T.aguja((q) => { q.fillStyle = "#1c1204"; q.fillRect(C - 1.8, C - 196, 3.6, 236); q.fillStyle = "#ffffff"; q.fillRect(C - 0.8, C - 195, 1.6, 234); T.disco(q, C, C, 4.2); q.fill(); }, 10);
  return {
    ficha: { nombre: "Pavo real", descripcion: "Plumas de pavo real acomodadas a mano, vuelta sobre vuelta, con sus ojos azules apuntando a cada hora. Oro en el borde y agujas bien claras.", estilo: "Analógica", acento: "#12908A" },
    tipo: "ANALOG", comentario: "Plumas dibujadas barba por barba en cinco vueltas; horas de oro facetado.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera")]) + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(114, 19), minuto: aguja(176, 14), horaAmb: aguja(114, 14, 1), minutoAmb: aguja(176, 9, 1) }) + T.A.segundero(imagenes, seg),
  };
});
