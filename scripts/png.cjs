// Achica PNG sin que se note: los guarda con una paleta de hasta 256 colores (con transparencia) y tramado, que rompe
// los escalones de los degradés. Sin dependencias, para que ande igual en la nube y en la PC.
//
//   const { achicar } = require("./png.cjs");
//   achicar(png) → el PNG más chico, o el mismo si ya tiene paleta, si no gana nada o si la diferencia se notaría.
//
// Uso suelto: node scripts/png.cjs carpeta-o-archivo.png [...]   (reescribe los .png que mejoran)
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const FIRMA = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// Sólo entiende lo que escriben Chromium y este archivo: 8 bits por canal, sin entrelazar. Si es otra cosa, null.
function leer(png) {
  if (png.length < 33 || !png.subarray(0, 8).equals(FIRMA)) return null;
  const ancho = png.readUInt32BE(16), alto = png.readUInt32BE(20), bits = png[24], tipo = png[25];
  if (bits !== 8 || png[28] !== 0 || (tipo !== 2 && tipo !== 6)) return null;
  const datos = [];
  for (let p = 8; p < png.length;) {
    const largo = png.readUInt32BE(p), nombre = png.toString("latin1", p + 4, p + 8);
    if (nombre === "IDAT") datos.push(png.subarray(p + 8, p + 8 + largo));
    if (nombre === "tRNS") return null;
    p += 12 + largo;
  }
  const crudo = zlib.inflateSync(Buffer.concat(datos)), n = tipo === 6 ? 4 : 3, fila = ancho * n;
  const px = Buffer.alloc(ancho * alto * 4), previa = Buffer.alloc(fila), actual = Buffer.alloc(fila);
  for (let y = 0; y < alto; y++) {
    const o = y * (fila + 1), filtro = crudo[o];
    for (let i = 0; i < fila; i++) {
      const a = i >= n ? actual[i - n] : 0, b = previa[i], c = i >= n ? previa[i - n] : 0;
      let s = 0;
      if (filtro === 1) s = a;
      else if (filtro === 2) s = b;
      else if (filtro === 3) s = (a + b) >> 1;
      else if (filtro === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); s = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      actual[i] = crudo[o + 1 + i] + s;
    }
    for (let x = 0; x < ancho; x++) { const d = (y * ancho + x) * 4, e = x * n; px[d] = actual[e]; px[d + 1] = actual[e + 1]; px[d + 2] = actual[e + 2]; px[d + 3] = n === 4 ? actual[e + 3] : 255; }
    actual.copy(previa);
  }
  return { ancho, alto, px };
}

