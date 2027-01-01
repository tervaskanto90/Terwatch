// Dibuja los previews de una cara a partir de su watchface.xml (activa y ambiente, a la hora de PREVIEW_TIME), con
// Chromium (Playwright). No es el motor del reloj, pero entiende lo que usan las caras de Terwatch:
//   Group, Condition, PartDraw (Rectangle, RoundRectangle, Ellipse, Line, Arc; Fill y Stroke con color, rayado o
//   degradé lineal, radial o circular), PartText (Text y TextCircular, Template, Upper/Lower, brillo, contorno y
//   sombra), PartImage y AnalogClock con agujas de imagen (res/drawable-nodpi), DigitalClock/TimeText, Transform
//   sobre cualquier atributo, Variant de ambiente y las funciones de las
//   expresiones (sin, cos, floor, clamp...). Gyro y Animation se ignoran (el preview es una foto quieta).
// Si una cara usa otra cosa, avisa y hay que poner los PNG a mano (faces/<id>/preview*.png).
//
// Uso: node scripts/previews.cjs faces/<id> [...]
//   Escribe faces/<id>/preview.png (para mirarlo), preview.webp y preview_ambiente.png (450 × 450, para el teléfono) y
//   faces/<id>/src/main/res/drawable-nodpi/preview.png (el que muestra el reloj al elegir caras).
//   Informa qué porcentaje de la pantalla queda prendido en ambiente (la guía de Wear OS pide 15 % o menos).
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const { achicar } = require("./png.cjs");

