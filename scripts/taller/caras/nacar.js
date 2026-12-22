// Nácar: esfera de madreperla con irisaciones calculadas y una rama de ciruelo en flor pintada en miniatura.
// Bisel engastado con brillantes; doce brillantes marcan las horas.
T.cara("nacar", () => {
  const C = T.C, imagenes = {}, R = 196;
  const c = T.lienzo(), g = T.g(c);
  // ---------- madreperla: el color sale del ángulo de las capas (ruido estirado) ----------
  const im = g.createImageData(450, 450), n1 = T.B.ruido(5, [120, 60, 30, 12], [1, 0.6, 0.35, 0.14]), n2 = T.B.ruido(9, [150, 70, 26, 9], [1, 0.5, 0.3, 0.12]), n3 = T.B.ruido(14, [40, 14, 6], [1, 0.6, 0.4]);
  const PAL = [[246, 214, 226], [226, 222, 246], [204, 232, 246], [206, 242, 230], [240, 244, 218], [252, 230, 214], [246, 214, 226]];
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    const u = x * 0.8 + y * 0.6, v = -x * 0.6 + y * 0.8 + 270, a = n1(u * 0.7, v * 0.7), b = n2(x, y);
    const t = (((a * 2.6 + b * 1.4 + (x - y) / 900) % 1) + 1) % 1 * 6, i = Math.floor(t), f = t - i, p = PAL[i], q = PAL[i + 1];
    const capa = Math.sin((a * 9 + b * 4) * 6.283) * 5 + (n3(x, y) - 0.5) * 16, d = Math.hypot(x - 170, y - 150) / 300, luz = 12 - d * 34, k = (y * 450 + x) * 4;
    for (let j = 0; j < 3; j++) im.data[k + j] = Math.max(0, Math.min(255, p[j] * (1 - f) + q[j] * f + capa + luz));
    im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  T.recortarDisco(c, R);
  // ---------- rama y flores ----------
  const az = T.azar(31), m = g;
  const rama = (pts, w0, w1) => {
    const [a, b, d, e] = pts, N = 40, en = (t) => { const s = 1 - t; return [0, 1].map((k) => s * s * s * a[k] + 3 * s * s * t * b[k] + 3 * s * t * t * d[k] + t * t * t * e[k]); };
    for (const [dx, dy, col, f] of [[2.4, 3.4, "rgba(70,50,70,.22)", 1.1], [0, 0, "#3a2420", 1], [-0.7, -0.8, "#8a5f4c", 0.42]]) {
      let ant = en(0); for (let i = 1; i <= N; i++) { const t = i / N, p = en(t); m.strokeStyle = col; m.lineCap = "round"; m.lineWidth = (w0 + (w1 - w0) * t) * f * (1 + Math.sin(i * 1.7) * 0.1); m.beginPath(); m.moveTo(ant[0] + dx, ant[1] + dy); m.lineTo(p[0] + dx, p[1] + dy); m.stroke(); ant = p; }
    }
  };
  m.save(); T.disco(m, C, C, R - 1); m.clip();
  rama([[36, 318], [110, 330], [150, 268], [214, 292]], 9, 5.5); rama([[214, 292], [262, 306], [290, 262], [352, 268]], 5.5, 1.6);
  rama([[132, 300], [150, 250], [118, 220], [146, 172]], 5, 1.4); rama([[250, 293], [282, 318], [300, 330], [340, 332]], 3.6, 1.2); rama([[138, 212], [112, 192], [104, 176], [92, 162]], 2.6, 1); rama([[196, 286], [204, 320], [226, 340], [236, 366]], 3.4, 1.2); rama([[304, 274], [320, 246], [332, 240], [344, 222]], 2.4, 0.9);
  const petalo = (x, y, r, a, col) => {
    m.save(); m.translate(x, y); m.rotate(a); m.beginPath(); m.moveTo(0, 0); m.bezierCurveTo(-r * 0.75, -r * 0.3, -r * 0.62, -r * 1.08, -r * 0.1, -r * 0.98); m.quadraticCurveTo(0, -r * 0.86, r * 0.1, -r * 0.98); m.bezierCurveTo(r * 0.62, -r * 1.08, r * 0.75, -r * 0.3, 0, 0);
    m.fillStyle = T.lineal(m, 0, 0, 0, -r, [[0, col[0]], [0.45, col[1]], [1, col[2]]]); m.fill(); m.strokeStyle = col[3]; m.lineWidth = 0.6; m.stroke();
    m.strokeStyle = "rgba(180,40,80,.22)"; m.lineWidth = 0.5; for (const s of [-0.22, 0, 0.22]) { m.beginPath(); m.moveTo(0, -r * 0.2); m.quadraticCurveTo(s * r, -r * 0.5, s * r * 1.3, -r * 0.8); m.stroke(); }
    m.restore();
  };
  const ROSA = ["#c22e5c", "#f08aa8", "#ffe3ea", "rgba(170,40,80,.5)"], BLANCA = ["#e88aa4", "#ffeef2", "#ffffff", "rgba(190,90,120,.45)"];
  const flor = (x, y, r, giro, col) => {
    m.save(); m.fillStyle = "rgba(80,40,70,.22)"; m.filter = "blur(2px)"; T.disco(m, x + 3, y + 4, r * 0.86); m.fill(); m.restore();
    for (let i = 0; i < 5; i++) petalo(x, y, r, T.rad(giro + i * 72), col);
    for (let i = 0; i < 13; i++) { const a = i * 27.7 + giro, l = r * (0.3 + az() * 0.2), [px, py] = T.pol(l, a, x, y); m.strokeStyle = "#a81f48"; m.lineWidth = 0.6; m.beginPath(); m.moveTo(x, y); m.lineTo(px, py); m.stroke(); m.fillStyle = "#ffd257"; T.disco(m, px, py, 1.15); m.fill(); }
    m.fillStyle = "#c9a13a"; T.disco(m, x, y, 1.8); m.fill();
  };
  const boton = (x, y, r, a) => { m.fillStyle = "#6b2a35"; T.disco(m, x, y + r * 0.5, r * 0.7); m.fill(); petalo(x - r * 0.2, y + r * 0.5, r * 1.5, a - 0.3, ROSA); petalo(x + r * 0.2, y + r * 0.5, r * 1.5, a + 0.3, ROSA); };
  for (const [x, y, r, a] of [[92, 160, 4, -0.5], [146, 170, 4.5, 0.2], [343, 219, 4.5, 0.6], [354, 267, 4, 1.3], [342, 332, 4.5, 1.6], [237, 368, 4, 2.8], [120, 200, 3.6, -1], [276, 262, 3.6, 0.2]]) boton(x, y, r, a);
  flor(136, 238, 24, 10, ROSA); flor(168, 288, 29, 40, BLANCA); flor(108, 300, 22, 65, ROSA); flor(226, 300, 24, 20, ROSA); flor(306, 268, 22, 50, BLANCA); flor(292, 318, 18, 12, ROSA); flor(214, 338, 17, 30, BLANCA); flor(154, 196, 15, 55, BLANCA); flor(330, 244, 13, 5, ROSA);
  for (const [x, y, a] of [[262, 214, 0.6], [300, 170, 2.1], [204, 128, 1.2], [334, 158, 3.4], [252, 376, 4]]) { m.save(); m.fillStyle = "rgba(80,40,70,.18)"; T.disco(m, x + 2, y + 2, 4); m.fill(); m.restore(); petalo(x, y, 9, a, a > 2 ? ROSA : BLANCA); }
  m.restore();
  T.texto(g, "NÁCAR", C, 106, { fuente: "cormorant600", tam: 20, color: "#6d5a72", espaciado: 6 });
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 3, cx: C, cy: C, r: R });
  // ---------- brillantes ----------
  const brillante = (k, x, y, r, giro) => {
    T.disco(k, x, y, r + 1); k.fillStyle = T.metal(k, x - r, y - r, 2 * r, 2 * r, T.ACERO); k.fill();
    T.disco(k, x, y, r); k.fillStyle = "#aebfd0"; k.fill();
    const N = 8, t = r * 0.52;
    for (let i = 0; i < N; i++) { const a = giro + i * 45, luz = T.A.luz(a + 22.5), tono = (v) => { const q = Math.round(90 + 165 * v); return `rgb(${q - 8},${q},${Math.min(255, q + 14)})`; };
      T.poligono(k, [T.pol(t, a, x, y), T.pol(r, a + 22.5, x, y), T.pol(t, a + 45, x, y)]); k.fillStyle = tono(i % 2 ? luz : 1 - luz * 0.7); k.fill();
      T.poligono(k, [T.pol(t, a, x, y), T.pol(r, a - 22.5, x, y), T.pol(r, a, x, y), T.pol(r, a + 22.5, x, y)]); k.fillStyle = tono(i % 3 ? 0.95 - luz * 0.4 : luz * 0.5); k.fill(); }
    k.beginPath(); for (let i = 0; i < N; i++) k[i ? "lineTo" : "moveTo"](...T.pol(t, giro + i * 45, x, y)); k.closePath(); k.fillStyle = T.lineal(k, x - t, y - t, x + t, y + t, [[0, "#ffffff"], [0.45, "#dbe8f5"], [0.55, "#8fa3b8"], [1, "#f4faff"]]); k.fill();
    k.fillStyle = "#fff"; T.disco(k, x - r * 0.4, y - r * 0.45, r * 0.16); k.fill();
  };
  T.A.biselPulido(g, 197, 225); g.fillStyle = "rgba(40,48,60,.55)"; T.aro(g, C, C, 201, 220); g.fill("evenodd");
  for (let i = 0; i < 68; i++) { const [x, y] = T.pol(210.5, i * (360 / 68)); brillante(g, x, y, 8.2, i * 37); }
  for (let i = 0; i < 68; i++) for (const r of [201.6, 219.6]) { const [x, y] = T.pol(r, (i + 0.5) * (360 / 68)); T.disco(g, x, y, 1.5); g.fillStyle = "#eef2f5"; g.fill(); }
  for (let h = 0; h < 12; h++) { const [x, y] = T.pol(180, h * 30); T.conSombra(g, () => { T.disco(g, x, y, h % 3 ? 5 : 7.4); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 2, color: "rgba(40,20,50,.5)" }); brillante(g, x, y, h % 3 ? 4.6 : 7, h * 13); }
  imagenes.esfera = c;

  const a = T.lienzo(), ga = T.g(a); for (let h = 0; h < 12; h++) { const [x, y] = T.pol(180, h * 30); T.disco(ga, x, y, h % 3 ? 3 : 5); ga.fillStyle = "#c9c3d6"; ga.fill(); }
  ga.lineCap = "round"; ga.strokeStyle = "#8a6a62"; ga.lineWidth = 1.6; ga.beginPath(); ga.moveTo(66, 316); ga.bezierCurveTo(110, 326, 150, 268, 214, 292); ga.bezierCurveTo(262, 306, 290, 262, 344, 268); ga.moveTo(132, 300); ga.bezierCurveTo(150, 250, 118, 220, 146, 172); ga.stroke();
  for (const [x, y, r, q] of [[136, 238, 24, 10], [168, 288, 29, 40], [226, 300, 24, 20], [306, 268, 22, 50], [154, 196, 15, 55]]) { for (let i = 0; i < 5; i++) { ga.save(); ga.translate(x, y); ga.rotate(T.rad(q + i * 72)); ga.beginPath(); ga.moveTo(0, 0); ga.bezierCurveTo(-r * 0.75, -r * 0.3, -r * 0.62, -r * 1.08, 0, -r * 0.94); ga.bezierCurveTo(r * 0.62, -r * 1.08, r * 0.75, -r * 0.3, 0, 0); ga.fillStyle = "#000"; ga.fill(); ga.strokeStyle = "#c98aa0"; ga.lineWidth = 1.1; ga.stroke(); ga.restore(); } }
  imagenes.esfera_amb = a;
  // agujas hoja con filo oscuro, para leerlas sobre el claro
  const hoja = (largo, ancho, cola) => T.aguja((k) => {
    const p = (e) => { k.beginPath(); k.moveTo(C, C - largo - e); k.quadraticCurveTo(C + ancho * 0.9 + e, C - largo * 0.45, C + 2 + e, C - 4); k.lineTo(C + 2 + e, C + cola); k.lineTo(C - 2 - e, C + cola); k.lineTo(C - 2 - e, C - 4); k.quadraticCurveTo(C - ancho * 0.9 - e, C - largo * 0.45, C, C - largo - e); k.closePath(); };
    p(0.9); k.fillStyle = "#1d1730"; k.fill(); p(0); k.fillStyle = T.dosCaras(k, "#6c5aa0", "#2f2352"); k.fill(); T.eje(k, 7, { punto: false });
  }, ancho + 8, { sombraAlfa: 0.35 });
  const claras = (largo, ancho, cola) => T.aguja((k) => { k.fillStyle = "#d9d6e4"; k.beginPath(); k.moveTo(C, C - largo); k.quadraticCurveTo(C + ancho * 0.9, C - largo * 0.45, C + 2, C - 4); k.lineTo(C + 2, C + cola); k.lineTo(C - 2, C + cola); k.lineTo(C - 2, C - 4); k.quadraticCurveTo(C - ancho * 0.9, C - largo * 0.45, C, C - largo); k.fill(); T.disco(k, C, C, 6); k.fill(); }, ancho + 8);
  const seg = T.aguja((k) => { k.fillStyle = "#b8325e"; T.poligono(k, [[C - 0.5, C - 172], [C + 0.5, C - 172], [C + 1, C + 40], [C - 1, C + 40]]); k.fill(); T.disco(k, C, C, 3.4); k.fill(); }, 10, { sombraAlfa: 0.3 });
  imagenes.cristal = T.cristal(R, 0.12);
  return {
    ficha: { nombre: "Nácar", descripcion: "Madreperla que cambia de rosa a celeste y verde, con una rama de ciruelo en flor pintada en miniatura. Brillantes en el bisel y en las horas, y un reflejo que se corre al mover la muñeca.", estilo: "Analógica", acento: "#D98AA6" },
    tipo: "ANALOG", comentario: "Madreperla por cuenta, ciruelo en flor y brillantes.", imagenes,
    xml: T.xml.soloActiva([T.xml.imagen("esfera", "esfera")]) + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
      + T.A.agujas(imagenes, { hora: hoja(104, 13, 20), minuto: hoja(166, 10, 24), horaAmb: claras(104, 13, 20), minutoAmb: claras(166, 10, 24) }) + T.A.segundero(imagenes, seg) + T.xml.reflejoVivo("cristal", 0.25),
  };
});
