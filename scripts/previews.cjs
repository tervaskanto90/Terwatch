// Dibuja los previews de una cara a partir de su watchface.xml (activa y ambiente, a la hora de PREVIEW_TIME), con
// Chromium (Playwright). No es el motor del reloj: entiende lo que usan las caras de Terwatch (Group, PartDraw con
// Rectangle/Ellipse/Line, Transform de ángulo, Variant de ambiente, DigitalClock/TimeText y PartText con Template).
// Si una cara usa otra cosa, avisa y hay que poner los PNG a mano (faces/<id>/preview*.png).
//
// Uso: node scripts/previews.cjs faces/<id> [...]
//   Escribe faces/<id>/preview.png y preview_ambiente.png (450 × 450, para el teléfono) y
//   faces/<id>/src/main/res/drawable-nodpi/preview.png (el que muestra el reloj al elegir caras).
//   Informa qué porcentaje de la pantalla queda prendido en ambiente (la guía de Wear OS pide 15 % o menos).
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");

const DIBUJAR = String.raw`
async function dibujar(xmlTexto, fuentes, ambiente, fecha) {
  for (const [familia, datos] of Object.entries(fuentes)) {
    const f = new FontFace(familia, Uint8Array.from(atob(datos), (c) => c.charCodeAt(0)));
    await f.load(); document.fonts.add(f);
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
  const [hh, mm, ss] = (meta.PREVIEW_TIME || "10:08:32").split(":").map(Number);
  const dias = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  const fuentesDatos = {
    HOUR_0_11: hh % 12, HOUR_1_12: (hh % 12) || 12, HOUR_0_23: hh, HOUR_1_24: hh || 24, MINUTE: mm, SECOND: ss,
    SECOND_MILLISECOND: ss, MINUTE_SECOND: mm + ss / 60, HOUR_0_11_MINUTE: hh % 12 + mm / 60,
    HOUR_0_23_MINUTE: hh + mm / 60, DAY: fecha.dia, DAY_OF_WEEK_S: JSON.stringify(dias[fecha.semana] + "."),
    DAY_OF_WEEK: fecha.semana + 1, MONTH: fecha.mes, IS_AMBIENT: ambiente ? 1 : 0,
  };
  const valor = (expr) => {
    const js = expr.replace(/\[([A-Z0-9_]+)\]/g, (_, n) => {
      if (!(n in fuentesDatos)) { avisos.add("fuente de datos " + n); return 0; }
      return fuentesDatos[n];
    });
    return Function('"use strict"; return (' + js + ")")();
  };
  const num = (el, a, d = 0) => (el.hasAttribute(a) ? +el.getAttribute(a) : d);
  const colorDe = (c) => {
    if (!c) return "#FFFFFF";
    if (/^#[0-9A-Fa-f]{8}$/.test(c)) return "#" + c.slice(3) + c.slice(1, 3); // #AARRGGBB -> #RRGGBBAA
    return c;
  };
  // Atributo con su Variant de ambiente y sus Transform aplicados.
  const attr = (el, nombre, d) => {
    let v = el.hasAttribute(nombre) ? el.getAttribute(nombre) : d;
    for (const h of el.children) {
      if (h.tagName === "Transform" && h.getAttribute("target") === nombre) v = valor(h.getAttribute("value"));
      if (ambiente && h.tagName === "Variant" && h.getAttribute("target") === nombre) v = valor(h.getAttribute("value"));
    }
    return v;
  };
  const caja = (el, cuerpo) => {
    const x = num(el, "x"), y = num(el, "y"), w = num(el, "width"), h = num(el, "height");
    const alfa = +attr(el, "alpha", 255) / 255;
    if (alfa <= 0) return;
    const ang = +attr(el, "angle", 0);
    g.save();
    g.globalAlpha *= alfa;
    g.translate(x, y);
    if (ang) {
      const px = w * num(el, "pivotX", 0.5), py = h * num(el, "pivotY", 0.5);
      g.translate(px, py); g.rotate((ang * Math.PI) / 180); g.translate(-px, -py);
    }
    cuerpo(w, h);
    g.restore();
  };
  const estilo = (forma) => {
    for (const h of forma.children) {
      if (h.tagName === "Fill") { g.fillStyle = colorDe(h.getAttribute("color")); g.fill(); }
      if (h.tagName === "Stroke") {
        g.strokeStyle = colorDe(h.getAttribute("color")); g.lineWidth = num(h, "thickness", 1);
        g.lineCap = (h.getAttribute("cap") || "BUTT").toLowerCase(); g.stroke();
      }
    }
  };
  const forma = (el) => {
    g.beginPath();
    if (el.tagName === "Rectangle") g.rect(num(el, "x"), num(el, "y"), num(el, "width"), num(el, "height"));
    else if (el.tagName === "Ellipse") {
      const w = num(el, "width"), h = num(el, "height");
      g.ellipse(num(el, "x") + w / 2, num(el, "y") + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    } else if (el.tagName === "Line") { g.moveTo(num(el, "startX"), num(el, "startY")); g.lineTo(num(el, "endX"), num(el, "endY")); }
    else { avisos.add("forma " + el.tagName); return; }
    estilo(el);
  };
  const texto = (cadena, fuente, w, h, alinear) => {
    g.font = num(fuente, "size", 16) + "px " + JSON.stringify(fuente.getAttribute("family"));
    if (fuente.hasAttribute("letterSpacing")) g.letterSpacing = num(fuente, "letterSpacing") * num(fuente, "size") + "px";
    g.fillStyle = colorDe(fuente.getAttribute("color"));
    const m = g.measureText(cadena);
    const a = (alinear || "START").toUpperCase();
    const x = a === "CENTER" ? (w - m.width) / 2 : a === "END" ? w - m.width : 0;
    // Centrado vertical por el alto real de los glifos (el reloj puede quedar unos píxeles distinto).
    const alto = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    g.fillText(cadena, x, (h - alto) / 2 + m.actualBoundingBoxAscent);
  };
  const textoDe = (nodo) => {
    let s = "";
    for (const n of nodo.childNodes) {
      if (n.nodeType === 3) s += n.nodeValue;
      else if (n.tagName === "Template") {
        const params = [...n.children].filter((c) => c.tagName === "Parameter").map((p) => valor(p.getAttribute("expression")));
        let i = 0;
        const plantilla = [...n.childNodes].filter((c) => c.nodeType === 3).map((c) => c.nodeValue).join("");
        s += plantilla.replace(/%[sd]/g, () => String(params[i++]));
      } else if (n.tagName === "Upper") s += textoDe(n).toLocaleUpperCase("es");
      else if (n.tagName === "Lower") s += textoDe(n).toLocaleLowerCase("es");
      else if (n.tagName !== "Transform") avisos.add("texto " + n.tagName);
    }
    return s.trim();
  };
  const hora = (formato) => {
    const dos = (n) => String(n).padStart(2, "0");
    return formato.replace(/hh|h|mm|m|ss|s/g, (t) => ({ hh: dos(hh), h: hh, mm: dos(mm), m: mm, ss: dos(ss), s: ss })[t]);
  };
  const nodo = (el) => {
    switch (el.tagName) {
      case "Group": case "AnalogClock": return caja(el, () => [...el.children].forEach(nodo));
      case "PartDraw": return caja(el, () => [...el.children].forEach((h) => (["Transform", "Variant"].includes(h.tagName) ? 0 : forma(h))));
      case "DigitalClock": return caja(el, () => [...el.children].forEach(nodo));
      case "TimeText": return caja(el, (w, h) => {
        const f = el.querySelector(":scope > Font");
        texto(hora(el.getAttribute("format")), f, w, h, el.getAttribute("align"));
      });
      case "PartText": return caja(el, (w, h) => {
        const t = el.querySelector(":scope > Text"), f = t.querySelector(":scope > Font");
        texto(textoDe(f), f, w, h, t.getAttribute("align"));
      });
      case "Transform": case "Variant": case "Metadata": case "Localization": return;
      default: avisos.add("elemento " + el.tagName);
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
  return { png: lienzo.toDataURL("image/png"), prendido: (100 * prendidos) / dentro, avisos: [...avisos] };
}`;