// Propio: zlib.crc32 recién existe en Node 22 y la PC puede tener uno más viejo.
const TABLA = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc32 = (b) => { let c = 0xffffffff; for (const x of b) c = TABLA[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const trozo = (nombre, datos) => {
  const b = Buffer.alloc(12 + datos.length);
  b.writeUInt32BE(datos.length, 0); b.write(nombre, 4, "latin1"); datos.copy(b, 8);
  b.writeUInt32BE(crc32(b.subarray(4, 8 + datos.length)), 8 + datos.length);
  return b;
};

// Los colores se comparan ya multiplicados por su transparencia: es lo que se ve. Uno casi transparente pesa poco.
function paleta(puntos, pesos, n, max) {
  // 1. Corte por la mediana: parte siempre la caja con más error.
  const caja = (idx) => {
    let w = 0; const m = [0, 0, 0, 0], v = [0, 0, 0, 0];
    for (const i of idx) { const q = pesos[i]; w += q; for (let c = 0; c < 4; c++) m[c] += q * puntos[i * 4 + c]; }
    for (let c = 0; c < 4; c++) m[c] /= w;
    for (const i of idx) for (let c = 0; c < 4; c++) { const d = puntos[i * 4 + c] - m[c]; v[c] += pesos[i] * d * d; }
    const eje = v.indexOf(Math.max(...v));
    return { idx, m, eje, error: v[eje], corte: m[eje] };
  };
  const cajas = [caja(Array.from({ length: n }, (_, i) => i))];
  while (cajas.length < max) {
    let k = 0; for (let i = 1; i < cajas.length; i++) if (cajas[i].error > cajas[k].error) k = i;
    const { idx, eje, corte, error } = cajas[k];
    if (error < 1e-6) break;
    const a = [], b = []; for (const i of idx) (puntos[i * 4 + eje] <= corte ? a : b).push(i);
    if (!a.length || !b.length) { cajas[k].error = 0; continue; }
    cajas[k] = caja(a); cajas.push(caja(b));
  }
  const pal = new Float32Array(cajas.length * 4); cajas.forEach(({ m }, k) => pal.set(m, k * 4));
  // 2. Unas vueltas de k-medias, para acomodar cada color al centro de los que representa.
  const K = cajas.length;
  for (let vuelta = 0; vuelta < 4; vuelta++) {
    const suma = new Float64Array(K * 5), cerca = buscador(pal, K);
    for (let i = 0; i < n; i++) { const k = cerca(puntos[i * 4], puntos[i * 4 + 1], puntos[i * 4 + 2], puntos[i * 4 + 3]), q = pesos[i]; for (let c = 0; c < 4; c++) suma[k * 5 + c] += q * puntos[i * 4 + c]; suma[k * 5 + 4] += q; }
    for (let k = 0; k < K; k++) if (suma[k * 5 + 4]) for (let c = 0; c < 4; c++) pal[k * 4 + c] = suma[k * 5 + c] / suma[k * 5 + 4];
  }
  return pal;
}

// Color más parecido: la paleta ordenada por verde deja cortar la búsqueda enseguida.
function buscador(pal, K) {
  const orden = Array.from({ length: K }, (_, i) => i).sort((a, b) => pal[a * 4 + 1] - pal[b * 4 + 1]);
  const o = new Float32Array(K * 4); orden.forEach((k, i) => { for (let c = 0; c < 4; c++) o[i * 4 + c] = pal[k * 4 + c]; });
  return (r, g, b, a) => {
    let lo = 0, hi = K; while (lo < hi) { const m = (lo + hi) >> 1; if (o[m * 4 + 1] < g) lo = m + 1; else hi = m; }
    let mejor = 0, dist = Infinity, i = lo - 1, j = lo;
    const ver = (q) => { const p = q * 4, dr = o[p] - r, dg = o[p + 1] - g, db = o[p + 2] - b, da = o[p + 3] - a, d = dr * dr + dg * dg + db * db + da * da; if (d < dist) { dist = d; mejor = q; } };
    while (i >= 0 || j < K) {
      if (i >= 0) { const d = g - o[i * 4 + 1]; if (d * d >= dist) i = -1; else ver(i--); }
      if (j < K) { const d = o[j * 4 + 1] - g; if (d * d >= dist) j = K; else ver(j++); }
    }
    return orden[mejor];
  };
}

// tope: error que se acepta, en niveles de 0 a 255 (ver notaria()).
function achicar(png, { tope = 1.8, max = 256 } = {}) {
  const im = leer(png); if (!im) return png;
  const { ancho, alto, px } = im, total = ancho * alto, pre = new Float32Array(total * 4), cuenta = new Map();
  for (let i = 0; i < total; i++) {
    const a = px[i * 4 + 3], f = a / 255; for (let c = 0; c < 3; c++) pre[i * 4 + c] = px[i * 4 + c] * f; pre[i * 4 + 3] = a;
    const clave = a ? ((px[i * 4] << 24) | (px[i * 4 + 1] << 16) | (px[i * 4 + 2] << 8) | a) >>> 0 : 0, q = cuenta.get(clave); if (q) q[1]++; else cuenta.set(clave, [i, 1]);
  }
  const exacta = cuenta.size <= max, lista = [...cuenta.values()], n = lista.length, puntos = new Float32Array(n * 4), pesos = new Float32Array(n);
  lista.forEach(([i, w], k) => { for (let c = 0; c < 4; c++) puntos[k * 4 + c] = pre[i * 4 + c]; pesos[k] = Math.sqrt(w); });
  const pal = exacta ? puntos : paleta(puntos, pesos, n, max);
  // Colores finales, de vuelta sin multiplicar. Los transparentes van primero (así tRNS queda corto).
  const K = pal.length / 4, col = Array.from({ length: K }, (_, k) => { const a = Math.round(pal[k * 4 + 3]), f = a ? 255 / a : 0; return [0, 1, 2].map((c) => (exacta && a ? px[lista[k][0] * 4 + c] : Math.max(0, Math.min(255, Math.round(pal[k * 4 + c] * f))))).concat(a); });
  col.sort((p, q) => p[3] - q[3] || p[0] + p[1] + p[2] - q[0] - q[1] - q[2]);
  const fin = new Float32Array(K * 4); col.forEach(([r, g, b, a], k) => { const f = a / 255; fin.set([r * f, g * f, b * f, a], k * 4); });
  // Tramado de Floyd–Steinberg en zigzag. Sólo cuando faltan colores, y nunca sobre lo transparente del todo.
  const cerca = buscador(fin, K), ind = Buffer.alloc(total), F = exacta ? 0 : 0.85;
  let act = new Float32Array((ancho + 2) * 4), sig = new Float32Array((ancho + 2) * 4); const v = [0, 0, 0, 0];
  for (let y = 0; y < alto; y++) {
    const s = y % 2 ? -1 : 1;
    for (let q = 0; q < ancho; q++) {
      const x = s > 0 ? q : ancho - 1 - q, i = y * ancho + x, e = (x + 1) * 4;
      const vacio = pre[i * 4 + 3] === 0;
      for (let c = 0; c < 4; c++) v[c] = vacio ? 0 : pre[i * 4 + c] + F * Math.max(-24, Math.min(24, act[e + c]));
      if (!vacio && pre[i * 4 + 3] === 255) v[3] = 255;
      const k = cerca(v[0], v[1], v[2], v[3]); ind[i] = k;
      if (!F || vacio) continue;
      for (let c = 0; c < 4; c++) { const d = v[c] - fin[k * 4 + c]; act[e + s * 4 + c] += d * 7 / 16; sig[e - s * 4 + c] += d * 3 / 16; sig[e + c] += d * 5 / 16; sig[e + s * 4 + c] += d / 16; }
    }
    [act, sig] = [sig, act]; sig.fill(0);
  }
  if (!exacta && notaria(pre, fin, ind, ancho, alto) > tope) return png;
  // Con paleta, el filtro "ninguno" es casi siempre el mejor.
  const crudo = Buffer.alloc(alto * (ancho + 1)); for (let y = 0; y < alto; y++) ind.copy(crudo, y * (ancho + 1) + 1, y * ancho, (y + 1) * ancho);
  const cab = Buffer.alloc(13); cab.writeUInt32BE(ancho, 0); cab.writeUInt32BE(alto, 4); cab[8] = 8; cab[9] = 3;
  const alfas = col.filter((c) => c[3] < 255).map((c) => c[3]);
  const nuevo = Buffer.concat([FIRMA, trozo("IHDR", cab), trozo("PLTE", Buffer.from(col.flatMap((c) => c.slice(0, 3)))), ...(alfas.length ? [trozo("tRNS", Buffer.from(alfas))] : []), trozo("IDAT", zlib.deflateSync(crudo, { level: 9, memLevel: 9 })), trozo("IEND", Buffer.alloc(0))]);
  return nuevo.length < png.length * 0.97 ? nuevo : png;
}

// Cuánto se notaría: compara el promedio de cada cuadrito de 4 × 4 (a la distancia de la muñeca el ojo mezcla el
// tramado) y devuelve el error que supera sólo el 1 % de los cuadritos.
function notaria(pre, fin, ind, ancho, alto) {
  const err = [];
  for (let y = 0; y < alto; y += 4) for (let x = 0; x < ancho; x += 4) {
    const d = [0, 0, 0, 0]; let n = 0;
    for (let j = y; j < Math.min(alto, y + 4); j++) for (let i = x; i < Math.min(ancho, x + 4); i++) { const p = j * ancho + i; n++; for (let c = 0; c < 4; c++) d[c] += pre[p * 4 + c] - fin[ind[p] * 4 + c]; }
    err.push(Math.sqrt((d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) / 3) / n);
  }
  err.sort((a, b) => a - b);
  return err[Math.floor(err.length * 0.99)] || 0;
}

module.exports = { achicar, leer };

if (require.main === module) {
  const lista = [], entrar = (r) => { if (fs.statSync(r).isDirectory()) { for (const f of fs.readdirSync(r)) if (f !== "build") entrar(path.join(r, f)); } else if (r.endsWith(".png")) lista.push(r); };
  process.argv.slice(2).forEach(entrar);
  if (!lista.length) { console.error("Uso: node scripts/png.cjs carpeta-o-archivo.png [...]"); process.exit(1); }
  let antes = 0, despues = 0, n = 0;
  for (const r of lista) { const a = fs.readFileSync(r), b = achicar(a); antes += a.length; despues += b.length; if (b !== a) { fs.writeFileSync(r, b); n++; } }
  console.log(`${n} de ${lista.length} PNG achicados: ${(antes / 1048576).toFixed(1)} → ${(despues / 1048576).toFixed(1)} MB`);
}
