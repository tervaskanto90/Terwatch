// Piezas compartidas de las caras de clima, cielo y bichos (ventana, horizonte, carpincho, bola, pecera, parrilla):
// nubes, lluvia, nieve, estrellas, sol y luna, madera, y las cuentas que las mueven.
const CL_P = {};

// Nube esponjosa: bolas unidas, sombreadas de arriba (luz) a abajo (sombra).
CL_P.nube = (g, x, y, s, { luz = "#ffffff", sombra = "#b9c7da", alfa = 1, semilla = 1, blur = 1.2 } = {}) => {
  const m = Math.ceil(s * 2.4), c = T.lienzo(m * 2, m * 2), k = T.g(c), az = T.azar(semilla);
  k.fillStyle = "#fff";
  const n = 6;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), cx = m + (t - 0.5) * s * 2.2, r = s * (0.36 + 0.42 * Math.sin(Math.PI * t) + az() * 0.14), cy = m - r * 0.55 + az() * s * 0.1;
    T.disco(k, cx, cy, r); k.fill();
  }
  T.caja(k, m - s * 1.4, m - s * 0.45, s * 2.8, s * 0.62, s * 0.31); k.fill();
  k.globalCompositeOperation = "source-atop";
  k.fillStyle = T.lineal(k, 0, m - s * 1.25, 0, m + s * 0.22, [[0, luz], [0.5, luz], [1, sombra]]); k.fillRect(0, 0, m * 2, m * 2);
  g.save(); g.globalAlpha = alfa; g.filter = `blur(${blur}px)`; g.drawImage(c, x - m, y - m); g.restore();
};
// Cinta de nubes: lienzo de 2·W de ancho con el mismo dibujo dos veces (se corre W por ciclo y no se nota el salto).
// lista: [[x, y, tamaño, opciones], ...] con x dentro de 0…W.
CL_P.cintaNubes = (W, H, lista) => {
  const c = T.lienzo(W * 2, H), g = T.g(c);
  for (const [x, y, s, o] of lista) for (const k of [-1, 0, 1, 2]) CL_P.nube(g, x + k * W, y, s, o);
  return c;
};
// Lluvia: lienzo W × 2·H con las mismas rayas dos veces (se corre H hacia abajo por ciclo).
CL_P.lluvia = (W, H, n, { semilla = 3, largo = 16, incl = 3, alfa = 0.55, grosor = 1.1, color = "220,235,255" } = {}) => {
  const c = T.lienzo(W, H * 2), g = T.g(c), az = T.azar(semilla);
  g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = az() * W, y = az() * H, l = largo * (0.6 + az() * 0.8), a = alfa * (0.35 + az() * 0.65);
    g.strokeStyle = `rgba(${color},${a})`; g.lineWidth = grosor * (0.6 + az() * 0.7);
    for (const o of [-H, 0, H, 2 * H]) { g.beginPath(); g.moveTo(x, y + o); g.lineTo(x - incl * (l / largo), y + o + l); g.stroke(); }
  }
  return c;
};
// Nieve: lienzo W × 2·H con los mismos copos dos veces.
CL_P.nieve = (W, H, n, { semilla = 5, rmin = 0.8, rmax = 2.2, alfa = 0.9 } = {}) => {
  const c = T.lienzo(W, H * 2), g = T.g(c), az = T.azar(semilla);
  for (let i = 0; i < n; i++) {
    const x = az() * W, y = az() * H, r = rmin + az() * (rmax - rmin), a = alfa * (0.45 + az() * 0.55);
    for (const o of [-H, 0, H, 2 * H]) {
      g.fillStyle = T.radial(g, x, y + o, r * 1.6, [[0, `rgba(255,255,255,${a})`], [0.55, `rgba(255,255,255,${a * 0.75})`], [1, "rgba(255,255,255,0)"]]);
      T.disco(g, x, y + o, r * 1.6); g.fill();
    }
  }
  return c;
};
CL_P.estrellas = (g, x, y, w, h, n, semilla = 11) => {
  const az = T.azar(semilla);
  for (let i = 0; i < n; i++) {
    const sx = x + az() * w, sy = y + az() * h, r = 0.35 + az() * az() * 1.3, a = 0.35 + az() * 0.65;
    g.fillStyle = `rgba(${235 + az() * 20},${235 + az() * 20},255,${a})`; T.disco(g, sx, sy, r); g.fill();
    if (r > 1.15) { g.strokeStyle = `rgba(255,255,255,${a * 0.5})`; g.lineWidth = 0.5; g.beginPath(); g.moveTo(sx - r * 3, sy); g.lineTo(sx + r * 3, sy); g.moveTo(sx, sy - r * 3); g.lineTo(sx, sy + r * 3); g.stroke(); }
  }
};
// Sol con resplandor (lienzo cuadrado de "tam"; el disco ocupa el tercio del medio).
CL_P.sol = (tam, { centro = "#fffbe0", borde = "#ffd45a", halo = "255,214,110" } = {}) => {
  const c = T.lienzo(tam, tam), g = T.g(c), m = tam / 2, r = tam * 0.19;
  g.fillStyle = T.radial(g, m, m, m, [[0, `rgba(${halo},.95)`], [0.38, `rgba(${halo},.42)`], [0.7, `rgba(${halo},.12)`], [1, `rgba(${halo},0)`]]); g.fillRect(0, 0, tam, tam);
  g.fillStyle = T.radial(g, m, m, r, [[0, centro], [0.75, centro], [1, borde]]); T.disco(g, m, m, r); g.fill();
  return c;
};
// Luna llena con mares y cráteres, y un halo frío.
CL_P.luna = (tam, { semilla = 4 } = {}) => {
  const c = T.lienzo(tam, tam), g = T.g(c), m = tam / 2, r = tam * 0.27, az = T.azar(semilla);
  g.fillStyle = T.radial(g, m, m, m, [[0, "rgba(190,210,255,.55)"], [0.5, "rgba(170,195,255,.16)"], [1, "rgba(170,195,255,0)"]]); g.fillRect(0, 0, tam, tam);
  g.save(); T.disco(g, m, m, r); g.clip();
  g.fillStyle = T.radial(g, m, m, r * 1.25, [[0, "#fdfbf0"], [0.7, "#e6e4d6"], [1, "#b9bcc4"]], m - r * 0.35, m - r * 0.4); g.fillRect(0, 0, tam, tam);
  for (let i = 0; i < 9; i++) {
    const a = az() * Math.PI * 2, d = az() * r * 0.8, x = m + Math.cos(a) * d, y = m + Math.sin(a) * d, rr = r * (0.08 + az() * 0.2);
    g.fillStyle = `rgba(120,125,140,${0.14 + az() * 0.16})`; T.disco(g, x, y, rr); g.fill();
    g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 0.6; g.beginPath(); g.arc(x, y, rr, 0.3, 2.2); g.stroke();
  }
  g.restore();
  return c;
};
// Madera con vetas. trazo(): arma el camino; caja [x, y, w, h] que lo contiene.
CL_P.madera = (g, trazo, [x, y, w, h], { claro = "#b98652", oscuro = "#7a4f2a", vertical = false, semilla = 7, vetas = 60 } = {}) => {
  g.save(); trazo(); g.clip();
  g.fillStyle = vertical ? T.lineal(g, x, 0, x + w, 0, [[0, claro], [1, oscuro]]) : T.lineal(g, 0, y, 0, y + h, [[0, claro], [1, oscuro]]);
  g.fillRect(x, y, w, h);
  const az = T.azar(semilla);
  for (let i = 0; i < vetas; i++) {
    const t = az(), d = (az() - 0.5) * 5;
    g.strokeStyle = az() < 0.5 ? `rgba(255,225,180,${az() * 0.16})` : `rgba(40,18,5,${az() * 0.24})`; g.lineWidth = 0.5 + az() * 1.2;
    g.beginPath();
    if (vertical) { const xx = x + t * w; g.moveTo(xx, y); g.bezierCurveTo(xx + d, y + h * 0.3, xx - d, y + h * 0.7, xx + d * 0.5, y + h); }
    else { const yy = y + t * h; g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy + d, x + w * 0.7, yy - d, x + w, yy + d * 0.5); }
    g.stroke();
  }
  g.restore();
};
// Copia teñida: la misma silueta de un lienzo, pintada de un color (para oscurecer de noche o entibiar al atardecer).
CL_P.silueta = (lienzo, color, alfa = 1) => {
  const c = T.lienzo(lienzo.width, lienzo.height), g = T.g(c);
  g.drawImage(lienzo, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
  if (alfa < 1) { const d = T.lienzo(c.width, c.height), k = T.g(d); k.globalAlpha = alfa; k.drawImage(c, 0, 0); return d; }
  return c;
};
// Recorte a la pantalla redonda.
CL_P.redondo = (c) => { T.g(c).fillStyle = "#000"; T.recortarDisco(c, 225); return c; };

// Media resolución: para capas suaves (degradés, velos, luces) que el reloj estira sin que se note.
CL_P.mitad = (c) => { const d = T.lienzo(Math.round(c.width / 2), Math.round(c.height / 2)), g = T.g(d); g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, d.width, d.height); return d; };