async function main() {
  const carpetas = process.argv.slice(2);
  if (!carpetas.length) { console.error("Uso: node scripts/previews.cjs faces/<id> [...]"); process.exit(1); }
  const raiz = path.resolve(__dirname, "..");
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  await pagina.setContent(`<script>${DIBUJAR}</script>`);
  let mal = false;
  for (const c of carpetas) {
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
    const fecha = { dia: 16, semana: 3, mes: 12 }; // miércoles 16 de diciembre (sólo para el preview)
    for (const ambiente of [false, true]) {
      const r = await pagina.evaluate(([x, f, a, d]) => dibujar(x, f, a, d), [xml, fuentes, ambiente, fecha]);
      const png = Buffer.from(r.png.split(",")[1], "base64");
      const nombre = ambiente ? "preview_ambiente.png" : "preview.png";
      fs.writeFileSync(path.join(dir, nombre), png);
      if (!ambiente) {
        fs.mkdirSync(path.join(res, "drawable-nodpi"), { recursive: true });
        fs.writeFileSync(path.join(res, "drawable-nodpi/preview.png"), png);
      }
      const id = path.basename(dir);
      console.log(`${id} ${ambiente ? "ambiente" : "activa  "}: ${r.prendido.toFixed(1)} % prendido`);
      if (ambiente && r.prendido > 15) { console.log(`  OJO: ${id} pasa el 15 % en ambiente.`); mal = true; }
      if (r.avisos.length) { console.log(`  OJO: el preview no sabe dibujar: ${r.avisos.join(", ")}. Revisalo o ponelo a mano.`); mal = true; }
    }
  }
  await navegador.close();
  process.exit(mal ? 2 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
