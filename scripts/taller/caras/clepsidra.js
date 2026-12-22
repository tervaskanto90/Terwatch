// Clepsidra: reloj de arena de bronce en el desierto. La arena cae de verdad: tarda un minuto justo y, cuando se
// termina, el reloj se da vuelta. La hora va a los costados. Dunas de día, atardecer y noche.
T.cara("clepsidra", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(3);
  const cielo = (paradas) => { const c = T.lienzo(6, 225), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 225, paradas); g.fillRect(0, 0, 6, 225); return c; };
  imagenes.dia = cielo([[0, "#1f5f94"], [0.4, "#6fa9c4"], [0.72, "#f0d9ac"], [1, "#f3c98a"]]);
  imagenes.ocaso = cielo([[0, "#2b1740"], [0.35, "#83304f"], [0.6, "#e2683f"], [0.75, "#ffb35c"], [1, "#ffd48a"]]);
  const no = T.lienzo(450, 330), gn = T.g(no); gn.fillStyle = T.lineal(gn, 0, 0, 0, 330, [[0, "#040612"], [0.6, "#0f1638"], [1, "#2a2a55"]]); gn.fillRect(0, 0, 450, 330); CL_P.estrellas(gn, 0, 0, 450, 310, 340, 29); imagenes.noche = no;
  imagenes.sol = CL_P.sol(150); imagenes.luna = CL_P.luna(104);

  // ---------- dunas ----------
  const t = T.lienzo(450, 200), g = T.g(t); g.translate(0, -250);
  const duna = (pts, luz, sombra, cresta) => { // pts: loma como curva; cresta: x donde cambia la luz
    const p = () => { g.beginPath(); g.moveTo(-10, 460); g.lineTo(...pts[0]); for (let i = 1; i < pts.length; i += 2) g.quadraticCurveTo(...pts[i], ...pts[i + 1]); g.lineTo(460, 460); g.closePath(); };
    p(); g.fillStyle = T.lineal(g, 0, 270, 0, 450, luz.map((c, i) => [i / (luz.length - 1), c])); g.fill();
    g.save(); p(); g.clip(); const [cx, cy] = cresta; g.beginPath(); g.moveTo(cx, cy - 2); g.bezierCurveTo(cx + 12, cy + 34, cx - 34, cy + 66, cx - 4, cy + 170); g.lineTo(cx + 230, 460); g.lineTo(cx + 260, cy + 70); g.quadraticCurveTo(cx + 100, cy + 26, cx, cy - 2); g.fillStyle = T.lineal(g, cx, 0, cx + 220, 0, [[0, sombra], [1, "rgba(80,30,20,0)"]]); g.fill();
    for (let i = 0; i < 60; i++) { const y = cy + 12 + az() * 150, x = az() * 450; g.strokeStyle = az() < 0.5 ? "rgba(255,235,190,.16)" : "rgba(110,55,25,.14)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 14, y - 4, x + 28, y + 4, x + 46, y - 1); g.stroke(); }
    g.restore();
  };
  duna([[-10, 312], [60, 262], [150, 296], [230, 322], [300, 290], [380, 262], [460, 306]], ["#f0c078", "#c98848", "#a8683a"], "rgba(120,58,34,.55)", [92, 279]);
  duna([[-10, 352], [90, 352], [170, 322], [240, 296], [330, 336], [390, 360], [460, 334]], ["#f7cd84", "#dc9a50", "#a8642f"], "rgba(120,52,26,.6)", [236, 310]);
  duna([[-10, 372], [80, 344], [190, 388], [300, 420], [460, 372]], ["#ffdc96", "#eaae62", "#9c5a2a"], "rgba(120,52,26,.45)", [92, 361]);
  // caravana chiquita
  const camello = (x, y, s) => { g.fillStyle = "#4a2618"; g.beginPath(); g.moveTo(x - 9 * s, y - 6 * s); g.quadraticCurveTo(x - 6 * s, y - 13 * s, x - 3 * s, y - 8 * s); g.quadraticCurveTo(x, y - 14 * s, x + 4 * s, y - 7 * s); g.quadraticCurveTo(x + 8 * s, y - 5 * s, x + 9 * s, y - 12 * s); g.lineTo(x + 14 * s, y - 12.5 * s); g.lineTo(x + 13 * s, y - 10 * s); g.lineTo(x + 11 * s, y - 9.6 * s); g.quadraticCurveTo(x + 10 * s, y - 2 * s, x + 5 * s, y - 3 * s); g.lineTo(x - 8 * s, y - 3 * s); g.closePath(); g.fill(); for (const d of [-7.5, -5, 3, 5]) g.fillRect(x + d * s, y - 4 * s, 1.1 * s, 7 * s); };
  camello(330, 318, 0.9); camello(355, 325, 0.9); camello(380, 330, 0.9);
  T.grano(t, 4, 6);
  imagenes.dunas = t;
  imagenes.dunas_noche = CL_P.mitad(CL_P.silueta(t, "#0a0c2a", 0.76)); imagenes.dunas_ocaso = CL_P.mitad(CL_P.silueta(t, "#7a1f2e", 0.3));

  // ---------- el reloj de arena (lienzo 150 × 340, simétrico) ----------
  const W = 150, A = 340, m = 75, q = 170;
  const Y0 = 30, Y1 = 162;                             // tope y cuello del bulbo de arriba
  const ancho = (y) => { const u = Math.min(1, Math.max(0, (y - Y0) / (Y1 - Y0))); const v = u < 0.12 ? Math.sqrt(1 - Math.pow(1 - u / 0.12, 2)) * 0.16 + 0.84 : 1; return 4 + 46 * v * Math.pow(Math.cos((Math.max(0, u - 0.3) / 0.7) * Math.PI / 2), 0.8); };
  const vidrio = (k, inset = 0) => { k.beginPath(); for (let y = Y0; y <= Y1; y += 2) k.lineTo(m - ancho(y) + inset, y); k.lineTo(m - 4 + inset, q); for (let y = Y1; y >= Y0; y -= 2) k.lineTo(m - ancho(y) + inset, A - y); for (let y = Y0; y <= Y1; y += 2) k.lineTo(m + ancho(y) - inset, A - y); k.lineTo(m + 4 - inset, q); for (let y = Y1; y >= Y0; y -= 2) k.lineTo(m + ancho(y) - inset, y); k.closePath(); };
  const fo = T.lienzo(W, A), gf = T.g(fo);
  vidrio(gf); gf.fillStyle = T.lineal(gf, 20, 0, 130, 0, [[0, "rgba(255,255,255,.34)"], [0.2, "rgba(210,230,240,.12)"], [0.75, "rgba(210,230,240,.1)"], [1, "rgba(255,255,255,.26)"]]); gf.fill();
  imagenes.vidrio_atras = fo;
  const re = T.lienzo(W, A), gr = T.g(re);
  vidrio(gr); gr.strokeStyle = "rgba(255,255,255,.75)"; gr.lineWidth = 1.6; gr.stroke(); gr.save(); vidrio(gr); gr.clip();
  for (const s of [0, 1]) { gr.save(); if (s) { gr.translate(0, A); gr.scale(1, -1); } gr.strokeStyle = "rgba(255,255,255,.6)"; gr.lineWidth = 5; gr.lineCap = "round"; gr.filter = "blur(1.2px)"; gr.beginPath(); for (let y = 48; y < 116; y += 3) gr.lineTo(m - ancho(y) + 10, y); gr.stroke(); gr.lineWidth = 2; gr.strokeStyle = "rgba(255,255,255,.4)"; gr.beginPath(); for (let y = 52; y < 128; y += 3) gr.lineTo(m + ancho(y) - 7, y); gr.stroke(); gr.restore(); }
  gr.restore(); gr.filter = "none";
  // marco: dos platos y tres columnas de bronce
  const BR = [[0, "#6b431a"], [0.18, "#f6d793"], [0.4, "#b07a34"], [0.7, "#7a4c1c"], [0.88, "#d9a65a"], [1, "#4b2c0e"]];
  const columna = (k, x) => { k.fillStyle = T.lineal(k, x - 4, 0, x + 4, 0, BR); T.caja(k, x - 3, 24, 6, A - 48, 2); k.fill(); for (const y of [40, 60, q - 9, q + 9, A - 60, A - 40]) { T.caja(k, x - 5, y - 4, 10, 8, 4); k.fill(); } };
  columna(gr, 12); columna(gr, W - 12); columna(gf, m);
  for (const s of [0, 1]) { gr.save(); if (s) gr.translate(0, A - 30); gr.fillStyle = T.lineal(gr, 0, 0, W, 0, BR); T.caja(gr, 2, s ? 14 : 4, W - 4, 12, 4); gr.fill(); T.caja(gr, 12, s ? 3 : 16, W - 24, 11, 3); gr.fill(); gr.fillStyle = "rgba(255,245,210,.5)"; gr.fillRect(6, s ? 15 : 5, W - 12, 1.2); gr.fillStyle = "rgba(40,18,4,.55)"; gr.fillRect(12, s ? 13 : 15.4, W - 24, 1.4); gr.restore(); }
  imagenes.marco = re;

  // ---------- arena: 20 estados (3 s cada uno), arriba baja en embudo y abajo sube en montaña ----------
  const N = 20, area = []; let total = 0; for (let y = Y1; y >= Y0 + 14; y--) { total += ancho(y) * ancho(y); area.push([y, total]); }
  const nivel = (f) => { const lleno = 0.74 * total * f; const e = area.find(([, s]) => s >= lleno); return e ? e[0] : Y0 + 14; };
  // Abajo se llena desde la base: mismo volumen, contado desde el plato.
  const base = []; let suma = 0; for (let y = Y0; y <= Y1; y++) { suma += ancho(y) * ancho(y); base.push([y, suma]); }
  const monton = (f) => { const e = base.find(([, s]) => s >= 0.74 * total * f); return A - (e ? e[0] : Y1); };
  const textura = T.lienzo(W, 150), gx = T.g(textura); gx.fillStyle = T.lineal(gx, 22, 0, 128, 0, [[0, "#ffe2a0"], [0.35, "#f0b85c"], [0.75, "#c9843a"], [1, "#8f5422"]]); gx.fillRect(0, 0, W, 150); T.grano(textura, 17, 2);
  for (let i = 0; i < N; i++) {
    const f = 1 - i / (N - 1), arriba = T.lienzo(110, 134), ka = T.g(arriba); ka.translate(-20, -30);
    if (f > 0.001) { const y = nivel(f), hoyo = Math.min(15, (Y1 - y) * 0.42) * (i ? 1 : 0.25); ka.save(); vidrio(ka, 3); ka.clip(); ka.beginPath(); ka.moveTo(0, y - 2); ka.quadraticCurveTo(m - 14, y - 1, m, y + hoyo); ka.quadraticCurveTo(m + 14, y - 1, W, y - 2); ka.lineTo(W, q); ka.lineTo(0, q); ka.closePath(); ka.clip(); ka.drawImage(textura, 0, 22); ka.fillStyle = T.lineal(ka, 0, y, 0, y + 12, [[0, "rgba(255,245,210,.6)"], [1, "rgba(255,245,210,0)"]]); ka.fillRect(0, y - 3, W, 16); ka.restore(); }
    imagenes["sube" + i] = arriba;
    const abajo = T.lienzo(110, 134), kb = T.g(abajo); kb.translate(-20, -176);
    if (i) { const y = monton(1 - f), pico = Math.min(26, 8 + i * 2.2) * (i > 15 ? 1 - (i - 15) * 0.16 : 1); kb.save(); vidrio(kb, 3); kb.clip(); kb.beginPath(); kb.moveTo(0, y + pico * 0.55); kb.quadraticCurveTo(m - 20, y + pico * 0.3, m, y - pico * 0.55); kb.quadraticCurveTo(m + 20, y + pico * 0.3, W, y + pico * 0.55); kb.lineTo(W, A); kb.lineTo(0, A); kb.closePath(); kb.clip(); kb.drawImage(textura, 0, 180); kb.fillStyle = T.lineal(kb, 30, y - 10, 120, y + 40, [[0, "rgba(255,245,210,.45)"], [0.6, "rgba(255,245,210,0)"], [1, "rgba(80,35,10,.35)"]]); kb.fillRect(0, y - 30, W, 160); kb.restore(); }
    imagenes["baja" + i] = abajo;
  }
  const r2 = T.azar(8);
  for (let q = 0; q < 4; q++) { const ch = T.lienzo(8, 140), gc = T.g(ch); for (let i = 0; i < 150; i++) { gc.fillStyle = r2() < 0.5 ? "rgba(255,226,160,.95)" : "rgba(214,150,70,.9)"; gc.fillRect(4 + (r2() - 0.5) * 3.6, r2() * 138, 1.1, 2.2); } imagenes["chorro" + q] = ch; }
  const so = T.lienzo(130, 24), gs = T.g(so); gs.fillStyle = "#3c1a0c"; gs.filter = "blur(5px)"; gs.globalAlpha = 0.6; gs.beginPath(); gs.ellipse(68, 12, 50, 5, 0, 0, 7); gs.fill(); imagenes.sombra = so;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.save(); ga.translate(C - m, C - q); ga.strokeStyle = "rgba(196,158,98,.75)"; ga.lineWidth = 1.4; vidrio(ga); ga.stroke(); for (const y of [4, A - 16]) { T.caja(ga, 2, y, W - 4, 12, 4); ga.stroke(); } ga.fillStyle = "rgba(196,158,98,.45)"; for (let i = 0; i < 90; i++) { const y = 262 + az() * 44, x = m + (az() - 0.5) * 2 * (ancho(A - y) - 6); ga.fillRect(x, y, 1.5, 1.5); } ga.restore();
  imagenes.amb = a;

  const seg = "[SECOND_MILLISECOND]", paso = `clamp(floor(${seg} / 3), 0, ${N - 1})`;
  // en el último segundo se da vuelta: media vuelta con arranque y frenada suaves
  const vuelta = `(1 - cos(clamp((${seg} - 59) * 1.02, 0, 1) * 3.14159)) * 90`;
  const RX = C - m, RY = C - q;
  const cifras = (n, expr, x, col, amb) => amb
    ? [X.texto(n, x, 172, 150, 106, X.plantilla("%02d", [expr]), { fuente: "letra", tam: 96, color: col })]
    : CL_P.rotulo(n, x, 172, 150, 106, X.plantilla("%02d", [expr]), { fuente: "letra", tam: 96, color: col, sombra: "#2a0f08", alfaSombra: 150, dy: 3 });
  const partes = [
    X.imagen("dia", "dia"), X.imagen("ocaso", "ocaso", { alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }),
    X.imagen("noche", "noche", { h: 330, alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    CL_P.astro("sol", "sol", 150, { x0: 30, x1: 420, base: 300, alto: 230, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }),
    CL_P.astro("luna", "luna", 104, { x0: 30, x1: 420, base: 300, alto: 230, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    X.imagen("dunas", "dunas", { y: 250, h: 200 }),
    X.imagen("dunas_ocaso", "dunas_ocaso", { y: 250, h: 200, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }),
    X.imagen("dunas_noche", "dunas_noche", { y: 250, h: 200, alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    X.imagen("sombra", "sombra", { x: 160, y: 383, w: 130, h: 24 }),
    X.grupo("reloj", [
      X.imagen("vidrio_atras", "vidrio_atras", { w: W, h: A }),
      X.grupo("caida", X.cuadros("chorro", "chorro", 4, 0, 0, 8, 140, 12), { x: m - 4, y: 166, width: 8, height: 140, extra: X.transform("alpha", `${seg} > 57.5 ? 0 : 255`) }),
      ...X.cuadros("sube", "sube", N, 20, 30, 110, 134, 1, { cuenta: paso }), ...X.cuadros("baja", "baja", N, 20, 176, 110, 134, 1, { cuenta: paso }),
      X.imagen("marco", "marco", { w: W, h: A }),
    ], { x: RX, y: RY, width: W, height: A, extra: X.transform("angle", vuelta) }),
    ...cifras("hora", "[HOUR_0_23]", 14, "#FFFFFF"), ...cifras("minuto", "[MINUTE]", 288, "#FFFFFF"),
  ];
  return {
    ficha: { nombre: "Clepsidra", descripcion: "Un reloj de arena de bronce plantado en el desierto. La arena tarda un minuto justo en caer y, cuando se termina, se da vuelta solo. Atrás, las dunas cambian con el sol, el atardecer y la luna.", estilo: "Animada", acento: "#F0B85C" },
    tipo: "DIGITAL", comentario: "Reloj de arena por cuadros (20 estados de 3 s) que gira media vuelta al terminar el minuto.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), ...cifras("hora_amb", "[HOUR_0_23]", 14, "#D9C39A", true), ...cifras("minuto_amb", "[MINUTE]", 288, "#D9C39A", true)]),
    fuentes: { letra: { archivo: "oswald500.ttf", texto: "0123456789" } },
  };
});
