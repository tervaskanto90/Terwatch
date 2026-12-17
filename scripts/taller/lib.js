// Taller de caras: dibuja con Canvas las capas de imagen de una cara (esfera, bisel, agujas, sombras).
// Corre dentro de Chromium (lo carga taller.cjs). Lienzo de 450 × 450, centro en (225, 225).
// La luz viene siempre de arriba a la izquierda: las sombras caen abajo a la derecha.
const T = {};
T.C = 225;
T.caras = {};
T.cara = (id, fn) => { T.caras[id] = fn; };

T.lienzo = (w = 450, h = 450) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
T.g = (c) => c.getContext("2d");
T.rad = (grados) => (grados * Math.PI) / 180;
// Punto a r del centro, en el ángulo del reloj (0° = las 12, horario).
T.pol = (r, grados, cx = T.C, cy = T.C) => [cx + r * Math.sin(T.rad(grados)), cy - r * Math.cos(T.rad(grados))];
T.azar = (semilla) => () => { // mulberry32
  let t = (semilla += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// Dibuja "como si fueran las 12" y lo gira al ángulo pedido.
T.girado = (g, grados, fn, cx = T.C, cy = T.C) => { g.save(); g.translate(cx, cy); g.rotate(T.rad(grados)); g.translate(-cx, -cy); fn(); g.restore(); };
T.disco = (g, cx, cy, r) => { g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); };
T.aro = (g, cx, cy, r0, r1) => { g.beginPath(); g.arc(cx, cy, r1, 0, Math.PI * 2); g.arc(cx, cy, r0, 0, Math.PI * 2, true); };
T.caja = (g, x, y, w, h, r = 0) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
T.poligono = (g, puntos) => { g.beginPath(); puntos.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };

T.lineal = (g, x0, y0, x1, y1, paradas) => { const p = g.createLinearGradient(x0, y0, x1, y1); paradas.forEach(([t, c]) => p.addColorStop(t, c)); return p; };
T.radial = (g, cx, cy, r, paradas, fx = cx, fy = cy) => { const p = g.createRadialGradient(fx, fy, 0, cx, cy, r); paradas.forEach(([t, c]) => p.addColorStop(t, c)); return p; };
T.conico = (g, cx, cy, grados, paradas) => { const p = g.createConicGradient(T.rad(grados - 90), cx, cy); paradas.forEach(([t, c]) => p.addColorStop(t, c)); return p; };

// Metales (de claro a oscuro, luz arriba-izquierda).
T.ACERO = [[0, "#fdfdfd"], [0.25, "#c9ced3"], [0.5, "#8e959c"], [0.72, "#e4e7ea"], [1, "#6f767d"]];
T.ORO_BLANCO = [[0, "#ffffff"], [0.3, "#d7dbde"], [0.55, "#9aa1a7"], [0.8, "#eef0f2"], [1, "#858c93"]];
T.ORO = [[0, "#fff3c4"], [0.3, "#e2c069"], [0.55, "#a47c2c"], [0.8, "#f1d78a"], [1, "#8a6620"]];
T.metal = (g, x, y, w, h, paradas = T.ACERO) => T.lineal(g, x, y, x + w, y + h, paradas);

// Dibuja fn con sombra proyectada (la sombra sola, sin tocar lo que dibuje fn después).
T.conSombra = (g, fn, { blur = 4, dx = 2, dy = 3, color = "rgba(0,0,0,.65)" } = {}) => {
  g.save(); g.shadowColor = color; g.shadowBlur = blur; g.shadowOffsetX = dx; g.shadowOffsetY = dy; fn(); g.restore();
};

// Grano: ruido fino sobre los píxeles ya pintados.
T.grano = (c, amp = 5, semilla = 1) => {
  const g = T.g(c), im = g.getImageData(0, 0, c.width, c.height), d = im.data, r = T.azar(semilla);
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const n = (r() - 0.5) * 2 * amp;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  g.putImageData(im, 0, 0);
};

// Recorta lo dibujado a un círculo (o a un aro).
T.recortarDisco = (c, r, r0 = 0, cx = T.C, cy = T.C) => {
  const g = T.g(c); g.save(); g.globalCompositeOperation = "destination-in";
  if (r0) { T.aro(g, cx, cy, r0, r); g.fill("evenodd"); } else { T.disco(g, cx, cy, r); g.fill(); }
  g.restore();
};

// Esfera "rayos de sol": cepillado radial con dos lóbulos de brillo.
T.rayosDeSol = (g, r, { color = "#12306e", brillo = 0.22, sombra = 0.45, giro = -40, rayas = 1400, semilla = 3, cx = T.C, cy = T.C } = {}) => {
  g.save(); T.disco(g, cx, cy, r); g.clip();
  g.fillStyle = color; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const b = (a) => `rgba(255,255,255,${a})`, n = (a) => `rgba(0,0,0,${a})`;
  g.fillStyle = T.conico(g, cx, cy, giro, [[0, b(brillo)], [0.1, b(brillo * 0.25)], [0.25, n(sombra)], [0.4, b(brillo * 0.2)],
    [0.5, b(brillo * 0.8)], [0.6, b(brillo * 0.2)], [0.75, n(sombra)], [0.9, b(brillo * 0.25)], [1, b(brillo)]]);
  g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const az = T.azar(semilla);
  for (let i = 0; i < rayas; i++) {
    const a = az() * 360, [x, y] = T.pol(r, a, cx, cy), [x0, y0] = T.pol(r * az() * 0.3, a, cx, cy);
    g.strokeStyle = az() < 0.5 ? b(az() * 0.07) : n(az() * 0.1); g.lineWidth = 0.4 + az() * 0.8;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke();
  }
  g.fillStyle = T.radial(g, cx, cy, r, [[0, "rgba(0,0,0,0)"], [0.7, "rgba(0,0,0,0.05)"], [1, "rgba(0,0,0,0.4)"]]);
  g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  g.restore();
};

// Aro de metal cepillado en círculo (bisel, caja).
T.cepilladoCircular = (g, r0, r1, { base = "#9aa0a6", semilla = 5, lineas = 60, cx = T.C, cy = T.C, contraste = 1 } = {}) => {
  g.save(); T.aro(g, cx, cy, r0, r1); g.clip("evenodd");
  g.fillStyle = base; g.fillRect(cx - r1, cy - r1, 2 * r1, 2 * r1);
  const b = (a) => `rgba(255,255,255,${a * contraste})`, n = (a) => `rgba(0,0,0,${a * contraste})`;
  g.fillStyle = T.conico(g, cx, cy, -45, [[0, b(0.75)], [0.08, b(0.2)], [0.22, n(0.45)], [0.38, b(0.1)], [0.5, b(0.55)],
    [0.58, b(0.1)], [0.72, n(0.5)], [0.9, b(0.15)], [1, b(0.75)]]);
  g.fillRect(cx - r1, cy - r1, 2 * r1, 2 * r1);
  const az = T.azar(semilla);
  for (let i = 0; i < lineas; i++) {
    const r = r0 + az() * (r1 - r0);
    g.strokeStyle = az() < 0.5 ? b(az() * 0.12) : n(az() * 0.14); g.lineWidth = 0.5 + az() * 0.7;
    g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
};

// Aro pulido (chaflán): un filo brillante con la luz arriba-izquierda.
T.chaflan = (g, r0, r1, { paradas = T.ACERO, cx = T.C, cy = T.C, invertido = false } = {}) => {
  g.save(); T.aro(g, cx, cy, r0, r1);
  const k = invertido ? -1 : 1;
  g.fillStyle = T.lineal(g, cx - k * r1 * 0.7, cy - k * r1 * 0.7, cx + k * r1 * 0.7, cy + k * r1 * 0.7, paradas);
  g.fill("evenodd"); g.restore();
};

// Escalón hundido: sombra interior arriba-izquierda y filo claro abajo-derecha (subesferas, ventanas).
T.hundido = (g, trazo, { fondo, prof = 3, cx, cy, r } = {}) => {
  g.save(); trazo(); if (fondo) { g.fillStyle = fondo; g.fill(); } g.clip();
  g.shadowColor = "rgba(0,0,0,.85)"; g.shadowBlur = prof * 2.2; g.shadowOffsetX = prof * 0.8; g.shadowOffsetY = prof;
  g.lineWidth = 6; g.strokeStyle = "#000";
  // Trazo por fuera del recorte: sólo se ve su sombra, hacia adentro.
  g.beginPath(); if (r) g.arc(cx, cy, r + 3, 0, Math.PI * 2); else trazo(3); g.stroke();
  g.restore();
};

// Texto. alinear: center | left | right. espaciado en px.
T.texto = (g, s, x, y, { fuente = "inter500", tam = 12, color = "#fff", espaciado = 0, alinear = "center", base = "middle" } = {}) => {
  g.save(); g.font = `${tam}px "${fuente}"`; g.letterSpacing = espaciado + "px"; g.fillStyle = color; g.textAlign = alinear; g.textBaseline = base;
  g.fillText(s, x + (alinear === "center" ? espaciado / 2 : 0), y); g.restore();
};
// Texto en arco. arriba: se lee por fuera, de izquierda a derecha, centrado en "grados". abajo=true: por la parte de abajo.
T.textoArco = (g, s, r, grados, { fuente = "inter500", tam = 12, color = "#fff", espaciado = 0, abajo = false, cx = T.C, cy = T.C } = {}) => {
  g.save(); g.font = `${tam}px "${fuente}"`; g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle";
  const letras = [...s], anchos = letras.map((l) => g.measureText(l).width + espaciado);
  const total = anchos.reduce((a, b) => a + b, 0) - espaciado;
  let pos = -total / 2;
  letras.forEach((l, i) => {
    const medio = pos + (anchos[i] - espaciado) / 2, ang = (medio / r) * (180 / Math.PI) * (abajo ? -1 : 1);
    g.save(); g.translate(cx, cy); g.rotate(T.rad(grados + ang)); g.translate(0, -r); if (abajo) g.rotate(Math.PI);
    g.fillText(l, 0, 0); g.restore();
    pos += anchos[i];
  });
  g.restore();
};

// Índice aplicado: marco de metal con relleno luminoso, apoyado sobre la esfera (con sombra).
// trazo(m): arma el camino achicado m píxeles hacia adentro.
T.aplique = (g, trazo, caja, { marco = 2.2, metal = T.ORO_BLANCO, lume = ["#fbfcf7", "#dfe5d8"], sombra = true } = {}) => {
  const [x, y, w, h] = caja;
  if (sombra) T.conSombra(g, () => { trazo(0); g.fillStyle = "#000"; g.fill(); }, { blur: 4, dx: 1.5, dy: 2.5, color: "rgba(0,0,0,.7)" });
  trazo(0); g.fillStyle = T.metal(g, x, y, w, h, metal); g.fill();
  if (lume) {
    trazo(marco); g.fillStyle = T.lineal(g, x, y, x + w, y + h, [[0, lume[0]], [1, lume[1]]]); g.fill();
    g.save(); trazo(marco); g.clip(); g.strokeStyle = "rgba(0,0,0,.28)"; g.lineWidth = 1.6; trazo(marco); g.stroke(); g.restore();
  }
};
T.apliqueCirculo = (g, cx, cy, r, o) => T.aplique(g, (m) => T.disco(g, cx, cy, r - m), [cx - r, cy - r, 2 * r, 2 * r], o);
T.apliqueBarra = (g, x, y, w, h, o, radio = 1) => T.aplique(g, (m) => T.caja(g, x + m, y + m, w - 2 * m, h - 2 * m, radio), [x, y, w, h], o);
// Índice facetado (barra de metal con tres caras).
T.apliqueFacetado = (g, x, y, w, h, { paradas = ["#ffffff", "#aeb4ba", "#5f666d"], sombra = true } = {}) => {
  if (sombra) T.conSombra(g, () => { g.fillStyle = "#000"; g.fillRect(x, y, w, h); }, { blur: 3.5, dx: 1.5, dy: 2.5, color: "rgba(0,0,0,.55)" });
  g.fillStyle = T.lineal(g, x, y, x + w, y, [[0, paradas[0]], [0.32, paradas[0]], [0.33, paradas[1]], [0.66, paradas[1]], [0.67, paradas[2]], [1, paradas[2]]]);
  g.fillRect(x, y, w, h);
  g.fillStyle = "rgba(255,255,255,.9)"; g.fillRect(x, y, w, 1.2);
};

// Ventana de fecha: marco biselado y fondo; el número lo pone el reloj encima.
T.ventana = (g, x, y, w, h, { fondo = "#f4f2ea", marco = T.ORO_BLANCO, grosor = 2.5, radio = 2 } = {}) => {
  if (marco) { T.caja(g, x - grosor, y - grosor, w + 2 * grosor, h + 2 * grosor, radio + 1); g.fillStyle = T.metal(g, x - grosor, y - grosor, w + 2 * grosor, h + 2 * grosor, marco); g.fill(); }
  T.hundido(g, (m = 0) => T.caja(g, x - m, y - m, w + 2 * m, h + 2 * m, radio), { fondo, prof: 2 });
};

// --- agujas -----------------------------------------------------------------------------------------------------
// Una aguja se dibuja en un lienzo de 450 apuntando a las 12 y se exporta en una tira vertical centrada.
// Devuelve { img, sombra, x, w }: la tira (x, 0, w, 450) gira sobre su centro, que es el centro del reloj.
T.aguja = (dibujar, ancho, { sombraBlur = 3, sombraAlfa = 0.6 } = {}) => {
  const c = T.lienzo(), g = T.g(c);
  dibujar(g);
  const w = Math.ceil(ancho / 2) * 2 + 16, x = T.C - w / 2;
  const tira = T.lienzo(w, 450); T.g(tira).drawImage(c, -x, 0);
  const s = T.lienzo(w, 450), gs = T.g(s);
  gs.filter = `blur(${sombraBlur}px)`; gs.drawImage(tira, 0, 0); gs.filter = "none";
  gs.globalCompositeOperation = "source-in"; gs.fillStyle = `rgba(0,0,0,${sombraAlfa})`; gs.fillRect(0, 0, w, 450);
  return { img: tira, sombra: s, x, w };
};
// Relleno de dos caras (izquierda clara, derecha oscura): da el filo de una aguja facetada.
T.dosCaras = (g, claro, oscuro, cx = T.C) => T.lineal(g, cx - 20, 0, cx + 20, 0, [[0, claro], [0.5, claro], [0.5, oscuro], [1, oscuro]]);
// Tapa del eje.
T.eje = (g, r, { paradas = T.ACERO, cx = T.C, cy = T.C, punto = true } = {}) => {
  T.conSombra(g, () => { T.disco(g, cx, cy, r); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 1.5 });
  T.disco(g, cx, cy, r); g.fillStyle = T.metal(g, cx - r, cy - r, 2 * r, 2 * r, paradas); g.fill();
  T.disco(g, cx, cy, r * 0.62); g.fillStyle = T.metal(g, cx + r, cy + r, -2 * r, -2 * r, paradas); g.fill();
  if (punto) { T.disco(g, cx, cy, r * 0.22); g.fillStyle = "rgba(0,0,0,.55)"; g.fill(); }
};

// Pieza chica que gira sobre su centro (aguja de subesfera, engranaje, jaula): lienzo cuadrado de "tam" píxeles.
// dibujar(g, c): c es el centro. Devuelve { img, sombra, tam }.
T.chica = (tam, dibujar, { sombraBlur = 1.6, sombraAlfa = 0.5 } = {}) => {
  const img = T.lienzo(tam, tam); dibujar(T.g(img), tam / 2);
  const sombra = T.lienzo(tam, tam), gs = T.g(sombra);
  gs.filter = `blur(${sombraBlur}px)`; gs.drawImage(img, 0, 0); gs.filter = "none";
  gs.globalCompositeOperation = "source-in"; gs.fillStyle = `rgba(0,0,0,${sombraAlfa})`; gs.fillRect(0, 0, tam, tam);
  return { img, sombra, tam };
};

// Reflejo del cristal: un brillo diagonal muy suave por encima de todo.
T.cristal = (r = 225, fuerza = 0.07) => {
  const c = T.lienzo(), g = T.g(c);
  g.save(); T.disco(g, T.C, T.C, r); g.clip();
  g.fillStyle = T.lineal(g, 60, 0, 330, 450, [[0, `rgba(255,255,255,${fuerza})`], [0.28, `rgba(255,255,255,${fuerza * 0.35})`],
    [0.3, "rgba(255,255,255,0)"], [0.62, "rgba(255,255,255,0)"], [0.64, `rgba(255,255,255,${fuerza * 0.3})`], [0.8, "rgba(255,255,255,0)"]]);
  g.fillRect(0, 0, 450, 450);
  g.restore();
  return c;
};

// --- XML ----------------------------------------------------------------------------------------------------------
T.xml = {
  attrs: (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}="${String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;")}"`).join(" "),
  imagen: (nombre, recurso, { x = 0, y = 0, w = 450, h = 450, extra = "", ...mas } = {}) =>
    `<PartImage ${T.xml.attrs({ name: nombre, x, y, width: w, height: h, ...mas })}><Image resource="${recurso}"/>${extra}</PartImage>`,
  transform: (target, value) => `<Transform ${T.xml.attrs({ target, value })}/>`,
  ambiente: (target, value) => `<Variant mode="AMBIENT" target="${target}" value="${value}"/>`,
  grupo: (nombre, hijos, { extra = "", ...mas } = {}) => `<Group ${T.xml.attrs({ name: nombre, x: 0, y: 0, width: 450, height: 450, ...mas })}>${hijos.join("")}${extra}</Group>`,
  soloActiva: (hijos, nombre = "activa") => T.xml.grupo(nombre, hijos, { extra: T.xml.ambiente("alpha", 0) }),
  soloAmbiente: (hijos, nombre = "ambiente") => T.xml.grupo(nombre, hijos, { alpha: 0, extra: T.xml.ambiente("alpha", 255) }),
  texto: (nombre, x, y, w, h, contenido, { fuente, tam, color = "#FFFFFF", alinear = "CENTER", extra = "", espaciado, ...mas } = {}) =>
    `<PartText ${T.xml.attrs({ name: nombre, x, y, width: w, height: h, ...mas })}><Text align="${alinear}"><Font ${T.xml.attrs({ family: fuente, size: tam, color, letterSpacing: espaciado })}>${contenido}</Font></Text>${extra}</PartText>`,
  plantilla: (fmt, exprs, mayus = false) => {
    const t = `<Template>${fmt}${exprs.map((e) => `<Parameter ${T.xml.attrs({ expression: e })}/>`).join("")}</Template>`;
    return mayus ? `<Upper>${t}</Upper>` : t;
  },
  // Pieza de T.chica centrada en (cx, cy) que gira con una cuenta. Con sombra: va debajo, corrida (dx, dy).
  // Devuelve una lista de partes (para meter en un grupo).
  giro: (nombre, recurso, cx, cy, tam, expr, { sombra, dx = 1, dy = 2 } = {}) => {
    const una = (n, r, ox, oy) => T.xml.imagen(n, r, { x: Math.round(cx - tam / 2 + ox), y: Math.round(cy - tam / 2 + oy), w: tam, h: tam, extra: T.xml.transform("angle", expr) });
    return [...(sombra ? [una(nombre + "_s", sombra, dx, dy)] : []), una(nombre, recurso, 0, 0)];
  },
  // Pieza que da una vuelta por minuto deslizándose (segundero chico, jaula de tourbillon, engranaje): es un
  // SecondHand con otra forma. Devuelve un texto (va suelto en la escena, no dentro de una lista de partes).
  vueltaPorMinuto: (recurso, cx, cy, tam, { dx = 0, dy = 0, extra = "" } = {}) =>
    `<AnalogClock ${T.xml.attrs({ x: Math.round(cx - tam / 2 + dx), y: Math.round(cy - tam / 2 + dy), width: tam, height: tam })}><SecondHand ${T.xml.attrs({ resource: recurso, x: 0, y: 0, width: tam, height: tam, pivotX: 0.5, pivotY: 0.5 })}><Sweep frequency="15"/></SecondHand>${extra}</AnalogClock>`,
  // Una cifra hecha con imágenes (prefijo0 … prefijo9): se prende la que coincide con la cuenta. Lista de partes.
  cifra: (nombre, prefijo, x, y, w, h, expr, tope = 9) => Array.from({ length: tope + 1 }, (_, n) =>
    T.xml.imagen(`${nombre}_${n}`, prefijo + n, { x, y, w, h, alpha: 0, extra: T.xml.transform("alpha", `(${expr}) == ${n} ? 255 : 0`) })),
  // Reflejo vivo: una imagen (el cristal) que se corre unos píxeles al inclinar la muñeca. Sólo en modo activo.
  reflejoVivo: (recurso = "cristal", fuerza = 0.25) =>
    T.xml.grupo("reflejo", [`<PartImage name="reflejo_img" x="0" y="0" width="450" height="450"><Image resource="${recurso}"/><Gyro x="clamp([ACCELEROMETER_ANGLE_X], -40, 40) * ${fuerza}" y="clamp([ACCELEROMETER_ANGLE_Y], -40, 40) * ${fuerza}"/></PartImage>`], { extra: T.xml.ambiente("alpha", 0) }),
  // Animación por cuadros: n imágenes (prefijo0 … prefijo{n-1}) en el mismo lugar; se ve una por vez. Lista de partes.
  cuadros: (nombre, prefijo, n, x, y, w, h, fps, { cuenta } = {}) => Array.from({ length: n }, (_, k) =>
    T.xml.imagen(`${nombre}_${k}`, prefijo + k, { x, y, w, h, alpha: k ? 0 : 255, extra: T.xml.transform("alpha", `(${cuenta || T.anim.cuadro(n, fps)}) == ${k} ? 255 : 0`) })),
  // Cinta: una imagen que se desplaza (dx, dy) píxeles por ciclo y vuelve a empezar (lluvia, nubes, código que cae).
  // La imagen tiene que repetirse cada (dx, dy) para que no se note el salto. ciclo: cuenta de 0 a 1 (T.anim.ciclo).
  cinta: (nombre, recurso, { x = 0, y = 0, w = 450, h = 450, dx = 0, dy = 0, ciclo, ...mas } = {}) =>
    T.xml.imagen(nombre, recurso, { x, y, w, h, ...mas, extra: (dx ? T.xml.transform("x", `${x} + (${ciclo}) * ${dx}`) : "") + (dy ? T.xml.transform("y", `${y} + (${ciclo}) * ${dy}`) : "") }),
  // Paralaje: la pieza se corre al inclinar la muñeca. Va como "extra" de una imagen o un grupo.
  gyro: (fx = 0.2, fy = fx) => `<Gyro x="clamp([ACCELEROMETER_ANGLE_X], -40, 40) * ${fx}" y="clamp([ACCELEROMETER_ANGLE_Y], -40, 40) * ${fy}"/>`,
  // Agujas de imagen: cada una en su AnalogClock, para fijar el orden de las capas (sombra, aguja, sombra, aguja...).
  // manos: [{ tipo: "Hour"|"Minute"|"Second", recurso, a (lo que devuelve T.aguja), dx, dy, alpha, barrido }]
  agujas: (manos, extra = "") => manos.map((m, i) => {
    const mov = m.tipo === "Second" ? (m.barrido === false ? "" : `<Sweep frequency="15"/>`) : "";
    const mano = `<${m.tipo}Hand ${T.xml.attrs({ resource: m.recurso, x: m.a.x, y: 0, width: m.a.w, height: 450, pivotX: 0.5, pivotY: 0.5 })}>${mov}</${m.tipo}Hand>`;
    return `<AnalogClock ${T.xml.attrs({ x: m.dx || 0, y: m.dy || 0, width: 450, height: 450, alpha: m.alpha })}>${mano}${m.extra || ""}${extra}</AnalogClock>`;
  }).join(""),
};
// --- animación, clima y día/noche ---------------------------------------------------------------------------------
// Todo esto devuelve cuentas de WFF (texto) para usar en T.xml.transform(...). Las animaciones salen de
// [SECOND_MILLISECOND], que vuelve a 0 cada minuto: usar periodos que dividan 60 (1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30).
T.anim = {
  // 0 → 1 que se repite cada "periodo" segundos.
  ciclo: (periodo, fase = 0) => `fract([SECOND_MILLISECOND] / ${periodo} + ${fase})`,
  // 0 → 1 lento, cada "minutos" (que dividan 60).
  cicloLento: (minutos, fase = 0) => `fract(([MINUTE_SECOND] + [MILLISECOND] / 60000) / ${minutos} + ${fase})`,
  // -1 … 1 que va y viene cada "periodo" segundos (sin recibe radianes).
  onda: (periodo, fase = 0) => `sin(([SECOND_MILLISECOND] / ${periodo} + ${fase}) * 6.283185)`,
  // Cuadro actual (0 … n-1) a "fps" cuadros por segundo. n / fps tiene que dividir 60.
  cuadro: (n, fps) => `floor([SECOND_MILLISECOND] * ${fps}) % ${n}`,
};
// Clima: códigos de [WEATHER.CONDITION]. Sin dato de clima vale 0 y no se prende ninguna capa: la cara base tiene
// que ser la de cielo despejado.
T.clima = {
  DESPEJADO: [1, 8], NUBLADO: [2, 14, 15], NIEBLA: [3, 13], LLUVIA: [4, 6, 10, 12], NIEVE: [5, 7, 11], TORMENTA: [9], VIENTO: [15],
  es: (...grupos) => "(" + grupos.flat(Infinity).map((c) => `[WEATHER.CONDITION] == ${c}`).join(" || ") + ")",
  alfa: (grupos, a = 255) => `${T.clima.es(grupos)} ? ${a} : 0`,
  // Grupo que sólo se ve con ese clima (va dentro de un grupo de modo activo).
  capa: (nombre, grupos, hijos, a = 255) => T.xml.grupo(nombre, hijos, { alpha: 0, extra: T.xml.transform("alpha", T.clima.alfa(grupos, a)) }),
};
// Día y noche por la hora (no depende del clima): amanece de 6 a 7 y anochece de 19 a 20.
T.luz = {
  DIA: "(clamp([HOUR_0_23_MINUTE] - 6, 0, 1) * clamp(20 - [HOUR_0_23_MINUTE], 0, 1))",   // 1 de día, 0 de noche
  CREPUSCULO: "(clamp(1 - abs([HOUR_0_23_MINUTE] - 6.5), 0, 1) + clamp(1 - abs([HOUR_0_23_MINUTE] - 19.5), 0, 1))", // 1 al amanecer y al atardecer
  SOL: "clamp(([HOUR_0_23_MINUTE] - 6.5) / 13, 0, 1)",                                    // 0 al salir (6:30) … 1 al ponerse (19:30)
  LUNA: "clamp(fract(([HOUR_0_23_MINUTE] + 4.5) / 24) * 2.1818, 0, 1)",                    // 0 a las 19:30 … 1 a las 6:30
  dia: (a = 255) => `${T.luz.DIA} * ${a}`,
  noche: (a = 255) => `(1 - ${T.luz.DIA}) * ${a}`,
  crepusculo: (a = 255) => `${T.luz.CREPUSCULO} * ${a}`,
  // Grupo que aparece de noche (o de día) fundiéndose en el amanecer y el atardecer.
  capaNoche: (nombre, hijos, a = 255) => T.xml.grupo(nombre, hijos, { alpha: 0, extra: T.xml.transform("alpha", T.luz.noche(a)) }),
  capaDia: (nombre, hijos, a = 255) => T.xml.grupo(nombre, hijos, { extra: T.xml.transform("alpha", T.luz.dia(a)) }),
};

