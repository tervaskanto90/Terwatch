// Piezas compartidas de las caras de memes (todobien, guau, pasitos, pantallazo, cargando, michi).
// Todo lo global empieza con MM_.

// Figura de historieta: relleno y contorno grueso. camino(g) arma el trazo.
const MM_figura = (g, camino, relleno, { borde = "#2a1408", ancho = 3 } = {}) => {
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  camino(g); if (relleno) { g.fillStyle = relleno; g.fill(); }
  if (ancho) { g.strokeStyle = borde; g.lineWidth = ancho; g.stroke(); }
  g.restore();
};
const MM_ovalo = (g, cx, cy, rx, ry, giro = 0) => { g.beginPath(); g.ellipse(cx, cy, rx, ry, giro, 0, Math.PI * 2); };

// Tira de lluvia que se repite cada "alto" píxeles (para T.xml.cinta con dy = alto): lienzo de ancho × 2·alto.
const MM_lluvia = (ancho, alto, n, { semilla = 4, color = "rgba(220,235,255,.7)", largo = 14, caida = 3, grosor = 1.2 } = {}) => {
  const c = T.lienzo(ancho, alto * 2), g = T.g(c), az = T.azar(semilla);
  g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = az() * ancho, y = az() * alto, l = largo * (0.6 + az() * 0.7);
    g.strokeStyle = color; g.lineWidth = grosor * (0.6 + az() * 0.8); g.globalAlpha = 0.45 + az() * 0.55;
    for (const o of [-alto, 0, alto, 2 * alto]) { g.beginPath(); g.moveTo(x, y + o); g.lineTo(x - caida * (l / largo), y + o + l); g.stroke(); }
  }
  return c;
};

// Nieve que se repite cada "alto" píxeles.
const MM_nieve = (ancho, alto, n, { semilla = 8, color = "#ffffff" } = {}) => {
  const c = T.lienzo(ancho, alto * 2), g = T.g(c), az = T.azar(semilla);
  for (let i = 0; i < n; i++) {
    const x = az() * ancho, y = az() * alto, r = 1 + az() * 2.2;
    g.fillStyle = color; g.globalAlpha = 0.5 + az() * 0.5;
    for (const o of [-alto, 0, alto, 2 * alto]) { T.disco(g, x, y + o, r); g.fill(); }
  }
  return c;
};

// Parpadeo: prendido la mitad de cada "periodo" segundos.
const MM_parpadeo = (periodo = 1, a = 255) => `fract([SECOND_MILLISECOND] / ${periodo}) < 0.5 ? ${a} : 0`;

// Viñeta redonda oscura sobre un lienzo de 450.
const MM_vineta = (g, fuerza = 0.5, desde = 0.55) => {
  g.save(); g.fillStyle = T.radial(g, T.C, T.C, 228, [[0, "rgba(0,0,0,0)"], [desde, "rgba(0,0,0,0)"], [1, `rgba(0,0,0,${fuerza})`]]); g.fillRect(0, 0, 450, 450); g.restore();
};
