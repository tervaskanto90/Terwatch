// Telar: un tejido del norte, punto por punto, con guardas de colores, llamas y pompones de lana en las horas.
T.cara("telar", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(31), c = T.lienzo(), g = T.g(c);
  const W = 5, H = 4.5, NX = 90, NY = 100, n = T.B.ruido(6, [70, 20], [1, 0.5]);
  const K = { r: [196, 34, 42], n: [44, 20, 34], a: [246, 176, 44], f: [214, 42, 122], v: [40, 138, 96], z: [34, 82, 158], c: [248, 232, 204], m: [120, 30, 84], t: [28, 160, 172], o: [232, 102, 34] };
  const llama = ["..1.1......", "..111......", "..131......", "..111......", "...11......", "...11.....1", "...1111111.", "...11111111", "...11111111", "...11111111", "...1.1.1.1.", "...1.1.1.1."];
  const mod = (a, b) => ((a % b) + b) % b, rombo = (u, v, p) => Math.abs(mod(u, p) - p / 2) + Math.abs(v);
  // bandas: [alto en pasadas, función (columna desde el centro, pasada dentro de la banda, alto) → color]
  const liso = (q) => () => q, raya = (...q) => (u, v) => q[v % q.length];
  const zig = (a, b, e, p = 12) => (u, v, h) => { const d = mod(v + Math.abs(mod(u, p) - p / 2), 6); return d < 2 ? a : d < 4 ? b : e; };
  const rom = (f, a, b, e, p = 20) => (u, v, h) => { const d = rombo(u + p / 2, v - h / 2 + 0.5, p); return d < 2 ? e : d < 4 ? b : d < 6.5 ? a : d < 8 ? b : f; };
  const esc = (f, a, p = 14) => (u, v, h) => { const s = Math.floor(v / 2), x = Math.abs(mod(u, p) - p / 2); return x > s * 1.0 ? f : a; };
  const lla = (f, q) => (u, v, h) => { const x = mod(u + 6, 15), y = v - 2, l = llama[y] && llama[y][x]; return l === "1" ? q : l === "3" ? "n" : (y === 12 && x % 3 === 0) ? "a" : f; };
  const B = [[4, liso("n")], [3, raya("r", "a", "r")], [8, esc("f", "n")], [2, liso("a")], [9, zig("z", "t", "c")], [2, liso("n")], [15, rom("r", "a", "n", "c")], [2, liso("c")], [1, liso("n")], [16, lla("m", "c")], [1, liso("n")], [2, liso("c")], [15, rom("v", "c", "n", "a")], [2, liso("n")], [9, zig("o", "f", "a")], [2, liso("a")], [8, esc("z", "n")], [3, raya("r", "a", "r")], [9, liso("n")]];
  const fila = []; for (const [h, f] of B) for (let v = 0; v < h; v++) fila.push([f, v, h]);
  const im = g.createImageData(450, 450);
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    const ond = (n(x, y) - 0.5) * 3, j = Math.min(fila.length - 1, Math.max(0, Math.floor((y + ond) / H))), fy = mod(y + ond, H) / H, xx = x + (n(y, x) - 0.5) * 2, i = Math.floor(xx / W), fx = mod(xx, W) / W, [f, v, h] = fila[j], q = K[f(i - 45, v, h)];
    // cada punto es un hilo inclinado, redondeado, con dos hebras
    const dx = Math.abs(fx - 0.5 + (fy - 0.5) * 0.35) * 2, re = Math.sqrt(Math.max(0, 1 - dx * dx * 0.86)) * Math.pow(Math.sin(Math.PI * Math.min(0.99, fy + 0.02)), 0.4), heb = 0.9 + 0.12 * Math.sin((fx * 2 + fy) * 9), t = 0.9 + ((Math.imul(i * 7919 + j * 104729, 2654435761) >>> 0) / 4294967296) * 0.2, luz = 1.06 - ((x + y) / 900) * 0.24, s = (0.26 + re * 0.86) * heb * t * luz, k = (y * 450 + x) * 4;
    im.data[k] = Math.min(255, q[0] * s); im.data[k + 1] = Math.min(255, q[1] * s); im.data[k + 2] = Math.min(255, q[2] * s); im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  g.fillStyle = T.radial(g, C, C, 226, [[0, "rgba(20,0,10,0)"], [0.7, "rgba(20,0,10,.05)"], [1, "rgba(20,0,10,.62)"]]); g.fillRect(0, 0, 450, 450);
  // pompones: cientos de hebras cortas
  const COL = ["#ffd24a", "#f04a94", "#2cb4c0", "#ff7a30"], pom = (x, y, r, col, s) => { const z = T.azar(s); g.save(); g.shadowColor = "rgba(10,0,6,.85)"; g.shadowBlur = 9; g.shadowOffsetX = 4; g.shadowOffsetY = 6; T.disco(g, x, y, r); g.fillStyle = col; g.fill(); g.restore(); for (let i = 0; i < 520; i++) { const a = z() * 360, d = Math.sqrt(z()) * r, [u, v] = T.pol(d, a, x, y), [u2, v2] = T.pol(d + 4.5, a + (z() - 0.5) * 24, x, y), l = ((x - u) + (y - v)) / r; g.strokeStyle = l + z() * 0.9 - 0.45 > 0.1 ? `rgba(255,255,255,${0.1 + z() * 0.3})` : `rgba(60,0,30,${0.1 + z() * 0.32})`; g.lineWidth = 1.3; g.beginPath(); g.moveTo(u, v); g.lineTo(u2, v2); g.stroke(); } for (let i = 0; i < 90; i++) { const a = z() * 360; g.strokeStyle = col; g.lineWidth = 1.2; g.beginPath(); g.moveTo(...T.pol(r - 2, a, x, y)); g.lineTo(...T.pol(r + 1 + z() * 3.4, a + 4, x, y)); g.stroke(); } };
  for (let i = 0; i < 12; i++) pom(...T.pol(193, i * 30), i % 3 ? 11.5 : 19, i % 3 ? "#fbeed4" : COL[i / 3], 50 + i);
  imagenes.esfera = CL_P.redondo(c);
  const a = T.lienzo(), k = T.g(a); for (let i = 0; i < 12; i++) { const [x, y] = T.pol(193, i * 30), r = i % 3 ? 7 : 14; for (let j = 0; j < (i % 3 ? 10 : 18); j++) { const t = (j * 360) / (i % 3 ? 10 : 18); k.strokeStyle = i % 3 ? "#fbeed4" : COL[i / 3]; k.lineWidth = 1.6; k.beginPath(); k.moveTo(...T.pol(r * 0.45, t, x, y)); k.lineTo(...T.pol(r, t, x, y)); k.stroke(); } }
  for (const [s, col] of [[-1, "#f04a94"], [1, "#2cb4c0"]]) { k.strokeStyle = col; k.lineWidth = 1.6; k.lineJoin = "round"; for (const d of [56, 68]) { k.beginPath(); for (let x = -120; x <= 120; x += 20) k.lineTo(C + x, C + s * (d + (Math.abs(x / 20) % 2 ? 14 : 0))); k.stroke(); } } imagenes.amb = a;
  // agujas: lanzaderas de madera clara con el hilo enrollado
  const aguja = (L, w, col, amb) => T.aguja((h) => { const f = (e) => { h.beginPath(); h.moveTo(C, C - L - e); h.bezierCurveTo(C + w * 1.3 + e, C - L * 0.72, C + w + e, C - 20, C + w * 0.5 + e, C + 30 + e); h.lineTo(C - w * 0.5 - e, C + 30 + e); h.bezierCurveTo(C - w - e, C - 20, C - w * 1.3 - e, C - L * 0.72, C, C - L - e); h.closePath(); }; if (amb) { f(0); h.fillStyle = "#000"; h.fill(); h.strokeStyle = "#ffe8c0"; h.lineWidth = 2.5; h.stroke(); return; } f(2); h.fillStyle = "#1c0810"; h.fill(); f(0); h.fillStyle = T.lineal(h, C - w, 0, C + w, 0, [[0, "#fff4d4"], [0.45, "#f0cc8c"], [1, "#a8743c"]]); h.fill(); h.save(); f(0); h.clip(); for (let y = C - L * 0.62; y < C - L * 0.3; y += 3) { h.strokeStyle = col; h.lineWidth = 2.5; h.beginPath(); h.moveTo(C - w * 1.4, y + 1.4); h.lineTo(C + w * 1.4, y - 1.4); h.stroke(); h.strokeStyle = "rgba(0,0,0,.25)"; h.lineWidth = 0.7; h.beginPath(); h.moveTo(C - w * 1.4, y + 2.9); h.lineTo(C + w * 1.4, y); h.stroke(); } h.restore(); T.disco(h, C, C, 9); h.fillStyle = T.radial(h, C, C, 9, [[0, "#ffe8b8"], [1, "#8c5424"]], C - 3, C - 3); h.fill(); T.disco(h, C, C, 3); h.fillStyle = "#3c1c0c"; h.fill(); }, w * 2 + 8, { sombraAlfa: 1, sombraBlur: 4 });
  const seg = T.aguja((h) => { h.fillStyle = "#ffffff"; h.fillRect(C - 1, C - 172, 2, 206); T.disco(h, C, C, 4.4); h.fill(); }, 12, { sombraAlfa: 0.9 });
  return {
    ficha: { nombre: "Telar", descripcion: "Un tejido del norte hecho punto por punto: guardas, rombos y una fila de llamas. Las horas son pompones de lana y las agujas, lanzaderas con el hilo enrollado.", estilo: "Analógica", temas: ["Argentina"], acento: "#F04A94" },
    tipo: "ANALOG", comentario: "Tejido calculado: cada punto tiene su hebra, su tono y su sombra.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera")]) + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(100, 11, "#d62a7a"), minuto: aguja(160, 9, "#1c9cac"), horaAmb: aguja(100, 11, "", 1), minutoAmb: aguja(160, 9, "", 1) }) + T.A.segundero(imagenes, seg),
  };
});
