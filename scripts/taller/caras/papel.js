// Papel: capas de cartulina caladas una detrás de otra, con sombra entre capa y capa. Al fondo, un sol rojo, montañas y
// grullas; las capas del frente se corren con la muñeca y dan profundidad.
T.cara("papel", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const fibra = (c, amp, sem) => { const g = T.g(c), r = T.azar(sem); g.save(); g.globalCompositeOperation = "source-atop"; for (let i = 0; i < 900; i++) { const x = r() * 480, y = r() * 480, a = r() * 6.3, l = 3 + r() * 9; g.strokeStyle = r() < 0.5 ? `rgba(255,255,255,${r() * 0.16})` : `rgba(40,20,20,${r() * 0.07})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.7) * l * 1.6, y + Math.sin(a + 0.7) * l * 1.6); g.stroke(); } g.restore(); T.grano(c, amp, sem + 1); };
  // hoja con su sombra: devuelve un lienzo de 480 (15 px de sobra por lado para poder correrla)
  const hoja = (trazo, color, sem, { blur = 9, dx = 4, dy = 7, alfa = 0.5, tam = 480 } = {}) => {
    const s = T.lienzo(tam, tam), k = T.g(s); k.translate((tam - 450) / 2, (tam - 450) / 2); trazo(k); k.fillStyle = color(k); k.fill("evenodd"); k.setTransform(1, 0, 0, 1, 0, 0); fibra(s, 4, sem);
    // filo del corte: claro arriba a la izquierda
    k.translate((tam - 450) / 2, (tam - 450) / 2); k.save(); trazo(k); k.clip("evenodd"); trazo(k); k.strokeStyle = "rgba(255,255,255,.75)"; k.lineWidth = 2; k.stroke(); k.restore();
    const c = T.lienzo(tam, tam), g = T.g(c); T.conSombra(g, () => g.drawImage(s, 0, 0), { blur, dx, dy, color: `rgba(30,10,40,${alfa})` }); return c;
  };
  const liso = (a, b) => (k) => T.lineal(k, 0, 0, 450, 450, [[0, a], [1, b]]);
  // ---------- fondo: cielo de capas, sol y sierras ----------
  const f = T.lienzo(), g = T.g(f);
  g.fillStyle = T.lineal(g, 0, 60, 0, 400, [[0, "#f7d9b0"], [0.6, "#fbe9cf"], [1, "#fff6e6"]]); g.fillRect(0, 0, 450, 450); fibra(f, 4, 3);
  const pone = (trazo, color, sem, o) => g.drawImage(hoja(trazo, color, sem, o), -15, -15);
  pone((k) => T.disco(k, 262, 172, 62), liso("#f2604c", "#d23a34"), 5, { blur: 10, alfa: 0.35 });
  const nube = (x, y, s) => (k) => { k.beginPath(); k.moveTo(x - 60 * s, y); k.arc(x - 34 * s, y - 8 * s, 15 * s, Math.PI * 0.8, Math.PI * 1.7); k.arc(x - 4 * s, y - 16 * s, 21 * s, Math.PI * 1.1, Math.PI * 1.85); k.arc(x + 30 * s, y - 8 * s, 14 * s, Math.PI * 1.35, Math.PI * 0.2); k.lineTo(x + 62 * s, y); k.quadraticCurveTo(x, y + 5 * s, x - 60 * s, y); k.closePath(); };
  pone(nube(210, 208, 0.95), liso("#ffffff", "#f6e7e0"), 7, { blur: 6, dy: 5, alfa: 0.3 }); pone(nube(318, 150, 0.6), liso("#ffffff", "#f6e7e0"), 9, { blur: 6, dy: 4, alfa: 0.3 });
  const sierra = (pts, base = 460) => (k) => { k.beginPath(); k.moveTo(-10, base); pts.forEach(([x, y], i) => { if (!i) k.lineTo(x, y); else { const [px, py] = pts[i - 1], mx = (px + x) / 2; k.bezierCurveTo(mx, py, mx, y, x, y); } }); k.lineTo(470, base); k.closePath(); };
  pone(sierra([[-10, 262], [70, 226], [120, 250], [190, 214], [250, 256], [330, 220], [390, 246], [470, 224]]), liso("#a9d3cf", "#7fb9ba"), 11);
  pone(sierra([[-10, 292], [90, 270], [150, 292], [240, 250], [320, 290], [400, 262], [470, 280]]), liso("#5fa3a8", "#3e7f8c"), 13);
  pone(sierra([[-10, 316], [60, 322], [170, 292], [260, 326], [350, 296], [470, 320]]), liso("#33708a", "#1f5270"), 15);
  imagenes.fondo = CL_P.redondo(f);
  // grullas de papel plegado
  const grulla = (esc, inv) => {
    const c = T.lienzo(110, 80), k = T.g(c), s = T.lienzo(110, 80), q = T.g(s); if (inv) { q.translate(110, 0); q.scale(-1, 1); } q.translate(55, 44); q.scale(esc, esc);
    const cara = (p, col) => { T.poligono(q, p); q.fillStyle = col; q.fill(); q.strokeStyle = "rgba(255,255,255,.7)"; q.lineWidth = 0.5; q.stroke(); };
    cara([[-8, 4], [-46, 10], [-10, -4]], "#e9e2ea"); cara([[10, 4], [36, -16], [14, -4]], "#dcd2dd"); cara([[36, -16], [47, -10], [33, -11]], "#f2604c");
    cara([[-8, 0], [-22, -38], [4, -6]], "#cbbfd0"); cara([[-12, 4], [0, 14], [14, 2], [0, -8]], "#ffffff"); cara([[-6, 2], [12, -40], [12, 0]], "#ffffff"); cara([[2, 0], [12, -40], [12, 0]], "#ece4ee");
    T.conSombra(k, () => k.drawImage(s, 0, 0), { blur: 5, dx: 3, dy: 5, color: "rgba(40,10,50,.45)" }); return c;
  };
  imagenes.grulla1 = grulla(0.95); imagenes.grulla2 = grulla(0.62);
  // ---------- marcos calados de adelante ----------
  const marco = (r, amp, n, fase, sem) => (k) => { k.beginPath(); k.arc(C, C, 238, 0, Math.PI * 2); k.closePath(); for (let i = 0; i <= 240; i++) { const a = (i / 240) * 360, o = Math.sin(T.rad(a * n + fase)) * amp + Math.sin(T.rad(a * (n + 2) - fase * 2)) * amp * 0.45, [x, y] = T.pol(r + o, -a); k[i ? "lineTo" : "moveTo"](x, y); } k.closePath(); };
  imagenes.marco1 = hoja(marco(161, 6, 7, 20), liso("#f4a07c", "#e07a62"), 21); imagenes.marco2 = hoja(marco(176, 5.5, 6, 130), liso("#e4685e", "#b93e4e"), 23);
  // la capa de arriba lleva las horas caladas: se ve el papel de abajo por los agujeros
  const horas = (k) => { marco(190, 4.5, 5, 250)(k); for (let h = 0; h < 12; h++) { const [x, y] = T.pol(207, h * 30); k.moveTo(x + (h % 3 ? 5 : 9), y); k.arc(x, y, h % 3 ? 5 : 9, 0, Math.PI * 2, true); k.closePath(); } };
  const base = T.lienzo(480, 480), kb = T.g(base); T.disco(kb, 240, 240, 239); kb.fillStyle = "#ffd98a"; T.aro(kb, 240, 240, 194, 239); kb.fill("evenodd"); fibra(base, 4, 25);
  const m3 = T.g(base); m3.drawImage(hoja(horas, liso("#7a2f58", "#451a42"), 27, { blur: 7, dx: 3, dy: 5 }), 0, 0); imagenes.marco3 = base;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.lineWidth = 1.3; const lin = (fn, col) => { fn(ga); ga.strokeStyle = col; ga.stroke(); };
  lin((k) => T.disco(k, 262, 172, 62), "#b04a40"); ga.fillStyle = "#000";
  for (const [p, col] of [[[[-10, 262], [70, 226], [120, 250], [190, 214], [250, 256], [330, 220], [390, 246], [470, 224]], "#4f7f80"], [[[-10, 292], [90, 270], [150, 292], [240, 250], [320, 290], [400, 262], [470, 280]], "#3b6a78"], [[[-10, 316], [60, 322], [170, 292], [260, 326], [350, 296], [470, 320]], "#2d566e"]]) { sierra(p)(ga); ga.fill(); lin(sierra(p), col); }
  T.recortarDisco(a, 188); for (let h = 0; h < 12; h++) { const [x, y] = T.pol(207, h * 30); T.disco(ga, x, y, h % 3 ? 3.4 : 6.5); ga.fillStyle = "#d9b26a"; ga.fill(); }
  imagenes.amb = a;
  // agujas: tiras de cartulina con doblez
  const tira = (largo, ancho, cola, [cl, os], amb) => T.aguja((k) => { const p = () => T.poligono(k, [[C, C - largo], [C + ancho / 2, C - largo + 12], [C + ancho / 2, C + cola], [C, C + cola - 7], [C - ancho / 2, C + cola], [C - ancho / 2, C - largo + 12]]); p(); k.fillStyle = amb ? "#dcd6dc" : T.dosCaras(k, cl, os); k.fill(); if (!amb) { k.strokeStyle = "rgba(40,10,50,.35)"; k.lineWidth = 0.7; k.stroke(); T.disco(k, C, C, 4); k.fillStyle = "#451a42"; k.fill(); } }, ancho + 6, { sombraBlur: 4, sombraAlfa: 0.5 });
  const BL = ["#ffffff", "#d8ccdc"], seg = T.aguja((k) => { k.fillStyle = "#ffd98a"; k.fillRect(C - 1.2, C - 178, 2.4, 214); T.disco(k, C, C - 150, 6); k.fill(); T.disco(k, C, C, 6); k.fill(); T.disco(k, C, C, 2); k.fillStyle = "#451a42"; k.fill(); }, 16, { sombraAlfa: 0.4 });
  const capa = (n, f) => `<PartImage name="${n}" x="-15" y="-15" width="480" height="480"><Image resource="${n}"/>${X.gyro(f)}</PartImage>`;
  const vuela = (n, x, y, w, h, p, f) => X.imagen(n, n, { x, y, w, h, extra: X.transform("y", `${y} + ${T.anim.onda(p, f)} * 5`) + X.transform("x", `${x} + ${T.anim.onda(p * 2, f)} * 9`) });
  return {
    ficha: { nombre: "Papel", descripcion: "Un paisaje de cartulina calada: sol rojo, sierras y grullas plegadas, con la sombra de cada capa sobre la de atrás. Al mover la muñeca, las hojas del frente se corren y aparece la profundidad.", estilo: "Analógica", acento: "#E4685E" },
    tipo: "ANALOG", comentario: "Capas de cartulina con sombra y paralaje por Gyro.", imagenes,
    xml: X.soloActiva([X.imagen("fondo", "fondo"), vuela("grulla2", 88, 226, 110, 80, 10, 0.3), vuela("grulla1", 262, 234, 110, 80, 6, 0), capa("marco1", 0.08), capa("marco2", 0.16), capa("marco3", 0.24)]) + X.soloAmbiente([X.imagen("amb", "amb")])
      + T.A.agujas(imagenes, { hora: tira(108, 17, 24, BL), minuto: tira(164, 12, 28, BL), horaAmb: tira(108, 17, 24, BL, 1), minutoAmb: tira(164, 12, 28, BL, 1) }) + T.A.segundero(imagenes, seg),
  };
});
