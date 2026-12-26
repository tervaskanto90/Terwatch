// Kintsugi: cuenco negro que se partió y se arregló con oro. Las grietas salen de repartir la loza entre pedazos: donde dos
// quedan a la misma distancia, va la costura.
T.cara("kintsugi", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c), az = T.azar(58);
  const n1 = T.B.ruido(3, [60, 24], [1, 0.6]), n2 = T.B.ruido(8, [60, 24], [1, 0.6]), n3 = T.B.ruido(21, [30, 12, 5], [1, 0.7, 0.5]), nf = T.B.ruido(40, [4, 2.5], [1, 0.8]);
  // pedazos: más chicos cerca del golpe (arriba a la derecha)
  const GX = 292, GY = 168, sem = []; for (let i = 0; i < 7; i++) { const a = i * 0.9 + az() * 0.4, d = 24 + az() * 34; sem.push([GX + Math.cos(a) * d, GY + Math.sin(a) * d]); } for (let i = 0; i < 9; i++) { const a = i * 0.7 + az() * 0.3, d = 118 + az() * 60; sem.push([GX + Math.cos(a) * d, GY + Math.sin(a) * d]); } sem.push([90, 330], [170, 400], [50, 200], [330, 400]);
  // 0: esmalte negro; 1: porcelana celeste con olas; 2: rojo laca
  const TIPO = sem.map((_, i) => (i === 11 ? 1 : i === 3 ? 2 : i === 16 ? 1 : 0)), TON = sem.map(() => (az() - 0.5) * 0.24), INC = sem.map(() => [(az() - 0.5) * 0.5, (az() - 0.5) * 0.5]);
  const dato = (x, y) => { const u = x + (n1(x, y) - 0.5) * 46 + (n3(x, y) - 0.5) * 9, v = y + (n2(x, y) - 0.5) * 46 + (n3(y, x) - 0.5) * 9; let a = 1e9, b = 1e9, k = 0; for (let i = 0; i < sem.length; i++) { const d = Math.hypot(u - sem[i][0], v - sem[i][1]); if (d < a) { b = a; a = d; k = i; } else if (d < b) b = d; } return [(b - a) / 2, k]; };
  const costura = (x, y) => { const [b, k] = dato(x, y), w = 2 + n3(x + 60, y) * 3.4 + Math.max(0, n1(y, x) - 0.62) * 14; return [Math.max(0, 1 - b / w), k, b]; };
  const N = 450, H = new Float32Array(N * N), K = new Uint8Array(N * N), Bd = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (Math.hypot(x - C, y - C) < 226) { const [h, k, b] = costura(x, y); H[y * N + x] = h; K[y * N + x] = k; Bd[y * N + x] = b; }
  const im = g.createImageData(N, N), mez = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) {
    const d = Math.hypot(x - C, y - C); if (d > 225.5) continue; const p = y * N + x, k = p * 4, id = K[p], h = H[p]; let f;
    const luz = 1 - Math.hypot(x - 130, y - 110) / 420, esp = Math.exp(-(((x - 120 + INC[id][0] * 60) ** 2 + (y - 104 + INC[id][1] * 60) ** 2) / 5200));
    if (h > 0) { const al = (q) => Math.sqrt(H[q]), s = (al(p + N + 1) - al(p - N - 1)) * 0.9, v = Math.max(0, Math.min(1, 0.56 - s + (nf(x, y) - 0.5) * 0.28 + (n3(x, y) - 0.5) * 0.3)); f = v < 0.5 ? mez([92, 52, 8], [222, 164, 56], v * 2) : mez([222, 164, 56], [255, 246, 190], (v - 0.5) * 2); }
    else {
      const t = TIPO[id], gr = (nf(x, y) - 0.5) * 0.12, som = Math.min(1, 0.55 + Bd[p] / 9);
      if (t === 0) { const v = Math.max(0, 0.16 + luz * 0.2 + TON[id] * 0.35 + gr + Math.max(0, n3(x, y) - 0.6) * 0.5); f = [18 + v * 120, 20 + v * 128, 27 + v * 150]; }
      else if (t === 1) { const u = Math.sin(Math.hypot((x % 34) - 17, ((y + (Math.floor(x / 34) % 2) * 9) % 18) - 18) * 1.1), z = u > 0.35 ? 1 : 0; f = mez([222, 232, 236], [42, 84, 158], z * 0.86); f = f.map((q) => q * (0.72 + luz * 0.34 + gr)); }
      else { const v = 0.6 + luz * 0.5 + gr; f = [172 * v, 30 * v, 26 * v]; }
      f = f.map((q) => q * som + esp * 46);
    }
    const bo = d > 206 ? 1 - ((d - 206) / 20) * 0.5 : 1; im.data[k] = f[0] * bo; im.data[k + 1] = f[1] * bo; im.data[k + 2] = f[2] * bo; im.data[k + 3] = 255;
  } g.putImageData(im, 0, 0);
  // horas: gotas de oro; las doce, dos
  const gota = (x, y, r) => { T.disco(g, x + 1.6, y + 2.4, r + 0.6); g.fillStyle = "rgba(0,0,0,.65)"; g.fill(); T.disco(g, x, y, r); g.fillStyle = T.radial(g, x, y, r * 1.2, [[0, "#fffbd8"], [0.4, "#eec25c"], [1, "#7c4e0c"]], x - r * 0.4, y - r * 0.45); g.fill(); };
  for (let i = 0; i < 12; i++) { if (i) gota(...T.pol(196, i * 30), i % 3 ? 5.4 : 8); else { gota(C - 10, C - 196, 7.4); gota(C + 10, C - 196, 7.4); } } for (let i = 0; i < 60; i++) if (i % 5) gota(...T.pol(196, i * 6), 1.5);
  T.aro(g, C, C, 217, 225); g.fillStyle = T.conico(g, C, C, -45, [[0, "#fff4c4"], [0.14, "#d8ac4c"], [0.34, "#74500f"], [0.5, "#ecca7c"], [0.68, "#865e18"], [0.9, "#e0b85c"], [1, "#fff4c4"]]); g.fill("evenodd"); T.grano(c, 3, 5);
  imagenes.cuenco = CL_P.redondo(c);
  // ---------- ambiente: sólo las costuras ----------
  const a = T.lienzo(), k = T.g(a), ia = k.createImageData(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const p = y * N + x, d = Math.hypot(x - C, y - C); if (d > 214) continue; const v = Math.max(0, Math.min(1, (1.3 - Bd[p]) * 1.1)); ia.data[p * 4] = 214; ia.data[p * 4 + 1] = 158; ia.data[p * 4 + 2] = 56; ia.data[p * 4 + 3] = v * 210; } k.putImageData(ia, 0, 0); k.strokeStyle = "#8a6420"; k.lineWidth = 1.2; T.disco(k, C, C, 217); k.stroke(); k.fillStyle = "#f0cc74"; for (let i = 0; i < 12; i++) { const [x, y] = T.pol(196, i * 30); T.disco(k, x, y, 9); k.fillStyle = "#000"; k.fill(); T.disco(k, x, y, i % 3 ? 3.4 : 5); k.fillStyle = "#f0cc74"; k.fill(); } imagenes.amb = a;
  // ---------- agujas: dos palitos laqueados con punta de oro ----------
  const aguja = (largo, w, amb) => T.aguja((q) => { const f = (e) => T.poligono(q, [[C - w * 0.26 - e, C - largo - e], [C + w * 0.26 + e, C - largo - e], [C + w / 2 + e, C + 28 + e], [C - w / 2 - e, C + 28 + e]]); if (amb) { f(0); q.fillStyle = "#000"; q.fill(); q.strokeStyle = "#fff0c0"; q.lineWidth = 2.2; q.stroke(); return; } f(1.5); q.fillStyle = "#120b04"; q.fill(); f(0); q.fillStyle = T.dosCaras(q, "#fffdf2", "#d4c8a8"); q.fill(); q.save(); f(0); q.clip(); q.fillStyle = T.dosCaras(q, "#ffe9a0", "#b87e1c"); q.fillRect(C - w, C - largo - 2, 2 * w, 22); q.fillRect(C - w, C - 34, 2 * w, 5); q.restore(); T.eje(q, 10, { paradas: T.ORO }); }, w + 8, { sombraAlfa: 0.8 });
  const seg = T.aguja((q) => { q.fillStyle = "#ffd878"; q.fillRect(C - 0.8, C - 186, 1.6, 226); T.disco(q, C, C + 38, 4); q.fill(); T.disco(q, C, C, 4.4); q.fill(); }, 12);
  return {
    ficha: { nombre: "Kintsugi", descripcion: "Un cuenco negro que se rompió y lo arreglaron con oro: las grietas quedan a la vista y son lo más lindo que tiene. Dos pedazos son de otra vajilla.", estilo: "Analógica", acento: "#DDA63C" },
    tipo: "ANALOG", comentario: "Loza partida en pedazos calculados, con costuras de oro en relieve.", imagenes,
    xml: X.soloActiva([X.imagen("cuenco", "cuenco")]) + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(104, 14), minuto: aguja(168, 11), horaAmb: aguja(104, 12, 1), minutoAmb: aguja(168, 9, 1) }) + T.A.segundero(imagenes, seg),
  };
});
