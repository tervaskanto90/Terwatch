// Piezas compartidas de las caras de fantasía (anillo, comarca, ojo, viaje, puerta, almenaras). Todo empieza con TM_.

// Texto en español pasado a runas (futhark antiguo, letra por letra). El espacio es el punto separador.
const TM_MAPA = { A: "ᚨ", B: "ᛒ", C: "ᚲ", D: "ᛞ", E: "ᛖ", F: "ᚠ", G: "ᚷ", H: "ᚺ", I: "ᛁ", J: "ᛃ", K: "ᚲ", L: "ᛚ", M: "ᛗ", N: "ᚾ", O: "ᛟ", P: "ᛈ",
  Q: "ᚲ", R: "ᚱ", S: "ᛊ", T: "ᛏ", U: "ᚢ", V: "ᚹ", W: "ᚹ", X: "ᛉ", Y: "ᛃ", Z: "ᛉ", " ": "᛫" };
const TM_runas = (s) => [...s.toUpperCase()].map((ch) => TM_MAPA[ch] || "").join("");

// Ruido suave (fractal) de 0 a 1: TM_ruido(semilla)(x, y, octavas).
const TM_ruido = (semilla) => {
  const az = T.azar(semilla), tab = new Float32Array(65536);
  for (let i = 0; i < 65536; i++) tab[i] = az();
  const s = (t) => t * t * (3 - 2 * t), a = (i, j) => tab[((j & 255) << 8) | (i & 255)];
  const base = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = s(x - xi), fy = s(y - yi);
    return a(xi, yi) * (1 - fx) * (1 - fy) + a(xi + 1, yi) * fx * (1 - fy) + a(xi, yi + 1) * (1 - fx) * fy + a(xi + 1, yi + 1) * fx * fy;
  };
  return (x, y, oct = 4) => { let v = 0, amp = 0.5, f = 1, tot = 0; for (let o = 0; o < oct; o++) { v += base(x * f, y * f) * amp; tot += amp; amp *= 0.5; f *= 2; } return v / tot; };
};
// Textura: aclara y oscurece con ruido suave lo ya pintado (piedra, pergamino, pasto). tinte: [r, g, b] que pesa cada canal.
const TM_textura = (c, { escala = 40, amp = 30, semilla = 7, oct = 4, tinte = [1, 1, 1], ex = 1, ey = 1 } = {}) => {
  const g = T.g(c), im = g.getImageData(0, 0, c.width, c.height), d = im.data, n = TM_ruido(semilla);
  for (let y = 0, i = 0; y < c.height; y++) for (let x = 0; x < c.width; x++, i += 4) {
    if (!d[i + 3]) continue;
    const v = (n((x / escala) * ex, (y / escala) * ey, oct) - 0.5) * 2 * amp;
    d[i] += v * tinte[0]; d[i + 1] += v * tinte[1]; d[i + 2] += v * tinte[2];
  }
  g.putImageData(im, 0, 0);
};
// Recorta un lienzo a lo que tiene pintado. Devuelve { img, x, y, w, h } (enteros) para ubicar la parte.
const TM_recorte = (c, margen = 2) => {
  const d = T.g(c).getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
  for (let y = 0, i = 3; y < c.height; y++) for (let x = 0; x < c.width; x++, i += 4) if (d[i] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) { x0 = y0 = 0; x1 = y1 = 1; }
  x0 = Math.max(0, x0 - margen); y0 = Math.max(0, y0 - margen); x1 = Math.min(c.width - 1, x1 + margen); y1 = Math.min(c.height - 1, y1 + margen);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, img = T.lienzo(w, h); T.g(img).drawImage(c, -x0, -y0);
  return { img, x: x0, y: y0, w, h };
};
// Lluvia: tira de 450 × 900 que se repite cada 450 (para T.xml.cinta con y: -450, h: 900, dy: 450).
const TM_lluvia = ({ semilla = 2, n = 230, color = "210,225,255", inclinacion = 4, largo = 16 } = {}) => {
  const c = T.lienzo(450, 900), g = T.g(c), az = T.azar(semilla);
  g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = az() * 460 - 5, y = az() * 450, l = largo * (0.6 + az() * 0.8), a = 0.18 + az() * 0.4;
    g.strokeStyle = `rgba(${color},${a})`; g.lineWidth = 0.7 + az() * 0.8;
    for (const o of [-450, 0, 450, 900]) { g.beginPath(); g.moveTo(x, y + o); g.lineTo(x - inclinacion * (l / largo), y + o + l); g.stroke(); }
  }
  return c;
};
// Nieve: tira de 225 × 450 (se estira al doble) que se repite cada 225 de su alto.
const TM_nieve = ({ semilla = 4, n = 120 } = {}) => {
  const c = T.lienzo(225, 450), g = T.g(c), az = T.azar(semilla);
  for (let i = 0; i < n; i++) {
    const x = az() * 225, y = az() * 225, r = 0.5 + az() * 1.3, a = 0.35 + az() * 0.6;
    for (const o of [-225, 0, 225, 450]) { g.fillStyle = T.radial(g, x, y + o, r * 1.6, [[0, `rgba(255,255,255,${a})`], [0.5, `rgba(255,255,255,${a * 0.6})`], [1, "rgba(255,255,255,0)"]]); T.disco(g, x, y + o, r * 1.6); g.fill(); }
  }
  return c;
};
// Capas de lluvia y de nieve que caen sólo con ese clima. Agrega las imágenes y devuelve las partes.
const TM_precipitacion = (imagenes, { lluvia = {}, nieve = {}, alfaLluvia = 255, alfaNieve = 255 } = {}) => {
  imagenes.tm_lluvia = TM_lluvia(lluvia); imagenes.tm_nieve = TM_nieve(nieve);
  return [
    T.clima.capa("llueve", [T.clima.LLUVIA, T.clima.TORMENTA], [T.xml.cinta("lluvia", "tm_lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })], alfaLluvia),
    T.clima.capa("nieva", [T.clima.NIEVE], [
      T.xml.cinta("nieve_a", "tm_nieve", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(6) }),
      T.xml.cinta("nieve_b", "tm_nieve", { x: -120, y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(10, 0.4), alpha: 170 })], alfaNieve),
  ];
};
// Estrellas sueltas donde "dentro(x, y)" diga que sí.
const TM_estrellas = (g, n, semilla, dentro = () => true, { color = "255,255,255", rmax = 1.5 } = {}) => {
  const az = T.azar(semilla);
  for (let i = 0; i < n * 4 && n > 0; i++) {
    const x = az() * 450, y = az() * 450, r = 0.35 + az() * az() * rmax, a = 0.35 + az() * 0.65;
    if (!dentro(x, y)) continue; n--;
    g.fillStyle = `rgba(${color},${a})`; T.disco(g, x, y, r); g.fill();
    if (r > rmax * 0.75) { g.fillStyle = T.radial(g, x, y, r * 5, [[0, `rgba(${color},.35)`], [1, `rgba(${color},0)`]]); T.disco(g, x, y, r * 5); g.fill(); }
  }
};
// Llama: n cuadros de w × h con la base abajo al centro. El último cuadro empalma con el primero.
const TM_llamas = (n, w, h, { semilla = 1, lenguas = 5, ancho = 0.8, colores = ["#fff6c8", "#ffc23c", "#ff6a10", "#b81c00"], blur = 1.2 } = {}) => {
  const az = T.azar(semilla), L = Array.from({ length: lenguas }, (_, i) => ({ px: lenguas === 1 ? 0 : (i / (lenguas - 1) - 0.5), alto: 0.55 + az() * 0.45, f1: az(), f2: az(), v: 1 + Math.floor(az() * 2) }));
  return Array.from({ length: n }, (_, k) => {
    const c = T.lienzo(w, h), g = T.g(c), t = (k / n) * Math.PI * 2;
    g.filter = `blur(${blur}px)`; g.globalCompositeOperation = "lighter";
    const lengua = (bx, anchoB, alto, vaiven, paleta) => {
      const y0 = h - 2, tipX = bx + vaiven, tipY = y0 - alto;
      g.beginPath(); g.moveTo(bx - anchoB, y0);
      g.bezierCurveTo(bx - anchoB * 1.25, y0 - alto * 0.45, tipX - anchoB * 0.35, y0 - alto * 0.7, tipX, tipY);
      g.bezierCurveTo(tipX + anchoB * 0.2, y0 - alto * 0.6, bx + anchoB * 1.3, y0 - alto * 0.4, bx + anchoB, y0);
      g.closePath(); g.fillStyle = T.lineal(g, 0, y0, 0, tipY, paleta); g.fill();
    };
    for (const l of L) {
      const centro = 1 - Math.abs(l.px) * 1.1, alto = h * 0.95 * l.alto * (0.55 + 0.45 * centro) * (0.8 + 0.2 * Math.sin(t * l.v + l.f1 * 6.28));
      const bx = w / 2 + l.px * w * ancho * 0.8, vaiven = Math.sin(t + l.f2 * 6.28) * w * 0.07, ab = (w * ancho) / (lenguas + 1.2);
      lengua(bx, ab, alto, vaiven, [[0, colores[2]], [0.45, colores[2]], [0.8, colores[3]], [1, "rgba(120,10,0,0)"]]);
      lengua(bx, ab * 0.62, alto * 0.68, vaiven * 0.7, [[0, colores[1]], [0.6, colores[1]], [1, "rgba(255,120,20,0)"]]);
      lengua(bx, ab * 0.32, alto * 0.4, vaiven * 0.4, [[0, colores[0]], [0.6, colores[0]], [1, "rgba(255,220,120,0)"]]);
    }
    return c;
  });
};
// Halo de luz redondo (cuadrado de tam × tam).
const TM_halo = (tam, paradas) => { const c = T.lienzo(tam, tam), g = T.g(c); g.fillStyle = T.radial(g, tam / 2, tam / 2, tam / 2, paradas); g.fillRect(0, 0, tam, tam); return c; };
// Achica un lienzo de degradés suaves (pesa mucho menos); la parte lo estira otra vez a su tamaño.
const TM_chico = (c, factor = 2) => { const r = T.lienzo(Math.round(c.width / factor), Math.round(c.height / factor)), g = T.g(r); g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, r.width, r.height); return r; };
