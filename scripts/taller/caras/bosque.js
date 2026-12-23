// Bosque: un claro con un ciervo que cambia con las cuatro estaciones (las del hemisferio sur, según el mes).
// Hojas que caen en otoño, nieve en invierno, flores en primavera, luciérnagas en las noches de verano.
T.cara("bosque", () => {
  const imagenes = {}, X = T.xml, A = T.anim;
  const EST = {
    verano: { cielo: ["#4aa3d8", "#a9dcec", "#eef7d8"], lejos: ["#9cc7b4", "#6fa88a"], copa: ["#8ccb5a", "#4d9440", "#22582c"], suelo: ["#7fb84a", "#2f6b2c"], tronco: ["#7a5a3a", "#3b2717"] },
    otono: { cielo: ["#7f9fc0", "#e6d3b8", "#ffe3b0"], lejos: ["#d9b38c", "#b87f58"], copa: ["#ffb63a", "#e0662a", "#8c2a1c"], suelo: ["#c98a3c", "#6e3b1c"], tronco: ["#6e4f3a", "#33211a"] },
    invierno: { cielo: ["#56749a", "#a3b8cd", "#eef2f5"], lejos: ["#b9c8d6", "#93a7ba"], copa: null, suelo: ["#ffffff", "#aebfd2"], tronco: ["#6a6263", "#2f2a30"] },
    primavera: { cielo: ["#6fb7e6", "#c4e6f2", "#fff0ea"], lejos: ["#b4d3b0", "#86b58c"], copa: ["#ffd9e4", "#f293b4", "#a84a78"], suelo: ["#a4d060", "#48873a"], tronco: ["#7c5c48", "#3a251c"] },
  };
  const arbol = (g, x, y, h, e, s, blur = 0, inc = 0) => {
    const az = T.azar(s), puntas = []; g.save(); if (blur) g.filter = `blur(${blur}px)`; g.lineCap = "round";
    const rama = (x0, y0, a, l, w, n) => { const x1 = x0 + Math.sin(a) * l, y1 = y0 - Math.cos(a) * l; g.strokeStyle = T.lineal(g, x0 - w, 0, x0 + w, 0, [[0, e.tronco[0]], [1, e.tronco[1]]]); g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + (az() - 0.5) * l * 0.2, (y0 + y1) / 2, x1, y1); g.stroke(); if (!e.copa && w > 1.2) { g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = w * 0.36; g.beginPath(); g.moveTo(x0 - w * 0.25, y0 - w * 0.2); g.lineTo(x1 - w * 0.25, y1 - w * 0.25); g.stroke(); } if (n <= 2) puntas.push([x1, y1]); if (n) for (const d of [-1, 1, ...(az() > 0.45 ? [0.15] : [])]) rama(x1, y1, a + d * (0.36 + az() * 0.3), l * (0.66 + az() * 0.14), w * 0.62, n - 1); };
    rama(x, y, (az() - 0.5) * 0.1 + inc, h * 0.36, h * 0.062, e.copa ? 4 : 6);
    if (e.copa) { const [cl, me, os] = e.copa, top = y - h; for (const [col, dx, dy, r, k] of [[os, 3, 5, 1.15, 1], [me, 0, 0, 1, 2], [cl, -4, -5, 0.62, 1]]) for (const [px, py] of puntas) for (let i = 0; i < k * (h > 200 ? 16 : 3); i++) { const q = Math.min(h * 0.055, 6.2) * r * (0.7 + az() * 0.7), xx = px + dx + (az() + az() - 1) * h * 0.1, yy = py + dy + (az() + az() - 1) * h * 0.09; g.fillStyle = col; g.globalAlpha = 0.86; g.beginPath(); g.ellipse(xx, yy, q, q * 0.72, az() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; for (const [px, py] of puntas) for (let i = 0; i < 5; i++) { g.fillStyle = az() > 0.5 ? cl : me; const q = 1 + az() * 1.8; T.disco(g, px + (az() - 0.6) * h * 0.17, py + (az() - 0.65) * h * 0.16, q); g.fill(); } }
    g.restore();
  };
  for (const [n, e] of Object.entries(EST)) {
    const c = T.lienzo(), g = T.g(c), az = T.azar(9);
    g.fillStyle = T.lineal(g, 0, 0, 0, 330, [[0, e.cielo[0]], [0.6, e.cielo[1]], [1, e.cielo[2]]]); g.fillRect(0, 0, 450, 450);
    // monte lejano en dos planos, con bruma
    for (const [y, al, k] of [[262, 0.55, 0], [284, 0.8, 1]]) { g.save(); g.globalAlpha = al; g.fillStyle = e.lejos[k]; g.beginPath(); g.moveTo(0, 450); for (let x = 0; x <= 450; x += 9) g.lineTo(x, y - 34 - az() * 3 - 7 * Math.sin(x * 0.05 + k) - 18 * Math.sin(x * 0.013 + k * 2)); g.lineTo(450, 450); g.fill(); g.restore(); }
    g.fillStyle = T.lineal(g, 0, 240, 0, 330, [[0, "rgba(255,250,235,0)"], [1, "rgba(255,250,235,.62)"]]); g.fillRect(0, 240, 450, 90);
    for (const [x, h, s] of [[128, 132, 3], [196, 112, 8], [262, 118, 12], [330, 136, 5]]) { g.save(); g.globalAlpha = 0.62; arbol(g, x, 326, h, e, s, 0.8); g.restore(); }
    // claro
    g.beginPath(); g.moveTo(0, 336); g.bezierCurveTo(110, 312, 330, 318, 450, 334); g.lineTo(450, 450); g.lineTo(0, 450); g.fillStyle = T.lineal(g, 0, 318, 0, 450, [[0, e.suelo[0]], [1, e.suelo[1]]]); g.fill();
    g.save(); g.filter = "blur(5px)"; g.fillStyle = "rgba(255,246,205,.36)"; g.beginPath(); g.ellipse(225, 345, 120, 13, 0, 0, 7); g.fill(); g.restore();
    for (let i = 0; i < 520; i++) { const x = az() * 450, y = 332 + az() ** 0.8 * 116, k = (y - 320) / 120; if (n === "invierno") { g.fillStyle = `rgba(${az() > 0.5 ? "255,255,255" : "130,155,190"},${0.12 + az() * 0.22})`; g.beginPath(); g.ellipse(x, y, 7 * k + 2, 1.4, 0, 0, 7); g.fill(); } else { g.strokeStyle = az() > 0.5 ? e.suelo[0] : e.suelo[1]; g.globalAlpha = 0.7; g.lineWidth = 0.7 + k; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (az() - 0.5) * 5, y - 3 - k * 8); g.stroke(); g.globalAlpha = 1; } }
    if (n === "primavera" || n === "verano") for (let i = 0; i < (n === "primavera" ? 130 : 40); i++) { const x = az() * 450, y = 345 + az() * 100, r = 1.3 + (y - 340) / 62; g.fillStyle = ["#ffffff", "#ffd84a", "#f07ab0", "#b088f0"][i % 4]; for (let p = 0; p < 5; p++) { const [a, b] = T.pol(r, p * 72, x, y); T.disco(g, a, b, r * 0.72); g.fill(); } g.fillStyle = "#e89a20"; T.disco(g, x, y, r * 0.6); g.fill(); }
    if (n === "otono") for (let i = 0; i < 260; i++) { const x = az() * 450, y = 336 + az() * 112, r = 1.8 + (y - 330) / 38; g.fillStyle = ["#ffb63a", "#e0662a", "#b03a22", "#f0d060"][i % 4]; g.save(); g.translate(x, y); g.rotate(az() * 3); g.beginPath(); g.ellipse(0, 0, r, r * 0.45, 0, 0, 7); g.fill(); g.restore(); }
    arbol(g, 22, 376, 300, e, 40, 0, -0.34); arbol(g, 430, 380, 306, e, 34, 0, 0.36);
    CL_P.redondo(c); imagenes[n] = c;
  }
  // ---------- ciervo de perfil, mirando a la izquierda ----------
  const ciervo = (col) => { const c = T.lienzo(150, 170), k = T.g(c); k.lineJoin = k.lineCap = "round"; const P = col || T.lineal(k, 0, 60, 0, 130, [[0, "#b9793f"], [0.6, "#96592a"], [1, "#6e3d1c"]]), O = col || "#5c3217";
    const pata = (p, fill) => { T.poligono(k, p); k.fillStyle = fill; k.fill(); };
    pata([[64, 112], [72, 112], [69, 138], [70, 160], [65, 160], [65, 138]], O); pata([[112, 106], [122, 104], [115, 132], [118, 160], [113, 160], [110, 133]], O);
    k.fillStyle = P; k.beginPath(); k.moveTo(48, 84); k.bezierCurveTo(60, 76, 92, 80, 112, 78); k.bezierCurveTo(126, 78, 130, 92, 126, 106); k.bezierCurveTo(120, 118, 104, 114, 92, 117); k.bezierCurveTo(76, 122, 58, 120, 52, 108); k.bezierCurveTo(46, 100, 44, 92, 48, 84); k.fill();
    k.beginPath(); k.moveTo(48, 106); k.bezierCurveTo(38, 92, 36, 74, 36, 58); k.lineTo(50, 50); k.bezierCurveTo(54, 64, 60, 74, 72, 82); k.closePath(); k.fill();
    k.beginPath(); k.moveTo(51, 47); k.bezierCurveTo(46, 40, 36, 41, 31, 47); k.bezierCurveTo(26, 53, 18, 57, 15, 60); k.bezierCurveTo(13, 65, 18, 67, 23, 66); k.bezierCurveTo(32, 66, 40, 66, 46, 62); k.closePath(); k.fill();
    k.beginPath(); k.moveTo(49, 47); k.bezierCurveTo(54, 40, 62, 38, 66, 40); k.bezierCurveTo(63, 48, 56, 52, 50, 52); k.fill();
    pata([[51, 106], [64, 110], [59, 136], [60, 162], [54, 162], [54, 137]], P); pata([[104, 108], [126, 98], [125, 122], [120, 136], [124, 162], [118, 162], [114, 138], [116, 124]], P);
    k.beginPath(); k.ellipse(128, 88, 4, 8, -0.35, 0, 7); k.fill();
    k.strokeStyle = col || "#e6cfa4"; const asta = (dx, w) => { const l = (p) => { k.beginPath(); k.moveTo(...p[0]); k.quadraticCurveTo(...p[1], ...p[2]); k.stroke(); }; k.lineWidth = w; l([[45 + dx, 43], [58 + dx, 26], [44 + dx, 5]]); k.lineWidth = w * 0.8; l([[49 + dx, 36], [38 + dx, 32], [31 + dx, 22]]); l([[52 + dx, 25], [42 + dx, 20], [36 + dx, 9]]); l([[51 + dx, 17], [60 + dx, 13], [62 + dx, 4]]); }; if (!col) k.strokeStyle = "#b99a6c"; asta(7, 2.4); if (!col) k.strokeStyle = "#ecd9b0"; asta(0, 3);
    if (!col) { k.fillStyle = "#f3e2c6"; k.beginPath(); k.ellipse(127, 91, 2.4, 6, -0.35, 0, 7); k.fill(); k.beginPath(); k.moveTo(40, 66); k.bezierCurveTo(38, 82, 44, 96, 50, 104); k.bezierCurveTo(52, 94, 48, 80, 48, 64); k.closePath(); k.globalAlpha = 0.55; k.fill(); k.globalAlpha = 1; k.fillStyle = "rgba(243,226,198,.8)"; k.beginPath(); k.ellipse(80, 117, 20, 3.4, 0, 0, 7); k.fill(); for (const [x, y] of [[76, 88], [86, 92], [96, 87], [106, 92], [92, 99], [112, 86], [80, 98]]) { T.disco(k, x, y, 1.7); k.fill(); } k.fillStyle = "#1a0d06"; T.disco(k, 35, 51.5, 2.2); k.fill(); k.beginPath(); k.ellipse(16.5, 61.5, 3, 2.6, 0, 0, 7); k.fill(); k.fillStyle = "#fff"; T.disco(k, 34.4, 50.8, 0.8); k.fill(); k.fillStyle = "#2a170c"; for (const x of [54, 65, 113, 118]) k.fillRect(x, 158, 6, 4); k.globalCompositeOperation = "source-atop"; k.fillStyle = T.lineal(k, 20, 30, 120, 150, [[0, "rgba(255,230,180,.28)"], [0.5, "rgba(255,230,180,0)"], [1, "rgba(20,5,20,.35)"]]); k.fillRect(0, 0, 150, 170); }
    return c; };
  imagenes.ciervo = ciervo(); imagenes.ciervo_n = CL_P.mitad(CL_P.silueta(imagenes.ciervo, "#060a20", 0.6));
  const som = T.lienzo(150, 24), ks = T.g(som); ks.filter = "blur(4px)"; ks.fillStyle = "rgba(10,15,25,.5)"; ks.beginPath(); ks.ellipse(78, 12, 54, 6, 0, 0, 7); ks.fill(); imagenes.sombra = som;
  // ---------- noche, luna, luciérnagas ----------
  const no = T.lienzo(), kn = T.g(no); kn.fillStyle = T.lineal(kn, 0, 0, 0, 450, [[0, "rgba(4,8,34,.93)"], [0.6, "rgba(10,20,58,.76)"], [1, "rgba(4,8,30,.82)"]]); kn.fillRect(0, 0, 450, 450); imagenes.noche = CL_P.mitad(no);
  const es = T.lienzo(450, 230); CL_P.estrellas(T.g(es), 60, 10, 330, 210, 90, 6); imagenes.estrellas = es; imagenes.luna = CL_P.luna(110);
  const oc = T.lienzo(225, 225), ko = T.g(oc); ko.fillStyle = T.lineal(ko, 0, 0, 0, 225, [[0, "rgba(90,40,110,.5)"], [0.65, "rgba(255,120,60,.42)"], [1, "rgba(90,30,40,.45)"]]); ko.fillRect(0, 0, 225, 225); imagenes.ocaso = oc;
  const lu = T.lienzo(24, 24), kl = T.g(lu); kl.fillStyle = T.radial(kl, 12, 12, 12, [[0, "#fdffd0"], [0.18, "#e8ff7a"], [0.4, "rgba(200,255,80,.45)"], [1, "rgba(180,255,60,0)"]]); kl.fillRect(0, 0, 24, 24); imagenes.luz = lu;
  // hojas y pétalos que caen: dos cintas cada uno
  const caen = (cols, n, s, r0) => { const c = T.lienzo(450, 900), k = T.g(c), az = T.azar(s); for (let i = 0; i < n; i++) { const x = az() * 450, y = az() * 450, r = r0 * (0.7 + az() * 0.7), q = az() * 6.3; for (const o of [-450, 0, 450]) { k.save(); k.translate(x, y + o + 0); k.rotate(q); k.fillStyle = cols[i % cols.length]; k.beginPath(); k.moveTo(-r, 0); k.quadraticCurveTo(0, -r * 0.8, r, 0); k.quadraticCurveTo(0, r * 0.8, -r, 0); k.fill(); k.strokeStyle = "rgba(80,20,10,.4)"; k.lineWidth = 0.7; k.beginPath(); k.moveTo(-r, 0); k.lineTo(r, 0); k.stroke(); k.restore(); } } return c; };
  imagenes.hojas = caen(["#ffb63a", "#e0662a", "#c23f22", "#f0d060"], 22, 6, 6.5); imagenes.petalos = caen(["#ffdbe6", "#ffb8cf", "#ffffff"], 24, 8, 3.8); imagenes.copos = CL_P.nieve(450, 450, 110, { semilla: 5, rmax: 2.5 }); imagenes.lluvia = CL_P.lluvia(450, 450, 180, { semilla: 6, largo: 22, incl: 4, alfa: 0.48 });
  // ambiente: silueta del ciervo en línea y el piso
  const a = T.lienzo(), ka = T.g(a), sil = ciervo("#fff"), li = T.lienzo(150, 170), kk = T.g(li); for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) kk.drawImage(sil, dx, dy); kk.globalCompositeOperation = "destination-out"; kk.drawImage(sil, 0, 0); kk.globalCompositeOperation = "source-in"; kk.fillStyle = "#d9a468"; kk.fillRect(0, 0, 150, 170); ka.drawImage(li, 150, 192); ka.strokeStyle = "#4c6a44"; ka.lineWidth = 1.4; ka.beginPath(); ka.moveTo(48, 358); ka.bezierCurveTo(130, 346, 330, 346, 402, 358); ka.stroke(); imagenes.amb = a;

  const M = "[MONTH]", es_ = { verano: `(${M} == 12 || ${M} == 1 || ${M} == 2)`, otono: `(${M} == 3 || ${M} == 4 || ${M} == 5)`, invierno: `(${M} == 6 || ${M} == 7 || ${M} == 8)`, primavera: `(${M} == 9 || ${M} == 10 || ${M} == 11)` };
  const si = (e, a_ = 255) => ({ alpha: 0, extra: X.transform("alpha", `${es_[e]} ? ${a_} : 0`) }), mal = [2, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA];
  const nocheA = { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }, D = { y: -450, h: 900 };
  const LU = [[110, 300, 6, 0], [160, 350, 5, 0.3], [205, 285, 10, 0.6], [262, 372, 6, 0.8], [300, 300, 5, 0.15], [345, 340, 10, 0.45], [240, 325, 12, 0.7], [135, 385, 10, 0.2], [320, 395, 6, 0.55]];
  const partes = [
    ...Object.keys(EST).map((n) => X.imagen(n, n, si(n))),
    T.clima.capa("gris", mal, [`<PartDraw name="gris_r" x="0" y="0" width="450" height="450"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#6A6F7C8C"/></Rectangle></PartDraw>`]),
    X.imagen("ocaso", "ocaso", { alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }),
    X.imagen("sombra", "sombra", { x: 150, y: 342, w: 150, h: 24 }), X.imagen("ciervo", "ciervo", { x: 150, y: 192, w: 150, h: 170 }),
    X.grupo("noche_g", [X.imagen("noche", "noche"), X.imagen("estrellas", "estrellas", { h: 230 }), X.imagen("luna", "luna", { x: 258, y: 118, w: 110, h: 110 }), X.imagen("ciervo2", "ciervo", { x: 150, y: 192, w: 150, h: 170 }), X.imagen("ciervo_n", "ciervo_n", { x: 150, y: 192, w: 150, h: 170 }),
      X.grupo("luces", LU.map(([x, y, p, f], i) => X.imagen("luz" + i, "luz", { x: x - 12, y: y - 12, w: 24, h: 24, extra: X.transform("x", `${x - 12} + ${A.onda(p * 2 > 20 ? 20 : p * 2, f)} * 16`) + X.transform("y", `${y - 12} + ${A.onda(p, f + 0.3)} * 9`) + X.transform("alpha", `clamp(${A.onda(p / 2 === 2.5 ? 5 : p / 2, f)} * 1.4 + 0.3, 0, 1) * 255`) })), si("verano"))], nocheA),
    X.grupo("otono_g", [X.cinta("hojas", "hojas", { ...D, dy: 450, ciclo: A.ciclo(12) })], { ...si("otono"), extra: si("otono").extra + X.gyro(0.3) }), X.grupo("prim_g", [X.cinta("petalos", "petalos", { ...D, dy: 450, ciclo: A.ciclo(15) })], { ...si("primavera"), extra: si("primavera").extra + X.gyro(0.3) }),
    X.grupo("inv_g", [X.cinta("copos", "copos", { ...D, dy: 450, ciclo: A.ciclo(15) })], si("invierno", 200)),
    T.clima.capa("lluvia_g", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { ...D, dy: 450, ciclo: A.ciclo(1) })]), T.clima.capa("nieve_g", [T.clima.NIEVE], [X.cinta("nieve", "copos", { ...D, dy: 450, ciclo: A.ciclo(10) })]),
    ...CL_P.hora("h", 75, 58, 300, 104, { fuente: "hora", tam: 84, alfaSombra: 170, sombra: "#101a30" }),
    ...CL_P.rotulo("fecha", 125, 402, 200, 28, X.plantilla("%d de %s", ["[DAY]", "[MONTH_F]"]), { fuente: "letra", tam: 19, color: "#FFFFFF", alfaSombra: 190 }),
  ];
  return {
    ficha: { nombre: "Bosque", descripcion: "Un ciervo en el claro de un bosque que vive las cuatro estaciones: hojas que caen en otoño, nieve en invierno, flores en primavera y luciérnagas en las noches de verano.", estilo: "Animada", acento: "#5FA844" },
    tipo: "DIGITAL", comentario: "Una escena por estación del hemisferio sur (por mes); de noche, luna y luciérnagas en verano.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("hora_amb", 75, 58, 300, 104, X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "hora", tam: 84, color: "#DCE8D2" })]),
    fuentes: { hora: { archivo: "cinzel500.ttf", texto: "0123456789:" }, letra: { archivo: "jost400.ttf", texto: "abcdefghijklmnopqrstuvwxyzáéíóúñ 0123456789" } },
  };
});
