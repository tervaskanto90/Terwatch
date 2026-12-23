// Borravino: esmalte rojo translúcido sobre guilloché de ondas (flinqué). El grabado se ve a través del color.
T.cara("borravino", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c), R = 184;
  // ---------- grabado: ondas que se entrelazan alrededor del centro, con luz por pendiente ----------
  const im = g.createImageData(450, 450), alt = (x, y) => { const dx = x - C, dy = y - C, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (r < 58) return Math.sin(r * 1.35 + 0.8 * Math.cos(a * 24)) * 0.8; const amp = 5 + r * 0.035; return Math.sin((r + amp * Math.sin(a * 24 + r * 0.055)) * 0.92) + 0.35 * Math.sin((r - amp * Math.sin(a * 24 + r * 0.055)) * 0.46); };
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    const dx = x - C, dy = y - C, r = Math.hypot(dx, dy); if (r > R + 1) continue;
    const gx = alt(x + 0.6, y) - alt(x - 0.6, y), gy = alt(x, y + 0.6) - alt(x, y - 0.6), l = -(gx + gy) * 0.36, A = Math.atan2(dy, dx), rayo = 0.5 + 0.5 * Math.cos((A + 2.2) * 2) ** 3, b = Math.max(0, Math.min(1, 0.36 + l * (0.6 + rayo * 0.5) + rayo * 0.13 - (r / R) ** 4 * 0.24)), k = (y * 450 + x) * 4;
    im.data[k] = 34 + 208 * b ** 0.9; im.data[k + 1] = 2 + 92 * b ** 2.3; im.data[k + 2] = 12 + 98 * b ** 1.9; im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  // charco de esmalte: más oscuro en el borde, brillo de vidrio arriba
  g.save(); T.disco(g, C, C, R); g.clip(); g.fillStyle = T.radial(g, C, C, R, [[0, "rgba(40,0,10,0)"], [0.82, "rgba(40,0,10,.05)"], [1, "rgba(24,0,6,.8)"]]); g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.lineal(g, 90, 50, 210, 260, [[0, "rgba(255,225,225,.34)"], [1, "rgba(255,220,220,0)"]]); g.beginPath(); g.ellipse(158, 130, 128, 76, -0.72, 0, 7); g.fill(); g.restore();
  // ---------- aro de esmalte marfil con números de cartucho ----------
  T.aro(g, C, C, R, 213); g.fillStyle = T.lineal(g, 60, 60, 390, 390, [[0, "#fffaf0"], [0.5, "#f1e6d2"], [1, "#cdbb9d"]]); g.fill("evenodd");
  const ROM = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  ROM.forEach((s, h) => { const ab = h > 3 && h < 9; T.textoArco(g, s, 196.5, h * 30, { fuente: "playfair600", tam: 23, color: "#4a0d1c", abajo: ab }); });
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = i % 5 ? "#7a2a3a" : "#b8862f"; if (i % 5) g.fillRect(C - 0.6, C - 212, 1.2, 4.5); else { T.disco(g, C, C - 209.5, 2.3); g.fill(); } });
  for (const r of [R, 213.5]) { g.strokeStyle = "rgba(40,10,0,.5)"; g.lineWidth = 4; T.disco(g, C + 0.8, C + 1.2, r); g.stroke(); g.strokeStyle = T.lineal(g, 70, 70, 380, 380, [[0, "#fff6cf"], [0.45, "#d4a844"], [0.7, "#8f6719"], [1, "#f4dc92"]]); g.lineWidth = 2.6; T.disco(g, C, C, r); g.stroke(); }
  T.B.bisel(g, 214, 225, "oro"); imagenes.esfera = c;
  // florón de oro en el centro
  const flo = (k, col, col2) => { for (let i = 0; i < 12; i++) T.girado(k, i * 30, () => { k.beginPath(); k.moveTo(C, C - 8); k.bezierCurveTo(C - 8, C - 20, C - 5, C - (i % 2 ? 27 : 36), C, C - (i % 2 ? 30 : 40)); k.bezierCurveTo(C + 5, C - (i % 2 ? 27 : 36), C + 8, C - 20, C, C - 8); k.fillStyle = col; if (col2) { k.strokeStyle = col2; k.lineWidth = 0.9; k.fill(); } k.stroke(); }); };
  T.conSombra(g, () => { g.strokeStyle = "#5a3c08"; g.lineWidth = 1; flo(g, "#8f6719"); }, { blur: 3, dx: 1, dy: 2 }); flo(g, T.radial(g, C - 6, C - 8, 44, [[0, "#fff6cf"], [0.5, "#e3bb58"], [1, "#a87a26"]]), "#6d4a0e");
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#7c2438"; ga.lineWidth = 1; for (const s of [1, -1]) for (let k = 0; k < 2; k++) { ga.beginPath(); for (let i = 0; i <= 720; i++) { const q = (i / 720) * 360, r = 158 - k * 22 + s * 8 * Math.sin(T.rad(q * 24)); ga.lineTo(...T.pol(r, q)); } ga.stroke(); }
  ROM.forEach((s, h) => T.textoArco(ga, s, 196.5, h * 30, { fuente: "playfair600", tam: 22, color: "#c9b48c", abajo: h > 3 && h < 9 })); imagenes.esfera_amb = a;
  const oro = (k, w) => T.lineal(k, C - w / 2, 0, C + w / 2, 0, [[0, "#fff8d8"], [0.45, "#e2ba56"], [1, "#8a6218"]]), cl = () => "#f0dca4", o = { sombraAlfa: 0.7 };
  // agujas Luis XV: caladas, con volutas
  const luis = (largo, s, pin) => T.aguja((k) => { k.fillStyle = pin(k, 26 * s); k.strokeStyle = pin(k, 26 * s); k.lineCap = "round"; const y0 = C - largo * 0.52; T.poligono(k, [[C - 2.6, C + 8], [C + 2.6, C + 8], [C + 1.8, y0 + 16 * s], [C - 1.8, y0 + 16 * s]]); k.fill(); k.lineWidth = 3.2 * s; for (const d of [-1, 1]) { k.beginPath(); k.moveTo(C, y0 + 22 * s); k.bezierCurveTo(C + d * 20 * s, y0 + 12 * s, C + d * 15 * s, y0 - 14 * s, C, y0 - 26 * s); k.stroke(); k.lineWidth = 2.4 * s; k.beginPath(); k.arc(C + d * 6 * s, y0 + 3 * s, 4.4 * s, 0, 5); k.stroke(); k.lineWidth = 3.2 * s; } k.beginPath(); k.moveTo(C - 3.6 * s, y0 - 23 * s); k.quadraticCurveTo(C - 1, C - largo * 0.86, C, C - largo); k.quadraticCurveTo(C + 1, C - largo * 0.86, C + 3.6 * s, y0 - 23 * s); k.closePath(); k.fill(); T.disco(k, C, C, 8.5); k.fill(); }, 36 * s, o);
  const seg = T.aguja((k) => { k.fillStyle = "#fff0c0"; k.fillRect(C - 0.8, C - 180, 1.6, 215); T.disco(k, C, C + 30, 4.5); k.fill(); T.disco(k, C, C, 4.6); k.fill(); T.disco(k, C, C, 1.8); k.fillStyle = "#5a1020"; k.fill(); }, 12);
  return {
    ficha: { nombre: "Borravino", descripcion: "Esmalte color vino sobre metal grabado: las ondas se ven a través del vidrio y brillan según la luz. Aro marfil con números romanos y agujas de salón francés.", estilo: "Analógica", acento: "#B3213F" },
    tipo: "ANALOG", comentario: "Esmalte translúcido sobre guilloché calculado, aro marfil y agujas Luis XV.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera")]) + X.soloAmbiente([X.imagen("esfera_amb", "esfera_amb")]) + T.A.agujas(imagenes, { hora: luis(118, 1, oro), minuto: luis(176, 0.86, oro), horaAmb: luis(118, 1, cl), minutoAmb: luis(176, 0.86, cl) }) + T.A.segundero(imagenes, seg),
  };
});
