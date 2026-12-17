// Piezas compartidas de las caras retro (mascota, aventura…). Todo lo global empieza con RT_.
// Dibuja arte de píxeles desde filas de texto: cada letra es un color de la paleta ("." = nada). e = tamaño del píxel.
// hueco: deja ese margen entre puntos (pantallas de matriz de puntos).
const RT_px = (g, filas, pal, x, y, e = 4, hueco = 0) => {
  filas.forEach((f, j) => [...f].forEach((ch, i) => { const c = pal[ch]; if (c) { g.fillStyle = c; g.fillRect(x + i * e, y + j * e, e - hueco, e - hueco); } }));
};
// Lienzo chico con un dibujo de píxeles.
const RT_sprite = (filas, pal, e = 4, hueco = 0) => {
  const c = T.lienzo(Math.max(...filas.map((f) => f.length)) * e, filas.length * e);
  RT_px(T.g(c), filas, pal, 0, 0, e, hueco); return c;
};
// Cuenta que vale 255 si se cumple la condición y 0 si no.
const RT_si = (cond, a = 255) => `(${cond}) ? ${a} : 0`;
// Capa de degradé suave: se guarda a un tercio del tamaño (pesa mucho menos) y el reloj la estira.
const RT_tercio = (c) => { const k = T.lienzo(Math.round(c.width / 3), Math.round(c.height / 3)), g = T.g(k); g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, k.width, k.height); return k; };