const DIBUJAR = String.raw`
async function dibujar(xmlTexto, fuentes, ambiente, fecha, imagenesB64) {
  for (const [familia, datos] of Object.entries(fuentes)) {
    const f = new FontFace(familia, Uint8Array.from(atob(datos), (c) => c.charCodeAt(0)));
    await f.load(); document.fonts.add(f);
  }
  const imagenes = {};
  for (const [nombre, datos] of Object.entries(imagenesB64 || {})) {
    const im = new Image(); im.src = "data:image/png;base64," + datos; await im.decode(); imagenes[nombre] = im;
  }
  const doc = new DOMParser().parseFromString(xmlTexto, "application/xml");
  const raiz = doc.documentElement;
  const W = +raiz.getAttribute("width"), H = +raiz.getAttribute("height");
  const lienzo = document.createElement("canvas"); lienzo.width = W; lienzo.height = H;
  document.body.appendChild(lienzo);
  const g = lienzo.getContext("2d");
  const avisos = new Set();
  const meta = {};
  for (const m of raiz.querySelectorAll(":scope > Metadata")) meta[m.getAttribute("key")] = m.getAttribute("value");
  const pr = fecha.prueba || {};
  const [hh, mm, ss] = (pr.hora || meta.PREVIEW_TIME || "10:08:32").split(":").map(Number).concat([0, 0]).slice(0, 3);
  const diasS = ["dom.", "lun.", "mar.", "mié.", "jue.", "vie.", "sáb."];
  const diasF = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const mesesS = ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."];
  const mesesF = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const q = JSON.stringify;
  const fuentesDatos = {
    HOUR_0_11: hh % 12, HOUR_1_12: (hh % 12) || 12, HOUR_0_23: hh, HOUR_1_24: hh || 24, MINUTE: mm, SECOND: ss,
    SECOND_MILLISECOND: ss, MINUTE_SECOND: mm + ss / 60, HOUR_0_11_MINUTE: hh % 12 + mm / 60,
    HOUR_0_23_MINUTE: hh + mm / 60, HOUR_1_12_MINUTE: ((hh % 12) || 12) + mm / 60, MINUTE_SECOND_MILLISECOND: mm + ss / 60,
    SECONDS_IN_DAY: hh * 3600 + mm * 60 + ss, IS_24_HOUR_MODE: 1, AMPM_STATE: hh < 12 ? 0 : 1,
    DAY: fecha.dia, DAY_OF_WEEK: fecha.semana + 1, DAY_OF_WEEK_S: q(diasS[fecha.semana]), DAY_OF_WEEK_F: q(diasF[fecha.semana]),
    MONTH: fecha.mes, MONTH_S: q(mesesS[fecha.mes - 1]), MONTH_F: q(mesesF[fecha.mes - 1]), YEAR: fecha.anio,
    DAY_OF_YEAR: fecha.diaDelAnio, WEEK_IN_YEAR: 51, IS_AMBIENT: ambiente ? 1 : 0, IS_DAY: hh >= 7 && hh < 20 ? 1 : 0,
    BATTERY_PERCENT: pr.bateria ?? 72, BATTERY_CHARGING_STATUS: 0, BATTERY_IS_LOW: (pr.bateria ?? 72) <= 15 ? 1 : 0,
    STEP_COUNT: Math.round((pr.pasos ?? 64.2) * 100), STEP_GOAL: 10000, STEP_PERCENT: Math.min(100, Math.floor(pr.pasos ?? 64)),
    MOON_PHASE_POSITION: pr.luna ?? 25, MOON_PHASE_TYPE: Math.floor(((pr.luna ?? 25) / 29.53) * 8 + 0.5) % 8,
    MILLISECOND: 0, SECOND_TENS_DIGIT: Math.floor(ss / 10), SECOND_UNITS_DIGIT: ss % 10, MINUTE_TENS_DIGIT: Math.floor(mm / 10),
    MINUTE_UNITS_DIGIT: mm % 10, HOUR_TENS_DIGIT: Math.floor(hh / 10), HOUR_UNITS_DIGIT: hh % 10, DAYS_IN_MONTH: 31, YEAR_S: fecha.anio % 100,
    HEART_RATE: 72, UNREAD_NOTIFICATION_COUNT: 2, ACCELEROMETER_ANGLE_X: 0, ACCELEROMETER_ANGLE_Y: 0, ACCELEROMETER_ANGLE_Z: 0,
    TIMEZONE_ABB: q("ART"), TIMEZONE_ID: q("America/Argentina/Buenos_Aires"), TIMEZONE_OFFSET: -3, TIMEZONE_OFFSET_DST: -3,
    TIMEZONE_OFFSET_MINUTES: -180, IS_DAYLIGHT_SAVING_TIME: 0,
    // Clima de prueba: código de [WEATHER.CONDITION] (1 despejado, 2 nublado, 3 niebla, 4 lluvia fuerte, 5 nevada fuerte,
    // 6 lluvia, 7 nieve, 8 soleado, 9 tormenta, 10 aguanieve, 11 nieve leve, 12 llovizna, 13 neblina, 14 parcial, 15 viento).
    "WEATHER.IS_AVAILABLE": 1, "WEATHER.IS_ERROR": 0, "WEATHER.CONDITION": pr.clima ?? 14,
    "WEATHER.CONDITION_NAME": q(["", "Despejado", "Nublado", "Niebla", "Lluvia fuerte", "Nevada fuerte", "Lluvia", "Nieve", "Soleado", "Tormenta", "Aguanieve", "Nieve leve", "Llovizna", "Neblina", "Parcialmente nublado", "Ventoso"][pr.clima ?? 14] || ""),
    "WEATHER.IS_DAY": hh >= 6 && hh < 20 ? 1 : 0, "WEATHER.TEMPERATURE": pr.temp ?? 24, "WEATHER.TEMPERATURE_UNIT": 1,
    "WEATHER.DAY_TEMPERATURE_LOW": (pr.temp ?? 24) - 6, "WEATHER.DAY_TEMPERATURE_HIGH": (pr.temp ?? 24) + 4,
    "WEATHER.CHANCE_OF_PRECIPITATION": [4, 6, 9, 10, 12].includes(pr.clima ?? 14) ? 80 : 10, "WEATHER.UV_INDEX": 6,
  };
  const funciones = {
    abs: Math.abs, acos: Math.acos, asin: Math.asin, atan: Math.atan, cbrt: Math.cbrt, ceil: Math.ceil, cos: Math.cos,
    deg: (x) => (x * 180) / Math.PI, exp: Math.exp, expm1: Math.expm1, floor: Math.floor, fract: (x) => x - Math.floor(x),
    log: Math.log, log10: Math.log10, log2: Math.log2, pow: Math.pow, rad: (x) => (x * Math.PI) / 180, rand: (a, b) => a,
    round: Math.round, sin: Math.sin, sqrt: Math.sqrt, tan: Math.tan, clamp: (x, a, b) => Math.min(Math.max(x, a), b),
    textLength: (s) => String(s).length, subText: (s, a, b) => String(s).substring(a, b),
    numberFormat: (f, n) => { const m = /0+/.exec(String(f)); return String(Math.trunc(n)).padStart(m ? m[0].length : 0, "0"); },
  };
  const valor = (expr) => {
    const js = String(expr).replace(/\[([A-Za-z0-9_.]+)\]/g, (_, n) => {
      if (!(n in fuentesDatos)) { avisos.add("fuente de datos " + n); return 0; }
      return typeof fuentesDatos[n] === "number" ? "(" + fuentesDatos[n] + ")" : fuentesDatos[n];
    });
    try { return Function(...Object.keys(funciones), '"use strict"; return (' + js + ")")(...Object.values(funciones)); }
    catch (e) { avisos.add("expresión " + expr); return 0; }
  };
  const colorDe = (c) => {
    if (!c) return "#FFFFFF";
    if (/^#[0-9A-Fa-f]{8}$/.test(c)) return "#" + c.slice(3) + c.slice(1, 3); // #AARRGGBB -> #RRGGBBAA
    return c;
  };
  // Atributo con sus Transform y su Variant de ambiente aplicados.
  const attr = (el, nombre, d) => {
    let v = el.hasAttribute(nombre) ? el.getAttribute(nombre) : d;
    for (const h of el.children) {
      if (h.tagName === "Transform" && h.getAttribute("target") === nombre) {
        const t = valor(h.getAttribute("value"));
        v = h.getAttribute("mode") === "BY" ? +v + +t : t;
      }
      if (ambiente && h.tagName === "Variant" && h.getAttribute("target") === nombre) v = valor(h.getAttribute("value"));
    }
    return v;
  };
  const num = (el, a, d = 0) => { const v = attr(el, a, d); return v === undefined || v === null || v === "" ? d : +v; };
  const caja = (el, cuerpo) => {
    const x = num(el, "x"), y = num(el, "y"), w = num(el, "width"), h = num(el, "height");
    const alfa = num(el, "alpha", 255) / 255;
    if (alfa <= 0) return;
    const ang = num(el, "angle", 0), sx = num(el, "scaleX", 1), sy = num(el, "scaleY", 1);
    g.save();
    g.globalAlpha *= Math.min(alfa, 1);
    g.translate(x, y);
    if (ang || sx !== 1 || sy !== 1) {
      const px = num(el, "pivotX", 0.5) * w, py = num(el, "pivotY", 0.5) * h;
      g.translate(px, py); g.rotate((ang * Math.PI) / 180); g.scale(sx, sy); g.translate(-px, -py);
    }
    cuerpo(w, h);
    g.restore();
  };
  const rad = (a) => ((a - 90) * Math.PI) / 180; // WFF: 0° son las 12 y crece en sentido horario
  const pintura = (estiloEl) => {
    const gr = [...estiloEl.children].find((c) => /Gradient$/.test(c.tagName));
    if (!gr) return colorDe(attr(estiloEl, "color", "#FFFFFF"));
    const colores = gr.getAttribute("colors").trim().split(/\s+/).map(colorDe);
    const pos = gr.getAttribute("positions").trim().split(/\s+/).map(Number);
    let p;
    if (gr.tagName === "LinearGradient") p = g.createLinearGradient(num(gr, "startX"), num(gr, "startY"), num(gr, "endX"), num(gr, "endY"));
    else if (gr.tagName === "RadialGradient") { const cx = num(gr, "centerX"), cy = num(gr, "centerY"); p = g.createRadialGradient(cx, cy, 0, cx, cy, num(gr, "radius")); }
    else {
      const a0 = num(gr, "startAngle"), a1 = num(gr, "endAngle");
      p = g.createConicGradient(rad(a0), num(gr, "centerX"), num(gr, "centerY"));
      const tramo = Math.min(Math.abs(a1 - a0), 360) / 360;
      colores.forEach((c, i) => p.addColorStop(Math.min(1, pos[i] * tramo), c));
      return p;
    }
    colores.forEach((c, i) => p.addColorStop(Math.min(1, Math.max(0, pos[i])), c));
    return p;
  };
  const estilo = (formaEl) => {
    for (const h of formaEl.children) {
      if (h.tagName === "Fill") { g.fillStyle = pintura(h); g.fill(); }
      if (h.tagName === "Stroke") {
        g.strokeStyle = pintura(h); g.lineWidth = num(h, "thickness", 1);
        g.lineCap = (h.getAttribute("cap") || "BUTT").toLowerCase();
        g.setLineDash(h.hasAttribute("dashIntervals") ? h.getAttribute("dashIntervals").trim().split(/\s+/).map(Number) : []);
        g.lineDashOffset = num(h, "dashPhase", 0);
        g.stroke(); g.setLineDash([]);
      }
      if (!["Fill", "Stroke", "Transform", "Variant"].includes(h.tagName)) avisos.add("estilo " + h.tagName);
    }
  };
  const forma = (el) => {
    g.beginPath();
    const x = num(el, "x"), y = num(el, "y"), w = num(el, "width"), h = num(el, "height");
    if (el.tagName === "Rectangle") g.rect(x, y, w, h);
    else if (el.tagName === "RoundRectangle") g.roundRect(x, y, w, h, [Math.min(num(el, "cornerRadiusX"), w / 2, h / 2)]);
    else if (el.tagName === "Ellipse") g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    else if (el.tagName === "Line") { g.moveTo(num(el, "startX"), num(el, "startY")); g.lineTo(num(el, "endX"), num(el, "endY")); }
    else if (el.tagName === "Arc") {
      const a0 = num(el, "startAngle"), a1 = num(el, "endAngle");
      if (a0 === a1) return;
      g.ellipse(num(el, "centerX"), num(el, "centerY"), w / 2, h / 2, 0, rad(a0), rad(a1), el.getAttribute("direction") === "COUNTER_CLOCKWISE");
    } else { avisos.add("forma " + el.tagName); return; }
    estilo(el);
  };
  const pesos = { THIN: 100, ULTRA_LIGHT: 200, EXTRA_LIGHT: 200, LIGHT: 300, NORMAL: 400, MEDIUM: 500, SEMI_BOLD: 600, BOLD: 700, ULTRA_BOLD: 800, EXTRA_BOLD: 800, BLACK: 900, EXTRA_BLACK: 950 };
  const prepararFuente = (fuente) => {
    const fam = fuente.getAttribute("family");
    const familia = fam === "SYNC_TO_DEVICE" ? "Roboto, sans-serif" : fam in window.__familias ? JSON.stringify(fam) : (avisos.add("fuente " + fam), "sans-serif");
    g.font = (fuente.getAttribute("slant") === "ITALIC" ? "italic " : "") + (pesos[fuente.getAttribute("weight")] || 400) + " " + num(fuente, "size", 16) + "px " + familia;
    g.letterSpacing = num(fuente, "letterSpacing", 0) * num(fuente, "size", 16) + "px";
    g.fillStyle = colorDe(attr(fuente, "color", "#FFFFFF"));
  };
  // Pinta un texto en (x, y) con las decoraciones que lo envuelven (brillo, sombra, contorno).
  const pintarTexto = (fuente, cadena, x, y) => {
    for (const d of fuente.querySelectorAll("OutGlow, Shadow, Outline, Underline, StrikeThrough")) {
      if (d.tagName === "OutGlow" || d.tagName === "Shadow") {
        g.save(); g.shadowColor = colorDe(d.getAttribute("color")); g.shadowBlur = num(d, "radius", 8);
        g.shadowOffsetX = num(d, "offsetX", 0); g.shadowOffsetY = num(d, "offsetY", 0);
        g.fillText(cadena, x, y); g.fillText(cadena, x, y); g.restore();
      } else if (d.tagName === "Outline") {
        g.save(); g.strokeStyle = colorDe(d.getAttribute("color")); g.lineWidth = num(d, "width", 2) * 2; g.lineJoin = "round";
        g.strokeText(cadena, x, y); g.restore();
      } else avisos.add("texto " + d.tagName);
    }
    g.fillText(cadena, x, y);
  };
  const texto = (cadena, fuente, w, h, alinear) => {
    prepararFuente(fuente);
    const m = g.measureText(cadena);
    const a = (alinear || "START").toUpperCase();
    const x = a === "CENTER" ? (w - m.width) / 2 : a === "END" ? w - m.width : 0;
    // Centrado vertical por el alto real de los glifos (el reloj puede quedar unos píxeles distinto).
    const alto = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    pintarTexto(fuente, cadena, x, (h - alto) / 2 + m.actualBoundingBoxAscent);
  };
  // Texto sobre un círculo: horario, de arriba (letras hacia afuera); antihorario, de abajo (se lee de izquierda a derecha).
  const textoCircular = (cadena, fuente, el) => {
    prepararFuente(fuente);
    const cx = num(el, "centerX"), cy = num(el, "centerY"), r = num(el, "width") / 2;
    const a0 = num(el, "startAngle"), a1 = num(el, "endAngle");
    const anti = el.getAttribute("direction") === "COUNTER_CLOCKWISE";
    const anchos = [...cadena].map((c) => g.measureText(c).width);
    const total = anchos.reduce((s, x) => s + x, 0);
    const tramo = Math.abs(a1 - a0);
    const usado = (total / (2 * Math.PI * r)) * 360;
    const al = (el.getAttribute("align") || "CENTER").toUpperCase();
    const inicio = al === "START" ? 0 : al === "END" ? tramo - usado : (tramo - usado) / 2;
    let ang = a0 + (anti ? -inicio : inicio);
    [...cadena].forEach((c, i) => {
      const medio = ((anchos[i] / 2) / (2 * Math.PI * r)) * 360;
      const a = ang + (anti ? -medio : medio);
      g.save();
      g.translate(cx, cy); g.rotate((a * Math.PI) / 180);
      g.translate(0, -r);
      if (anti) g.rotate(Math.PI); // abajo: derecho, con las letras hacia el centro
      g.translate(-anchos[i] / 2, 0);
      pintarTexto(fuente, c, 0, 0);
      g.restore();
      ang += ((anchos[i] / (2 * Math.PI * r)) * 360) * (anti ? -1 : 1);
    });
  };
  const formatear = (plantilla, params) => {
    let i = 0;
    return plantilla.replace(/%(0?)(\d*)(?:\.(\d+))?([sdf%])/g, (_, cero, ancho, dec, tipo) => {
      if (tipo === "%") return "%";
      let v = params[i++];
      if (tipo === "d") v = String(Math.trunc(+v));
      else if (tipo === "f") v = (+v).toFixed(dec ? +dec : 6);
      else v = String(v);
      return ancho ? v.padStart(+ancho, cero ? "0" : " ") : v;
    });
  };
  const textoDe = (nodo) => {
    let s = "";
    for (const n of nodo.childNodes) {
      if (n.nodeType === 3) s += n.nodeValue;
      else if (n.tagName === "Template") {
        const params = [...n.children].filter((c) => c.tagName === "Parameter").map((p) => valor(p.getAttribute("expression")));
        const plantilla = [...n.childNodes].filter((c) => c.nodeType === 3).map((c) => c.nodeValue).join("");
        s += formatear(plantilla, params);
      } else if (n.tagName === "Upper") s += textoDe(n).toLocaleUpperCase("es");
      else if (n.tagName === "Lower") s += textoDe(n).toLocaleLowerCase("es");
      else if (["OutGlow", "Shadow", "Outline", "Underline", "StrikeThrough"].includes(n.tagName)) s += textoDe(n);
    }
    return s.trim();
  };
  const hora = (formato) => {
    const dos = (n) => String(n).padStart(2, "0");
    return formato.replace(/HH|H|hh|h|mm|m|ss|s/g, (t) => ({ HH: dos(hh), H: hh, hh: dos(hh), h: hh, mm: dos(mm), m: mm, ss: dos(ss), s: ss })[t]);
  };
  const ignorar = ["Transform", "Variant", "Metadata", "Localization", "Gyro", "Animation", "ScreenReader", "Launch", "Sweep", "Tick", "ImageFilters"];
  const recurso = (nombre) => imagenes[nombre] || (avisos.add("imagen " + nombre), null);
  const angulosDeAguja = { HourHand: ((hh % 12) + mm / 60 + ss / 3600) * 30, MinuteHand: (mm + ss / 60) * 6, SecondHand: ss * 6 };
  const nodo = (el) => {
    switch (el.tagName) {
      case "Group": case "AnalogClock": case "DigitalClock": return caja(el, () => [...el.children].forEach(nodo));
      case "PartImage": return caja(el, (w, h) => {
        const im = recurso(el.querySelector(":scope > Image").getAttribute("resource"));
        if (im) g.drawImage(im, 0, 0, w, h);
      });
      case "HourHand": case "MinuteHand": case "SecondHand": {
        const im = recurso(el.getAttribute("resource"));
        const x = num(el, "x"), y = num(el, "y"), w = num(el, "width"), h = num(el, "height"), alfa = num(el, "alpha", 255) / 255;
        if (!im || alfa <= 0) return;
        const px = x + num(el, "pivotX", 0.5) * w, py = y + num(el, "pivotY", 0.5) * h;
        g.save(); g.globalAlpha *= alfa; g.translate(px, py); g.rotate((angulosDeAguja[el.tagName] * Math.PI) / 180); g.translate(-px, -py);
        g.drawImage(im, x, y, w, h); g.restore();
        return;
      }
      case "Condition": {
        const exprs = {};
        for (const e of el.querySelectorAll(":scope > Expressions > Expression")) exprs[e.getAttribute("name")] = e.textContent;
        for (const c of el.querySelectorAll(":scope > Compare")) {
          if (valor(exprs[c.getAttribute("expression")])) return [...c.children].forEach(nodo);
        }
        const d = el.querySelector(":scope > Default");
        return d && [...d.children].forEach(nodo);
      }
      case "PartDraw": return caja(el, () => [...el.children].forEach((h) => (ignorar.includes(h.tagName) ? 0 : forma(h))));
      case "TimeText": return caja(el, (w, h) => {
        const f = el.querySelector(":scope > Font");
        texto(hora(el.getAttribute("format")), f, w, h, el.getAttribute("align"));
      });
      case "PartText": return caja(el, (w, h) => {
        const t = el.querySelector(":scope > Text, :scope > TextCircular"), f = t.querySelector(":scope > Font");
        if (t.tagName === "TextCircular") textoCircular(textoDe(f), f, t);
        else texto(textoDe(f), f, w, h, t.getAttribute("align"));
      });
      default: if (!ignorar.includes(el.tagName)) avisos.add("elemento " + el.tagName);
    }
  };
  const escena = raiz.querySelector(":scope > Scene");
  g.save();
  g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, Math.PI * 2); g.clip();
  g.fillStyle = colorDe(escena.getAttribute("backgroundColor") || "#000000"); g.fillRect(0, 0, W, H);
  [...escena.children].forEach(nodo);
  g.restore();
  // Píxeles prendidos dentro del círculo (luminancia > 2 %).
  const px = g.getImageData(0, 0, W, H).data;
  let dentro = 0, prendidos = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = x + 0.5 - W / 2, dy = y + 0.5 - H / 2;
    if (dx * dx + dy * dy > (W / 2) * (W / 2)) continue;
    dentro++;
    const i = (y * W + x) * 4;
    const l = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
    if (l > 0.02) prendidos++;
  }
  return { png: lienzo.toDataURL("image/png"), webp: lienzo.toDataURL("image/webp", 0.9), prendido: (100 * prendidos) / dentro, avisos: [...avisos] };
}`;