// --- cuentas ---
// Destello breve (0…1) una vez por periodo: sólo cuando el seno pasa cerca de su pico.
CL_P.destello = (periodo, fase = 0, agudeza = 60) => `clamp(${T.anim.onda(periodo, fase)} * ${agudeza} - ${agudeza - 1}, 0, 1)`;
// Relámpagos: dos destellos seguidos cada 10 s y otro suelto, sólo con tormenta. Da un alfa de 0 a "a".
CL_P.relampago = (a = 230) => `${T.clima.es(T.clima.TORMENTA)} ? clamp(${CL_P.destello(10, 0)} + ${CL_P.destello(10, 0.035, 90)} * 0.7 + ${CL_P.destello(15, 0.4, 80)} * 0.8, 0, 1) * ${a} : 0`;
// Hay dato de clima (sin dato la condición vale 0).
CL_P.HAY_CLIMA = "[WEATHER.CONDITION] > 0";
// Hace frío: menos de "grados" Celsius (o su equivalente si el reloj está en Fahrenheit). Sólo con dato de clima.
CL_P.frio = (grados = 10) => `([WEATHER.CONDITION] > 0 && [WEATHER.TEMPERATURE] < ${grados} + clamp([WEATHER.TEMPERATURE_UNIT] - 1, 0, 1) * ${Math.round(grados * 0.8 + 32 - grados)})`;
CL_P.MAL_TIEMPO = [T.clima.NUBLADO, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA];

