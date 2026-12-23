// Bolsillo: reloj de bolsillo abierto sobre paño verde de escritorio, con la tapa grabada arriba, corona y cadena.
T.cara("bolsillo", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(8), c = T.lienzo(), g = T.g(c), CY = 262, R = 158;
  // ---------- paño ----------
  const im = g.createImageData(450, 450), n = T.B.ruido(4, [4, 2.4], [1, 0.9]), n2 = T.B.ruido(6, [160, 70], [1, 0.5]);
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) { const t = 0.5 + n(x, y) * 0.5 + n2(x, y) * 0.35 - Math.hypot(x - 150, y - 140) / 620, k = (y * 450 + x) * 4; im.data[k] = 26 * t; im.data[k + 1] = 84 * t; im.data[k + 2] = 64 * t; im.data[k + 3] = 255; } g.putImageData(im, 0, 0);
  const oro = (x, y, r) => T.lineal(g, x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, [[0, "#fff6cf"], [0.28, "#e6c067"], [0.5, "#a57828"], [0.72, "#f3d98d"], [1, "#79540f"]]);
  // ---------- tapa abierta, detrás (elipse: está inclinada) ----------
  const TY = 82, RX = 150, RYT = 118, tapa = (m = 0) => { g.beginPath(); g.ellipse(C, TY, RX - m, RYT - m * 0.8, 0, 0, 7); };
  T.conSombra(g, () => { tapa(); g.fillStyle = "#6b4a10"; g.fill(); }, { blur: 24, dx: 10, dy: 16, color: "rgba(0,0,0,.8)" });
  tapa(); g.fillStyle = oro(C, TY, RX); g.fill(); tapa(9); g.fillStyle = T.lineal(g, 90, 0, 360, 200, [[0, "#caa04a"], [0.35, "#f8e6ac"], [0.6, "#b98c36"], [1, "#6f4c10"]]); g.fill();
  g.save(); tapa(9); g.clip(); g.translate(C, TY); g.scale(1, RYT / RX);
  // guilloché en la tapa
  for (let i = 0; i < 72; i++) { g.save(); g.rotate(T.rad(i * 5)); g.strokeStyle = i % 2 ? "rgba(90,55,5,.3)" : "rgba(255,246,205,.4)"; g.lineWidth = 0.9; g.beginPath(); g.arc(66, 0, 66, 0, 7); g.stroke(); g.restore(); }
  g.restore();
  // escudo liso con hojas grabadas a los lados
  const surco = (fn, w = 1.6) => { g.lineCap = "round"; g.save(); g.translate(0.8, 0.9); g.strokeStyle = "rgba(255,248,215,.8)"; g.lineWidth = w; fn(); g.stroke(); g.restore(); g.strokeStyle = "rgba(80,48,4,.85)"; g.lineWidth = w; fn(); g.stroke(); };
  g.fillStyle = "rgba(0,0,0,.28)"; tapa(9); g.save(); g.clip(); g.fillStyle = T.lineal(g, 0, 90, 0, 200, [[0, "rgba(40,20,0,0)"], [1, "rgba(40,20,0,.55)"]]); g.fillRect(0, 0, 450, 450); g.restore();
  // ---------- cadena que baja por la derecha ----------
  const cam = (t) => [330 + Math.sin(t * 3.1) * 92 + t * 6, 26 + t * 420];
  const esl = (x, y, a, de) => { g.save(); g.translate(x, y); g.rotate(a); T.conSombra(g, () => { g.strokeStyle = "#5a3c08"; g.lineWidth = 4.4; g.beginPath(); g.ellipse(0, 0, 9, de ? 5.4 : 1.6, 0, 0, 7); g.stroke(); }, { blur: 5, dx: 2, dy: 4, color: "rgba(0,0,0,.8)" }); g.strokeStyle = T.lineal(g, -6, -6, 6, 6, [[0, "#fff4c4"], [0.5, "#d9ae4c"], [1, "#7d570f"]]); g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 9, de ? 5.4 : 1.6, 0, 0, 7); g.stroke(); g.restore(); };
  for (let i = 0; i <= 33; i++) { const t = i / 33, [x, y] = cam(t), [x2, y2] = cam(t + 0.01); esl(x, y, Math.atan2(y2 - y, x2 - x), i % 2 === 0); }
  // ---------- caja ----------
  T.conSombra(g, () => { T.disco(g, C, CY, R + 14); g.fillStyle = "#000"; g.fill(); }, { blur: 26, dx: 10, dy: 16, color: "rgba(0,0,0,.9)" });
  // bisagra
  T.caja(g, C - 30, CY - R - 20, 60, 15, 5); g.fillStyle = T.lineal(g, 0, CY - R - 20, 0, CY - R - 5, [[0, "#fff3c0"], [0.4, "#d2a546"], [1, "#6d4a0c"]]); g.fill(); g.fillStyle = "rgba(60,35,0,.7)"; for (const x of [-10, 10]) g.fillRect(C + x - 0.8, CY - R - 20, 1.6, 15);
  g.save(); g.translate(0, CY - C); T.B.bisel(g, R, R + 14, "oro"); g.restore();
  // cordoncillo en el borde
  for (let i = 0; i < 150; i++) T.girado(g, i * 2.4, () => { g.fillStyle = i % 2 ? "rgba(70,42,2,.5)" : "rgba(255,248,214,.4)"; g.fillRect(C - 1.4, CY - R - 13.5, 2.8, 4.4); }, C, CY);
  // ---------- esfera de porcelana ----------
  T.disco(g, C, CY, R); g.fillStyle = T.radial(g, C, CY, R, [[0, "#ffffff"], [0.75, "#f7f4ea"], [1, "#d8d1bd"]], C - 40, CY - 50); g.fill();
  g.save(); T.disco(g, C, CY, R); g.clip(); g.shadowColor = "rgba(40,20,0,.7)"; g.shadowBlur = 12; g.shadowOffsetX = 3; g.shadowOffsetY = 5; g.strokeStyle = "#000"; g.lineWidth = 6; T.disco(g, C, CY, R + 3); g.stroke(); g.restore();
  const ROM = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"], tinta = "#16171c";
  const letras = (k, col) => ROM.forEach((s, h) => { if (h === 6) return; T.girado(k, h * 30, () => { k.save(); k.translate(C, CY - 119); k.scale(0.74, 1); T.texto(k, s, 0, 0, { fuente: "playfair600", tam: 38, color: col }); k.restore(); }, C, CY); });
  letras(g, tinta); g.strokeStyle = tinta; g.lineWidth = 1; for (const r of [144, 151]) { T.disco(g, C, CY, r); g.stroke(); }
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = tinta; g.fillRect(C - (i % 5 ? 0.5 : 1.6), CY - 151, i % 5 ? 1 : 3.2, 7); }, C, CY);
  // segundero chico hundido
  const SY = CY + 78, SR = 40; T.disco(g, C, SY, SR); g.save(); g.fillStyle = "#efeadb"; g.fill(); g.clip(); g.shadowColor = "rgba(30,20,0,.6)"; g.shadowBlur = 5; g.shadowOffsetX = 1.5; g.shadowOffsetY = 2; g.lineWidth = 6; g.strokeStyle = "#000"; T.disco(g, C, SY, SR + 3); g.stroke(); g.restore();
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = tinta; g.fillRect(C - (i % 5 ? 0.4 : 0.9), SY - 38, i % 5 ? 0.8 : 1.8, i % 5 ? 4 : 6); }, C, SY);
  for (const [s, a] of [["60", 0], ["15", 90], ["30", 180], ["45", 270]]) { const [x, y] = T.pol(25, a, C, SY); T.texto(g, s, x, y + 0.5, { fuente: "playfair600", tam: 10.5, color: tinta }); }
  // vidrio combado
  g.save(); T.disco(g, C, CY, R); g.clip(); g.fillStyle = T.lineal(g, C - 110, CY - 130, C - 10, CY + 20, [[0, "rgba(255,255,255,.75)"], [1, "rgba(255,255,255,0)"]]); g.beginPath(); g.ellipse(C - 74, CY - 88, 92, 34, -0.75, 0, 7); g.globalAlpha = 0.5; g.fill(); g.restore();
  imagenes.esfera = CL_P.redondo(c);
  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#7a6030"; ga.lineWidth = 1.4; ga.beginPath(); ga.ellipse(C, TY, RX, RYT, 0, Math.PI * 0.86, Math.PI * 2.14); ga.stroke(); ga.strokeStyle = "#a5833f"; T.disco(ga, C, CY, R + 10); ga.stroke(); letras(ga, "#b4ae9c"); T.disco(ga, C, SY, SR - 2); ga.strokeStyle = "#4e4a40"; ga.stroke(); ga.globalCompositeOperation = "destination-in"; T.disco(ga, C, C, 224); ga.fill(); imagenes.esfera_amb = a;
  // agujas de pera; el eje está más abajo del centro: van en un lienzo corrido
  const pera = (largo, w, pin) => T.aguja((k) => { k.fillStyle = pin(k, w * 2); const y = C - largo * 0.7; T.poligono(k, [[C - 1.9, C + 20], [C + 1.9, C + 20], [C + 1.3, y + w], [C - 1.3, y + w]]); k.fill(); k.beginPath(); k.moveTo(C, y - w * 1.9); k.bezierCurveTo(C + w * 0.3, y - w * 0.8, C + w, y - w * 0.4, C + w, y + w * 0.35); k.arc(C, y + w * 0.35, w, 0, Math.PI); k.bezierCurveTo(C - w, y - w * 0.4, C - w * 0.3, y - w * 0.8, C, y - w * 1.9); k.fill(); T.poligono(k, [[C - 1.3, y - w * 1.4], [C + 1.3, y - w * 1.4], [C, C - largo]]); k.fill(); T.disco(k, C, C, 6.5); k.fill(); }, w * 2.4, { sombraAlfa: 0.45, sombraBlur: 2.5 });
  const manos = T.A.agujas(imagenes, { hora: pera(96, 9.5, T.A.azul), minuto: pera(142, 7, T.A.azul), horaAmb: pera(96, 9.5, T.A.claro), minutoAmb: pera(142, 7, T.A.claro) }).replace(/<AnalogClock ([^>]*?)y="(\d+)"/g, (_, p, y) => `<AnalogClock ${p}y="${+y + CY - C}"`);
  const chi = T.chica(84, (k, m) => { k.fillStyle = "#2236a8"; T.poligono(k, [[m - 0.7, m - 35], [m + 0.7, m - 35], [m + 1.5, m + 11], [m - 1.5, m + 11]]); k.fill(); T.disco(k, m, m, 3.4); k.fill(); }); imagenes.chico = chi.img;
  return {
    ficha: { nombre: "Bolsillo", descripcion: "El reloj del abuelo, abierto sobre el escritorio: tapa de oro grabada, cadena, esfera de porcelana y agujas azules con forma de pera.", estilo: "Analógica", acento: "#D9AE4C" },
    tipo: "ANALOG", comentario: "Reloj de bolsillo abierto: el eje va en y=262, por eso las agujas están corridas.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera")]) + X.soloAmbiente([X.imagen("esfera_amb", "esfera_amb")]) + X.vueltaPorMinuto("chico", C, SY, 84, { extra: X.ambiente("alpha", 0) }) + manos,
  };
});