async function main() {
  const carpetas = process.argv.slice(2);
  if (!carpetas.length) { console.error("Uso: node scripts/previews.cjs faces/<id> [...]"); process.exit(1); }
  const raiz = path.resolve(__dirname, "..");
  const navegador = await chromium.launch();
  let mal = false;
  for (const c of carpetas) {
    const pagina = await navegador.newPage(); // una página por cara: las fuentes no se mezclan
    await pagina.setContent(`<script>${DIBUJAR}</script>`);
    const dir = path.resolve(c);
    const res = path.join(dir, "src/main/res");
    const xml = fs.readFileSync(path.join(res, "raw/watchface.xml"), "utf8");
    const fuentes = {};
    for (const d of [path.join(res, "font"), path.join(raiz, "marca/src/main/res/font")]) {
      if (!fs.existsSync(d)) continue;
      for (const f of fs.readdirSync(d)) {
        const familia = f.replace(/\.(ttf|otf)$/, "");
        if (!(familia in fuentes)) fuentes[familia] = fs.readFileSync(path.join(d, f)).toString("base64");
      }
    }
    // Capas de imagen de la cara (las dibuja scripts/taller). El preview que ve el reloj no cuenta.
    const imagenes = {};
    const dirImg = path.join(res, "drawable-nodpi");
    if (fs.existsSync(dirImg)) for (const f of fs.readdirSync(dirImg)) {
      if (f.endsWith(".png") && f !== "preview.png") imagenes[f.replace(/\.png$/, "")] = fs.readFileSync(path.join(dirImg, f)).toString("base64");
    }
    await pagina.evaluate((nombres) => { window.__familias = Object.fromEntries(nombres.map((n) => [n, 1])); }, Object.keys(fuentes));
    // miércoles 16 de diciembre de 2026 (sólo para el preview)
    const fecha = { dia: 16, semana: 3, mes: 12, anio: 2026, diaDelAnio: 350 };
    // Variantes de prueba (no tocan los previews de la cara): TW_SALIDA=/ruta.png con TW_HORA=22:15:00, TW_CLIMA=6,
    // TW_TEMP=8, TW_BATERIA=10, TW_PASOS=95 (porcentaje), TW_LUNA=14, TW_MES=7 (con TW_SALIDA).
    const e = process.env, num = (v) => (v === undefined || v === "" ? undefined : Number(v));
    fecha.prueba = { hora: e.TW_HORA, clima: num(e.TW_CLIMA), temp: num(e.TW_TEMP), bateria: num(e.TW_BATERIA), pasos: num(e.TW_PASOS), luna: num(e.TW_LUNA) };
    if (e.TW_SALIDA) {
      if (e.TW_MES) fecha.mes = num(e.TW_MES);
      const r = await pagina.evaluate(([x, f, a, d, im]) => dibujar(x, f, a, d, im), [xml, fuentes, e.TW_AMBIENTE === "1", fecha, imagenes]);
      fs.writeFileSync(e.TW_SALIDA, Buffer.from(r.png.split(",")[1], "base64"));
      if (r.avisos.length) console.log(`  OJO: el preview no sabe dibujar: ${r.avisos.join(", ")}.`);
      await pagina.close(); continue;
    }
    fecha.prueba = {};
    for (const ambiente of [false, true]) {
      const r = await pagina.evaluate(([x, f, a, d, im]) => dibujar(x, f, a, d, im), [xml, fuentes, ambiente, fecha, imagenes]);
      const png = achicar(Buffer.from(r.png.split(",")[1], "base64"));
      const nombre = ambiente ? "preview_ambiente.png" : "preview.png";
      fs.writeFileSync(path.join(dir, nombre), png);
      if (!ambiente) {
        // El que lleva la app del teléfono: se ve igual y pesa la cuarta parte.
        fs.writeFileSync(path.join(dir, "preview.webp"), Buffer.from(r.webp.split(",")[1], "base64"));
        fs.mkdirSync(path.join(res, "drawable-nodpi"), { recursive: true });
        fs.writeFileSync(path.join(res, "drawable-nodpi/preview.png"), png);
      }
      const id = path.basename(dir);
      console.log(`${id} ${ambiente ? "ambiente" : "activa  "}: ${r.prendido.toFixed(1)} % prendido`);
      if (ambiente && r.prendido > 15) { console.log(`  OJO: ${id} pasa el 15 % en ambiente.`); mal = true; }
      if (r.avisos.length) { console.log(`  OJO: el preview no sabe dibujar: ${r.avisos.join(", ")}. Revisalo o ponelo a mano.`); mal = true; }
    }
    await pagina.close();
  }
  await navegador.close();
  process.exit(mal ? 2 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