// --- partes ---
// Astro que cruza el cielo en arco: de (x0, base) a (x1, base) subiendo "alto" en el medio. cuenta: 0…1 (T.luz.SOL / LUNA).
CL_P.astro = (nombre, recurso, tam, { x0, x1, base, alto, cuenta, alfa, ox = 0, oy = 0 }) =>
  T.xml.imagen(nombre, recurso, { x: Math.round(ox + x0 - tam / 2), y: Math.round(oy + base - tam / 2), w: tam, h: tam, alpha: 0,
    extra: T.xml.transform("x", `${ox + x0 - tam / 2} + (${cuenta}) * ${x1 - x0}`) + T.xml.transform("y", `${oy + base - tam / 2} - sin((${cuenta}) * 3.14159) * ${alto}`) + T.xml.transform("alpha", alfa) });
// La hora en texto vivo con una sombra debajo (el mismo texto, corrido y oscuro) para que se lea sobre cualquier fondo.
CL_P.hora = (nombre, x, y, w, h, { fuente, tam, color = "#FFFFFF", sombra = "#000000", alfaSombra = 120, dx = 0, dy = 3, formato = "%d:%02d", alinear = "CENTER", espaciado } = {}) => {
  const t = () => T.xml.plantilla(formato, ["[HOUR_0_23]", "[MINUTE]"]);
  return [
    ...(alfaSombra ? [T.xml.texto(nombre + "_s", x + dx, y + dy, w, h, t(), { fuente, tam, color: sombra, alinear, espaciado, alpha: alfaSombra })] : []),
    T.xml.texto(nombre, x, y, w, h, t(), { fuente, tam, color, alinear, espaciado }),
  ];
};
// Texto vivo con sombra (para temperatura, estado del tiempo, etc.). si: cuenta que lo muestra o lo esconde.
CL_P.rotulo = (nombre, x, y, w, h, contenido, { alfaSombra = 130, sombra = "#000000", dy = 2, si, ...o } = {}) => {
  const ex = (a) => (si ? T.xml.transform("alpha", `${si} ? ${a} : 0`) : "");
  return [
    ...(alfaSombra ? [T.xml.texto(nombre + "_s", x, y + dy, w, h, contenido, { ...o, color: sombra, alpha: si ? 0 : alfaSombra, extra: ex(alfaSombra) })] : []),
    T.xml.texto(nombre, x, y, w, h, contenido, { ...o, alpha: si ? 0 : undefined, extra: ex(255) }),
  ];
};
// Sólo se ve si hay dato de clima.
CL_P.siHayClima = (a = 255) => T.xml.transform("alpha", `${CL_P.HAY_CLIMA} ? ${a} : 0`);
CL_P.TEMP = () => T.xml.plantilla("%d°", ["[WEATHER.TEMPERATURE]"]);
CL_P.TEMP_Y_ESTADO = () => T.xml.plantilla("%d° · %s", ["[WEATHER.TEMPERATURE]", "[WEATHER.CONDITION_NAME]"]);
