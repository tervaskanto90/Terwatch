// Porcelana: esmalte blanco con pintura azul cobalto a pincel, como un plato de familia. Peonías al centro y una guarda
// azul con enredadera reservada en blanco.
T.cara("porcelana", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c), az = T.azar(23), n = T.B.ruido(14, [46, 18, 6], [1, 0.7, 0.4]);
  // ---------- loza ----------
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, C, 250, [[0, "#fbfcff"], [0.55, "#f1f5fb"], [0.85, "#d9e2f0"], [1, "#a9b7d0"]], C - 60, C - 70); g.fill();
  // ---------- pintura: va en su propia capa para darle después la mancha del pincel ----------
  const P = T.lienzo(), p = T.g(P), AZ = "#1a3a9c", OS = "#0c1e66";
  T.aro(p, C, C, 150, 212); p.fillStyle = AZ; p.fill("evenodd");
  // enredadera reservada en blanco sobre la guarda
  const rama = (k, col, gr) => { k.strokeStyle = col; k.lineWidth = gr; k.lineCap = "round"; k.beginPath(); for (let a = 0; a <= 360; a += 2) { const [x, y] = T.pol(181 + 15 * Math.sin(T.rad(a * 12 + 90)), a); a ? k.lineTo(x, y) : k.moveTo(x, y); } k.closePath(); k.stroke(); };
  rama(p, "#f4f7fd", 2.6);
  const hojita = (k, x, y, a, l, col) => { k.save(); k.translate(x, y); k.rotate(T.rad(a)); k.beginPath(); k.moveTo(0, 0); k.quadraticCurveTo(l * 0.42, -l * 0.5, 0, -l); k.quadraticCurveTo(-l * 0.42, -l * 0.5, 0, 0); k.closePath(); k.fillStyle = col; k.fill(); k.restore(); };
  for (let i = 0; i < 72; i++) { const a = i * 5 + 2.5, r = 181 + 15 * Math.sin(T.rad(a * 12 + 90)), [x, y] = T.pol(r, a), s = i % 2 ? 1 : -1; hojita(p, x, y, a + (s > 0 ? 38 : 142), 13 + az() * 3, "#f4f7fd"); }
  for (let i = 0; i < 12; i++) { const a = i * 30 + 15; for (const q of [-1, 1]) { const [x, y] = T.pol(181 + 21 * q, a + q * 5); for (let j = 0; j < 5; j++) { const [u, v] = [x + 3.4 * Math.cos(j * 1.2566), y + 3.4 * Math.sin(j * 1.2566)]; T.disco(p, u, v, 2.7); p.fillStyle = "#f4f7fd"; p.fill(); } T.disco(p, x, y, 1.7); p.fillStyle = AZ; p.fill(); } }
  // filetes y puntilla
  p.strokeStyle = OS; for (const [r, w] of [[150, 2.4], [212, 2.4], [144.5, 1], [217, 1]]) { p.lineWidth = w; T.disco(p, C, C, r); p.stroke(); }
  for (let i = 0; i < 72; i++) T.girado(p, i * 5, () => { p.beginPath(); p.arc(C, C - 144.5, 5.6, 0.15, Math.PI - 0.15); p.strokeStyle = AZ; p.lineWidth = 1.2; p.stroke(); T.disco(p, C, C - 135.4, 1.1); p.fillStyle = AZ; p.fill(); });
  // ---------- peonías ----------
  const petalo = (k, r, ancho, oscuro) => { // apunta a las 12 desde (0,0)
    k.beginPath(); k.moveTo(0, 0); k.bezierCurveTo(-ancho, -r * 0.3, -ancho * 1.05, -r * 0.9, -ancho * 0.5, -r * 0.96); k.quadraticCurveTo(-ancho * 0.25, -r * 1.06, 0, -r * 0.93); k.quadraticCurveTo(ancho * 0.25, -r * 1.06, ancho * 0.5, -r * 0.96); k.bezierCurveTo(ancho * 1.05, -r * 0.9, ancho, -r * 0.3, 0, 0); k.closePath();
    k.fillStyle = "#f7f9fe"; k.fill(); k.fillStyle = T.lineal(k, 0, 0, 0, -r, [[0, `rgba(16,40,130,${oscuro})`], [0.45, `rgba(40,80,190,${oscuro * 0.62})`], [0.86, "rgba(120,155,230,.12)"], [1, "rgba(60,100,200,.4)"]]); k.fill(); k.strokeStyle = AZ; k.lineWidth = 1.05; k.stroke();
    k.save(); k.clip(); k.strokeStyle = "rgba(20,50,150,.4)"; k.lineWidth = 0.6; for (let i = -3; i <= 3; i++) { k.beginPath(); k.moveTo(0, 0); k.quadraticCurveTo(i * ancho * 0.2, -r * 0.4, i * ancho * 0.24, -r * (0.82 - Math.abs(i) * 0.05)); k.stroke(); } k.restore();
  };
  const peonia = (x, y, R, giro) => { p.save(); p.translate(x, y); for (const [f, m, o, w] of [[1, 9, 0.55, 0.42], [0.78, 8, 0.75, 0.4], [0.56, 7, 0.9, 0.38], [0.36, 5, 1, 0.4]]) for (let i = 0; i < m; i++) { p.save(); p.rotate(T.rad(giro + (i * 360) / m + f * 57)); petalo(p, R * f * (0.94 + az() * 0.12), R * f * w, o); p.restore(); } for (let i = 0; i < 16; i++) { const a = az() * 6.28, d = az() * R * 0.13; T.disco(p, Math.cos(a) * d, Math.sin(a) * d, 1.3); p.fillStyle = i % 3 ? OS : "#fff"; p.fill(); } p.restore(); };
  const hoja = (x, y, a, l) => { p.save(); p.translate(x, y); p.rotate(T.rad(a)); const w = l * 0.27; for (const s of [-1, 1]) { p.beginPath(); p.moveTo(0, 0); p.bezierCurveTo(s * w * 1.3, -l * 0.25, s * w * 1.1, -l * 0.7, 0, -l); p.closePath(); p.fillStyle = s < 0 ? "rgba(26,58,156,.95)" : "rgba(70,110,205,.75)"; p.fill(); } p.strokeStyle = "#eef3fc"; p.lineWidth = 0.9; p.beginPath(); p.moveTo(0, 0); p.lineTo(0, -l * 0.94); for (let i = 1; i < 6; i++) for (const s of [-1, 1]) { p.moveTo(0, -l * 0.15 * i); p.lineTo(s * w * 0.72, -l * (0.15 * i + 0.13)); } p.stroke(); p.restore(); };
  const tallo = (pts) => { p.strokeStyle = OS; p.lineCap = "round"; p.lineWidth = 2.6; p.beginPath(); p.moveTo(...pts[0]); p.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); p.stroke(); };
  tallo([[150, 330], [180, 300], [170, 250], [190, 206]]); tallo([[190, 296], [240, 300], [275, 280], [282, 262]]); tallo([[176, 268], [130, 262], [112, 240], [118, 214]]); tallo([[240, 170], [270, 140], [300, 136], [322, 158]]);
  for (const [x, y, a, l] of [[176, 268, -120, 50], [182, 292, 100, 46], [214, 298, 160, 44], [252, 292, 122, 52], [170, 312, -150, 42], [140, 262, -160, 42], [128, 250, -88, 38], [236, 172, -8, 52], [262, 150, 12, 40], [292, 138, 60, 46], [306, 142, 150, 34], [160, 170, -52, 54], [170, 160, -18, 46], [300, 232, 62, 48], [306, 262, 104, 46]]) hoja(x, y, a, l);
  peonia(196, 206, 58, 10); peonia(276, 254, 45, 40); peonia(120, 208, 24, 0);
  // pimpollo y mariposa
  p.save(); p.translate(322, 164); p.rotate(T.rad(150)); petalo(p, 26, 9, 0.9); p.rotate(-0.4); petalo(p, 24, 8, 0.8); p.rotate(0.8); petalo(p, 24, 8, 0.7); p.restore();
  p.save(); p.translate(254, 112); p.rotate(-0.35); for (const s of [-1, 1]) { p.save(); p.scale(s, 1); p.beginPath(); p.moveTo(0, 0); p.bezierCurveTo(8, -20, 27, -20, 23, -5); p.bezierCurveTo(21, 2, 8, 3, 0, 0); p.closePath(); p.fillStyle = "rgba(60,100,205,.75)"; p.fill(); p.strokeStyle = OS; p.lineWidth = 1.2; p.stroke(); p.beginPath(); p.moveTo(0, 0); p.bezierCurveTo(10, 3, 18, 8, 13, 16); p.bezierCurveTo(8, 18, 2, 8, 0, 0); p.fillStyle = "rgba(26,58,156,.9)"; p.fill(); p.stroke(); T.disco(p, 16, -8, 2.6); p.fillStyle = "#f4f7fd"; p.fill(); p.beginPath(); p.moveTo(0, -4); p.quadraticCurveTo(3, -14, 8, -18); p.stroke(); p.restore(); } p.fillStyle = OS; p.beginPath(); p.ellipse(0, 1, 1.9, 8, 0, 0, 7); p.fill(); p.restore();
  // medallones de las horas
  for (let i = 0; i < 12; i++) { const [x, y] = T.pol(181, i * 30); T.disco(p, x, y, 25); p.fillStyle = OS; p.fill(); T.disco(p, x, y, 23); p.fillStyle = "#f6f8fd"; p.fill(); p.strokeStyle = AZ; p.lineWidth = 1; T.disco(p, x, y, 20.2); p.stroke(); T.texto(p, String(i || 12), x, y + 1.5, { fuente: "playfair600", tam: 25, color: OS }); }
  // mancha del cobalto: más cargado o más aguado según el ruido, con el borde un poco corrido
  const im = p.getImageData(0, 0, 450, 450), d = im.data; for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) { const k = (y * 450 + x) * 4; if (!d[k + 3]) continue; const osc = 1 - (d[k] + d[k + 1]) / 510, t = (n(x, y) - 0.5) * 1.5 * osc; d[k] = d[k] + (t > 0 ? (96 - d[k] * 0.3) * t : d[k] * t * 0.8); d[k + 1] = d[k + 1] + (t > 0 ? (110 - d[k + 1] * 0.3) * t : d[k + 1] * t * 0.8); d[k + 2] = d[k + 2] + (t > 0 ? 50 * t : 70 * t); } p.putImageData(im, 0, 0);
  g.save(); g.filter = "blur(2.4px)"; g.globalAlpha = 0.25; g.drawImage(P, 1, 1); g.restore(); g.drawImage(P, 0, 0);
  // filo de oro gastado y brillo del esmalte
  T.aro(g, C, C, 218, 225); g.fillStyle = T.conico(g, C, C, -45, [[0, "#fff2c0"], [0.15, "#d9b45a"], [0.35, "#7c5a1c"], [0.5, "#f0d48c"], [0.7, "#8c6822"], [0.9, "#e4c26c"], [1, "#fff2c0"]]); g.fill("evenodd");
  g.save(); T.disco(g, C, C, 218); g.clip(); g.filter = "blur(9px)"; g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.arc(C, C, 203, T.rad(200), T.rad(246)); g.stroke(); g.filter = "blur(14px)"; g.strokeStyle = "rgba(20,30,80,.35)"; g.lineWidth = 16; g.beginPath(); g.arc(C, C, 218, T.rad(0), T.rad(95)); g.stroke(); g.restore();
  imagenes.esfera = CL_P.redondo(c);
  // ---------- ambiente: sólo el contorno ----------
  const a = T.lienzo(), k = T.g(a); k.strokeStyle = "#3558b8"; k.lineWidth = 1.2; T.disco(k, C, C, 212); k.stroke(); T.disco(k, C, C, 150); k.stroke(); rama(k, "#24408c", 1.2); for (let i = 0; i < 12; i++) { const [x, y] = T.pol(181, i * 30); T.disco(k, x, y, 23); k.fillStyle = "#000"; k.fill(); k.strokeStyle = "#5578d8"; k.stroke(); T.texto(k, String(i || 12), x, y + 1.5, { fuente: "playfair600", tam: 24, color: "#aebfee" }); }
  k.strokeStyle = "#2f50a8"; for (const [x, y, R, m] of [[196, 206, 56, 9], [276, 254, 43, 9]]) for (const f of [1, 0.6]) for (let i = 0; i < m; i++) { k.save(); k.translate(x, y); k.rotate((i / m) * 6.2832 + f); k.beginPath(); k.arc(0, -R * f * 0.74, R * f * 0.27, Math.PI, 0); k.stroke(); k.restore(); } imagenes.amb = a;
  // ---------- agujas de oro con filo oscuro: hoja calada ----------
  const aguja = (largo, w, amb) => T.aguja((q) => {
    const forma = (e) => { q.beginPath(); q.moveTo(C, C - largo - e * 2); q.quadraticCurveTo(C + w * 0.62 + e, C - largo + w * 1.5, C + 2.6 + e, C - largo + w * 2.5); q.lineTo(C + 3.6 + e, C + 26 + e); q.lineTo(C - 3.6 - e, C + 26 + e); q.lineTo(C - 2.6 - e, C - largo + w * 2.5); q.quadraticCurveTo(C - w * 0.62 - e, C - largo + w * 1.5, C, C - largo - e * 2); q.closePath(); };
    if (amb) { forma(0); q.fillStyle = "#f0dca0"; q.fill(); return; }
    forma(2); q.fillStyle = "#2c1c04"; q.fill(); forma(0); q.fillStyle = T.dosCaras(q, "#ffe9a8", "#b07c1e"); q.fill(); T.eje(q, 11, { paradas: T.ORO });
  }, w + 12, { sombraAlfa: 0.55 });
  const seg = T.aguja((q) => { q.fillStyle = "#c22a22"; q.fillRect(C - 1.1, C - 146, 2.2, 186); T.disco(q, C, C + 32, 5); q.fill(); T.disco(q, C, C, 5); q.fill(); T.disco(q, C, C, 2); q.fillStyle = "#ffe9a8"; q.fill(); }, 12);
  return {
    ficha: { nombre: "Porcelana", descripcion: "Un plato de porcelana pintado a mano en azul cobalto: peonías, una mariposa y una guarda de enredaderas con las horas en medallones. Filo y agujas de oro.", estilo: "Analógica", acento: "#3F66D8" },
    tipo: "ANALOG", comentario: "Porcelana azul y blanca pintada a pincel; horas en medallones.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera")]) + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(96, 24), minuto: aguja(150, 20), horaAmb: aguja(96, 18, 1), minutoAmb: aguja(150, 14, 1) }) + T.A.segundero(imagenes, seg),
  };
});
