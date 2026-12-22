// Mosaico: piso romano de piedritas. Cada tesela es un trapecio irregular con su piedra, su luz y su junta; las
// hileras son anillos y el dibujo (sol, cielo, ola y guarda) sale del ángulo y del radio.
T.cara("mosaico", () => {
  const C = T.C, imagenes = {}, az = T.azar(17);
  const c = T.lienzo(), g = T.g(c);
  g.fillStyle = "#2a2622"; T.disco(g, C, C, 225); g.fill(); T.grano(c, 10, 4);
  const mezcla = (h) => { const v = parseInt(h.slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255]; };
  const P = { oro: ["#e9b23c", "#f2c65a", "#d79a2a", "#f7da86"], ocre: ["#c9741f", "#d98a34", "#b9601a"], rojo: ["#a8321f", "#bd4329", "#8f2618"], azul: ["#1c4f7c", "#25608f", "#17426b", "#2f74a3"], noche: ["#12304f", "#183b5e", "#0e2742"], celeste: ["#5da3c0", "#77b6cd", "#4a90b0"], blanco: ["#f0e8d6", "#e6dcc4", "#f8f2e4", "#dccfb2"], negro: ["#2b2a30", "#36343a", "#222126"], verde: ["#3e8a78", "#4f9d88", "#2f7565"], piel: ["#f3cf94", "#f7dcae", "#e8bd7c"] };
  const tesela = (pts, tipo) => {
    const lista = P[tipo], [r, v, b] = mezcla(lista[Math.floor(az() * lista.length)]), d = (az() - 0.5) * 26, col = `rgb(${r + d | 0},${v + d | 0},${b + d | 0})`;
    const cx = pts.reduce((s, p) => s + p[0], 0) / 4, cy = pts.reduce((s, p) => s + p[1], 0) / 4;
    const q = pts.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy) || 1, m = 0.95 + az() * 0.45; return [x - ((x - cx) / l) * m, y - ((y - cy) / l) * m]; });
    T.poligono(g, q.map(([x, y]) => [x + 0.8, y + 1])); g.fillStyle = "rgba(0,0,0,.55)"; g.fill();
    T.poligono(g, q); g.fillStyle = col; g.fill();
    // cada piedra quedó apoyada con otra inclinación: brilla distinto
    const br = az(); g.fillStyle = br > 0.86 ? "rgba(255,255,255,.34)" : br > 0.6 ? "rgba(255,255,255,.1)" : br < 0.2 ? "rgba(0,0,0,.2)" : "rgba(0,0,0,0)"; g.fill();
    g.save(); T.poligono(g, q); g.clip(); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 1.1; g.beginPath(); const o = q.map((p) => p[0] + p[1]), i0 = o.indexOf(Math.min(...o)); g.moveTo(...q[(i0 + 3) % 4]); g.lineTo(...q[i0]); g.lineTo(...q[(i0 + 1) % 4]); g.stroke(); g.restore();
  };
  // qué piedra va en cada punto
  const mod = (a, n) => ((a % n) + n) % n;
  const que = (r, a) => {
    if (r > 214) return "negro";
    if (r > 207) return "blanco";
    if (r > 176) { // guarda de ola que corre
      const u = mod(a, 15) / 15, t = (r - 176) / 31, cres = 0.18 + 0.62 * Math.pow(u, 1.5), rulo = Math.hypot((u - 0.72) * 1.25, t - 0.6);
      return rulo < 0.17 ? "blanco" : t < cres || (rulo < 0.36 && t > 0.5) ? "azul" : "blanco";
    }
    if (r > 169) return "negro";
    if (r > 162) return "oro";
    if (r < 52) return "piel";
    if (r < 59) return "rojo";
    // rayos: 12 de llama (ondulan) y 12 rectos
    const onda = Math.sin((r - 59) / 15) * 5, d1 = Math.abs(mod(a + onda + 15, 30) - 15), d2 = Math.abs(mod(a, 30) - 15), k1 = 1 - (r - 59) / 100, k2 = 1 - (r - 59) / 62;
    if (k1 > 0 && d1 < 8.2 * Math.pow(k1, 0.75) + 0.6) return d1 < 3.2 * k1 ? "oro" : "ocre";
    if (k2 > 0 && d2 > 15 - 6 * k2) return "rojo";
    return r > 146 ? "noche" : r > 118 ? "azul" : r > 92 ? "celeste" : "blanco";
  };
  for (let r = 59; r < 224; r += 6.9) {
    const n = Math.round((2 * Math.PI * (r + 3.4)) / 7.2), f = az() * 6;
    for (let i = 0; i < n; i++) { const a0 = f + (i * 360) / n + (az() - 0.5) * 0.5, a1 = f + ((i + 1) * 360) / n, r1 = r + 6.9; tesela([T.pol(r, a0), T.pol(r, a1), T.pol(r1, a1), T.pol(r1, a0)], que(r + 3.4, (a0 + a1) / 2)); }
  }
  // cara del sol: hileras chicas; los rasgos son piedras negras y rojas
  const rasgo = (x, y) => {
    const X = x - C, Y = y - C, ax = Math.abs(X);
    if (Math.abs(Y + 17 + Math.abs(ax - 19) * -0.0 - ((ax - 19) ** 2) * 0.05) < 2.6 && ax > 8 && ax < 31) return "negro";  // cejas
    if (Math.hypot(ax - 19, (Y + 6) * 1.5) < 5) return "negro"; if (Math.hypot(ax - 19, (Y + 6) * 1.35) < 9.5) return "blanco"; // ojos
    if (Math.abs(X + 1) < 2.4 && Y > -14 && Y < 12) return "ocre"; if (Math.abs(Y - 13) < 2.4 && ax < 7) return "ocre";  // nariz
    if (Math.abs(Y - 26 + ax * ax * 0.018) < 3.2 && ax < 14) return "rojo";  // boca
    if (Math.hypot(ax - 31, Y - 16) < 8) return "ocre";  // mejillas
    return null;
  };
  g.save(); T.disco(g, C, C, 58.5); g.clip(); g.fillStyle = "#3a2a1a"; g.fillRect(160, 160, 130, 130);
  const e = 4.9; for (let y = -60; y < 60; y += e) for (let x = -62; x < 62; x += e) { const j = (Math.round(y / e) % 2) * e * 0.5, px = C + x + j, py = C + y, m = [px + e / 2, py + e / 2]; if (Math.hypot(m[0] - C, m[1] - C) > 60) continue; const t = rasgo(...m) || (Math.hypot(m[0] - C, m[1] - C) > 49 ? "oro" : "piel"); g.save(); tesela([[px, py], [px + e + 0.7, py], [px + e + 0.7, py + e + 0.7], [px, py + e + 0.7]], t); g.restore(); }
  g.restore();
  // horas: teselas grandes de vidrio dorado sobre la guarda
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    const w = h % 3 ? 10 : 15, y = C - 206, l = h % 3 ? 26 : 32;
    T.conSombra(g, () => { g.fillStyle = "#000"; g.fillRect(C - w / 2 - 2, y - 2, w + 4, l + 4); }, { blur: 4, dx: 1, dy: 2 }); g.fillStyle = "#1c1a1c"; g.fillRect(C - w / 2 - 2, y - 2, w + 4, l + 4);
    const f = h % 3 ? 3 : 4, cw = w / (h % 3 ? 1 : 2), ch = l / f; for (let j = 0; j < f; j++) for (let i = 0; i < w / cw; i++) { const x = C - w / 2 + i * cw, yy = y + j * ch; g.fillStyle = T.lineal(g, x, yy, x + cw, yy + ch, [[0, "#fff4c0"], [0.4, ["#f2c14a", "#e8ad2c", "#ffd768"][(i + j) % 3]], [1, "#9a6510"]]); g.fillRect(x + 0.6, yy + 0.6, cw - 1.2, ch - 1.2); }
  });
  // luz general
  g.fillStyle = T.radial(g, C - 70, C - 90, 330, [[0, "rgba(255,248,225,.2)"], [0.45, "rgba(255,248,225,0)"], [1, "rgba(10,5,0,.55)"]]); T.disco(g, C, C, 225); g.fill();
  imagenes.esfera = c;

  // ambiente: sólo el contorno de los rayos y las horas, en piedritas sueltas
  const a = T.lienzo(), ga = T.g(a), dot = (r, q, col, s = 3) => T.girado(ga, q, () => { ga.fillStyle = col; ga.fillRect(C - s / 2, C - r - s / 2, s, s); });
  for (let i = 0; i < 44; i++) dot(56, i * (360 / 44), "#b98a34");
  for (let h = 0; h < 12; h++) { for (let r = 66; r < 156; r += 8) { const k = 1 - (r - 59) / 100, w = 8.2 * Math.pow(Math.max(0, k), 0.75) + 0.6, o = Math.sin((r - 59) / 15) * 5; for (const s of [-1, 1]) dot(r, h * 30 - o + s * w, "#94591f"); } for (let j = 0; j < (h % 3 ? 3 : 4); j++) dot(203 - j * 8, h * 30, "#e0b04a", 6); }
  imagenes.esfera_amb = a;
  // agujas de bronce viejo con filo negro
  const lanza = (largo, ancho, cola, amb) => T.aguja((k) => {
    const p = (m) => { k.beginPath(); k.moveTo(C, C - largo - m * 2); k.lineTo(C + ancho / 2 + m, C - largo + 34); k.lineTo(C + 2.6 + m, C - largo + 46); k.lineTo(C + 3.4 + m, C + cola + m); k.lineTo(C - 3.4 - m, C + cola + m); k.lineTo(C - 2.6 - m, C - largo + 46); k.lineTo(C - ancho / 2 - m, C - largo + 34); k.closePath(); };
    if (!amb) { p(2.2); k.fillStyle = "#17110a"; k.fill(); } p(0); k.fillStyle = amb ? "#d9cfb8" : T.dosCaras(k, "#fff6d8", "#c99a48"); k.fill();
    if (amb) { T.disco(k, C, C, 7); k.fill(); } else { T.disco(k, C, C, 12); k.fillStyle = "#17110a"; k.fill(); T.eje(k, 10, { paradas: T.ORO }); }
  }, ancho + 8, { sombraAlfa: 0.7 });
  const seg = T.aguja((k) => { k.fillStyle = "#17110a"; k.fillRect(C - 1.8, C - 172, 3.6, 212); k.fillStyle = "#e8432c"; k.fillRect(C - 0.9, C - 171, 1.8, 210); T.disco(k, C, C, 4); k.fill(); }, 10, { sombraAlfa: 0.5 });
  return {
    ficha: { nombre: "Mosaico", descripcion: "Un piso romano en la muñeca: miles de piedritas colocadas una por una forman un sol con cara, rayos de fuego y una guarda de olas. Las horas son de vidrio dorado.", estilo: "Analógica", acento: "#E0A53A" },
    tipo: "ANALOG", comentario: "Teselas calculadas en anillos: sol, cielo y guarda de olas.", imagenes,
    xml: T.xml.soloActiva([T.xml.imagen("esfera", "esfera")]) + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
      + T.A.agujas(imagenes, { hora: lanza(108, 17, 22), minuto: lanza(166, 14, 26), horaAmb: lanza(108, 17, 22, 1), minutoAmb: lanza(166, 14, 26, 1) }) + T.A.segundero(imagenes, seg),
  };
});