// Juego completo de agujas con sus sombras. def: { hora, minuto, segundo } (cada uno de T.aguja).
// La sombra se aleja más cuanto más alta está la aguja.
T.juegoDeAgujas = (imagenes, def, { prefijo = "", sombras = true, extra = "" } = {}) => {
  const manos = [];
  const capas = [["Hour", "hora", def.hora, 2, 3], ["Minute", "minuto", def.minuto, 3, 5], ["Second", "segundo", def.segundo, 4, 7]];
  for (const [tipo, nombre, a, dx, dy] of capas) {
    if (!a) continue;
    imagenes[prefijo + nombre] = a.img;
    if (sombras) { imagenes[prefijo + nombre + "_s"] = a.sombra; manos.push({ tipo, recurso: prefijo + nombre + "_s", a, dx, dy }); }
    manos.push({ tipo, recurso: prefijo + nombre, a });
  }
  return T.xml.agujas(manos, extra);
};
T.documento = (tipo, cuerpo, comentario) => `<?xml version="1.0" encoding="utf-8"?>
<!-- ${comentario}
     Las imágenes de res/drawable-nodpi las dibuja scripts/taller (node scripts/taller/taller.cjs <id>): no se editan a mano. -->
<WatchFace width="450" height="450" clipShape="CIRCLE">
    <Metadata key="CLOCK_TYPE" value="${tipo}"/>
    <Metadata key="PREVIEW_TIME" value="10:08:32"/>
    <Scene backgroundColor="#000000">
${cuerpo.replace(/(<(?:Group|PartImage|PartText|PartDraw|AnalogClock|DigitalClock)\b)/g, "\n        $1").replace(/(<\/Group>)/g, "\n        $1")}
    </Scene>
</WatchFace>
`;
