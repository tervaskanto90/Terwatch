// Horizonte: la pampa. Cielo ancho que cambia con la hora (el sol y la luna cruzan de lado a lado), un molino cuya
// rueda gira (más rápido con viento o tormenta), un ombú, pasto que se mece, pájaros de día y bichitos de luz de noche.
// El clima de verdad suma nubes, lluvia, nieve, niebla y relámpagos.
T.cara("horizonte", () => {
  const C = T.C, imagenes = {};
  const H = 292;                                   // la línea del horizonte
  const cieloDe = (paradas, fn) => { const c = T.lienzo(450, 300), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 300, paradas); g.fillRect(0, 0, 450, 300); if (fn) fn(g); return c; };
  const enCielo = { x: 0, y: 0, w: 450, h: 300 };

  // ---------- cielos ----------
  imagenes.cielo = cieloDe([[0, "#1b62c4"], [0.45, "#4f9fe6"], [0.8, "#a6d5f7"], [0.97, "#e3f2fc"], [1, "#eef7fd"]]);
  imagenes.ocaso = cieloDe([[0, "#1f2162"], [0.3, "#6a3f8f"], [0.55, "#cf5b7c"], [0.75, "#ff8d4f"], [0.9, "#ffc56b"], [1, "#ffe7a6"]]);
  imagenes.noche = cieloDe([[0, "#02050f"], [0.5, "#081230"], [0.85, "#15224c"], [1, "#22305c"]], (g) => {
    g.save(); g.translate(225, 120); g.rotate(-0.42); g.fillStyle = T.lineal(g, 0, -55, 0, 55, [[0, "rgba(150,170,255,0)"], [0.5, "rgba(160,180,255,.13)"], [1, "rgba(150,170,255,0)"]]); g.fillRect(-320, -55, 640, 110); g.restore();
    CL_P.estrellas(g, 0, 0, 450, 280, 330, 41);
  });
  imagenes.sol = CL_P.sol(150);
  imagenes.luna = CL_P.luna(112);
  imagenes.nubes = CL_P.cintaNubes(450, 200, [[60, 150, 20, { semilla: 2, alfa: 0.9 }], [210, 60, 14, { semilla: 5, alfa: 0.8 }], [350, 190 - 30, 17, { semilla: 8, alfa: 0.86 }]]);
  const gris = { luz: "#a9b1be", sombra: "#565f6e" };
  imagenes.nubarrones = CL_P.cintaNubes(450, 250, [[40, 60, 44, { ...gris, semilla: 3 }], [170, 120, 38, { ...gris, semilla: 6 }], [290, 50, 48, { ...gris, semilla: 9 }], [410, 130, 36, { ...gris, semilla: 12 }], [100, 190, 34, { ...gris, semilla: 15, alfa: 0.92 }], [330, 210, 30, { ...gris, semilla: 18, alfa: 0.9 }]]);
  imagenes.velo = cieloDe([[0, "rgba(72,82,98,.78)"], [0.7, "rgba(116,126,142,.68)"], [1, "rgba(150,158,170,.6)"]]);

  // ---------- pájaros (dos cuadros: alas arriba y alas abajo) ----------
  for (const k of [0, 1]) {
    const c = T.lienzo(150, 60), g = T.g(c); g.strokeStyle = "rgba(20,28,40,.85)"; g.lineCap = "round"; g.lineWidth = 1.6;
    for (const [x, y, s] of [[20, 30, 7], [52, 16, 6], [58, 42, 6], [92, 24, 5], [100, 50, 5], [130, 36, 4.5]]) {
      const a = k ? 0.15 : -0.55;
      g.beginPath(); g.moveTo(x - s, y + s * a); g.quadraticCurveTo(x - s * 0.5, y - s * (k ? 0.1 : 0.5), x, y); g.quadraticCurveTo(x + s * 0.5, y - s * (k ? 0.1 : 0.5), x + s, y + s * a); g.stroke();
    }
    imagenes["aves" + k] = c;
  }

  // ---------- la tierra: campo, monte lejano, huella, alambrado, ombú, torre del molino ----------
  const t = T.lienzo(), g = T.g(t), az = T.azar(7);
  // bruma del horizonte (queda sobre el cielo)
  g.fillStyle = T.lineal(g, 0, H - 26, 0, H, [[0, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,.35)"]]); g.fillRect(0, H - 26, 450, 26);
  // monte lejano
  for (let x = -5; x < 455; x += 5 + az() * 9) { if (az() < 0.38) continue; const r = 3 + az() * 5; g.fillStyle = `rgba(${50 + az() * 20},${92 + az() * 22},${70 + az() * 18},.95)`; g.beginPath(); g.ellipse(x, H - r * 0.5, r * 1.3, r, 0, 0, 7); g.fill(); }
  // rancho a lo lejos
  g.fillStyle = "#efe6d2"; g.fillRect(246, H - 9, 15, 9); T.poligono(g, [[243, H - 9], [253.5, H - 16], [264, H - 9]]); g.fillStyle = "#9a4a34"; g.fill(); g.fillStyle = "#5a4630"; g.fillRect(251, H - 6, 3, 4);
  // campo
  g.fillStyle = T.lineal(g, 0, H, 0, 450, [[0, "#c9d07e"], [0.12, "#a3bb58"], [0.45, "#6f9a3a"], [1, "#3c6a22"]]); g.fillRect(0, H, 450, 160);
  g.save(); g.beginPath(); g.rect(0, H, 450, 160); g.clip();
  for (let i = 0; i < 26; i++) { const k = az(), y = H + 3 + k * k * 150, w = 30 + k * 190; g.fillStyle = az() < 0.5 ? `rgba(225,215,120,${0.07 + az() * 0.1})` : `rgba(30,70,20,${0.06 + az() * 0.1})`; g.beginPath(); g.ellipse(az() * 450, y, w, 1.5 + k * 9, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 1500; i++) { const k = az(), y = H + 1 + k * k * 158, l = 1 + k * 7; g.strokeStyle = az() < 0.5 ? `rgba(235,235,150,${az() * 0.22})` : `rgba(20,50,12,${az() * 0.28})`; g.lineWidth = 0.6 + k; const x = az() * 450; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (az() - 0.5) * 2, y - l); g.stroke(); }
  // huella de tierra hacia el horizonte
  g.fillStyle = T.lineal(g, 0, H, 0, 450, [[0, "rgba(214,190,140,.9)"], [1, "rgba(150,112,70,.95)"]]);
  g.beginPath(); g.moveTo(262, H); g.quadraticCurveTo(250, 350, 150, 450); g.lineTo(262, 450); g.quadraticCurveTo(278, 350, 265, H); g.closePath(); g.fill();
  g.strokeStyle = "rgba(90,60,30,.35)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(263, H + 4); g.quadraticCurveTo(256, 350, 178, 450); g.moveTo(264.5, H + 4); g.quadraticCurveTo(272, 350, 240, 450); g.stroke();
  g.restore();
  // vacas a lo lejos
  for (const [x, y, s, manchada] of [[150, 301, 1, 1], [172, 298, 0.8, 0], [196, 304, 1.15, 1]]) {
    g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.ellipse(x + 2 * s, y + 6.5 * s, 8 * s, 1.6 * s, 0, 0, 7); g.fill();
    g.fillStyle = manchada ? "#f1ede4" : "#3a2a20"; T.caja(g, x - 6 * s, y - 3 * s, 12 * s, 6.5 * s, 2.5 * s); g.fill(); T.caja(g, x - 9.5 * s, y - 2 * s, 4.5 * s, 4 * s, 1.5 * s); g.fill();
    g.fillRect(x - 5 * s, y + 3 * s, 1.4 * s, 3.5 * s); g.fillRect(x + 3.5 * s, y + 3 * s, 1.4 * s, 3.5 * s);
    if (manchada) { g.fillStyle = "#2b2420"; T.disco(g, x + 1 * s, y - 0.5 * s, 2.2 * s); g.fill(); T.disco(g, x - 3.5 * s, y + 1 * s, 1.4 * s); g.fill(); }
  }
  // alambrado en perspectiva
  const poste = (k) => [262 + (422 - 262) * k + 30 * k * k, H + (450 - H) * k, 58 * k];
  const ks = [0.05, 0.09, 0.14, 0.21, 0.31, 0.45, 0.64, 0.9];
  for (const f of [0.92, 0.6, 0.3]) { g.strokeStyle = "rgba(40,36,30,.55)"; g.lineWidth = 0.8; g.beginPath(); ks.forEach((k, i) => { const [x, y, h] = poste(k); g[i ? "lineTo" : "moveTo"](x, y - h * f); }); g.stroke(); }
  for (const k of ks) { const [x, y, h] = poste(k), w = 1 + 5 * k; g.fillStyle = "rgba(0,0,0,.22)"; g.beginPath(); g.ellipse(x + h * 0.25, y, h * 0.3, w * 0.5, 0, 0, 7); g.fill(); g.fillStyle = T.lineal(g, x - w / 2, 0, x + w / 2, 0, [[0, "#9a7a52"], [1, "#4c3824"]]); g.fillRect(x - w / 2, y - h, w, h); }
  // ombú: tronco ancho con raíces y copa enorme
  g.fillStyle = "rgba(10,30,8,.35)"; g.beginPath(); g.ellipse(118, 336, 96, 11, 0, 0, 7); g.fill();
  g.fillStyle = T.lineal(g, 70, 0, 150, 0, [[0, "#8b7355"], [0.5, "#6a543c"], [1, "#3f3022"]]);
  g.beginPath(); g.moveTo(58, 338); g.bezierCurveTo(84, 326, 92, 300, 94, 262); g.lineTo(128, 262); g.bezierCurveTo(130, 300, 142, 326, 172, 338); g.bezierCurveTo(150, 334, 140, 336, 128, 340); g.bezierCurveTo(118, 334, 108, 334, 98, 340); g.bezierCurveTo(86, 334, 74, 334, 58, 338); g.closePath(); g.fill();
  g.strokeStyle = "rgba(30,20,10,.35)"; g.lineWidth = 1.2; for (const x of [100, 108, 117, 124]) { g.beginPath(); g.moveTo(x, 264); g.quadraticCurveTo(x + (x - 111) * 0.5, 310, x + (x - 111) * 2.2, 336); g.stroke(); }
  const copa = [[111, 228, 52], [62, 250, 40], [160, 248, 42], [86, 212, 38], [138, 210, 38], [36, 266, 26], [188, 266, 26], [111, 262, 46], [70, 278, 24], [152, 278, 26]];
  const hojas = (k, grosor) => { for (const [x, y, r] of copa) { T.disco(k, x, y, r + grosor); k.fill(); } };
  g.fillStyle = "#234f2a"; hojas(g, 0);
  g.save(); g.beginPath(); for (const [x, y, r] of copa) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip();
  g.fillStyle = T.lineal(g, 30, 170, 190, 310, [[0, "#86bd5b"], [0.4, "#3f8540"], [1, "#16361d"]]); g.fillRect(0, 160, 230, 160);
  for (let i = 0; i < 520; i++) { const x = 10 + az() * 210, y = 170 + az() * 140, r = 2 + az() * 5; g.fillStyle = az() < 0.5 ? `rgba(170,215,110,${az() * 0.22})` : `rgba(8,30,14,${az() * 0.26})`; g.beginPath(); g.ellipse(x, y, r * 1.5, r, az() * 3, 0, 7); g.fill(); }
  g.restore();
  // torre del molino y tanque australiano
  const mx = 344, my = 206;                         // el eje de la rueda
  g.fillStyle = "rgba(10,30,8,.3)"; g.beginPath(); g.ellipse(mx + 22, 338, 58, 7, 0, 0, 7); g.fill();
  g.fillStyle = T.lineal(g, 372, 0, 432, 0, [[0, "#c5ccd2"], [0.4, "#9099a2"], [1, "#59626b"]]); g.beginPath(); g.ellipse(402, 336, 30, 5.5, 0, 0, Math.PI); g.lineTo(372, 320); g.lineTo(432, 320); g.closePath(); g.fill();
  g.fillStyle = "#3d6f9a"; g.beginPath(); g.ellipse(402, 320, 30, 5.5, 0, 0, 7); g.fill(); g.strokeStyle = "#dfe5ea"; g.lineWidth = 1.2; g.beginPath(); g.ellipse(402, 320, 30, 5.5, 0, 0, 7); g.stroke();
  for (let x = 376; x < 432; x += 4) { g.strokeStyle = "rgba(0,0,0,.14)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, 323); g.lineTo(x, 338); g.stroke(); }
  g.lineCap = "round";
  const pata = (x0, x1, c) => { g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x0, 338); g.lineTo(x1, my + 8); g.stroke(); };
  pata(322, 340, "#7b858f"); pata(366, 348, "#4d565f");
  g.lineWidth = 1.1;
  for (let i = 0; i < 4; i++) { const y0 = 338 - i * 31, y1 = y0 - 31, a = (y) => 322 + (340 - 322) * ((338 - y) / (338 - my - 8)), b = (y) => 366 + (348 - 366) * ((338 - y) / (338 - my - 8));
    g.strokeStyle = "#6a747e"; g.beginPath(); g.moveTo(a(y0), y0); g.lineTo(b(y1), y1); g.moveTo(b(y0), y0); g.lineTo(a(y1), y1); g.moveTo(a(y1), y1); g.lineTo(b(y1), y1); g.stroke(); }
  // veleta (la cola del molino)
  g.strokeStyle = "#5f6871"; g.lineWidth = 2; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + 44, my + 3); g.stroke();
  g.fillStyle = T.lineal(g, mx + 40, my - 10, mx + 66, my + 14, [[0, "#d7dde2"], [1, "#7c868f"]]); T.poligono(g, [[mx + 40, my - 3], [mx + 66, my - 11], [mx + 66, my + 15], [mx + 40, my + 7]]); g.fill();
  T.grano(t, 3, 13);
  imagenes.tierra = t;
  imagenes.tierra_ocaso = CL_P.silueta(t, "#3a1c2c", 0.34);
  const tn = CL_P.silueta(t, "#06112a", 0.76), gn = T.g(tn);
  gn.fillStyle = T.radial(gn, 252.5, H - 4, 12, [[0, "rgba(255,196,110,.9)"], [1, "rgba(255,196,110,0)"]]); gn.fillRect(238, H - 18, 30, 28); gn.fillStyle = "#ffdc96"; gn.fillRect(251, H - 6, 3, 3.5);
  imagenes.tierra_noche = tn;

  // ---------- la rueda del molino ----------
  const rueda = T.chica(84, (k, c) => {
    for (let i = 0; i < 18; i++) {
      k.save(); k.translate(c, c); k.rotate((i * 20 * Math.PI) / 180);
      k.fillStyle = T.lineal(k, -5, 0, 5, 0, [[0, "#eef1f3"], [0.5, "#aeb6bd"], [1, "#69727b"]]); T.poligono(k, [[-1.6, -10], [1.6, -10], [5.6, -38], [-4.4, -38]]); k.fill();
      k.restore();
    }
    k.strokeStyle = "#59626b"; k.lineWidth = 1.4; T.disco(k, c, c, 37); k.stroke(); T.disco(k, c, c, 22); k.stroke();
    k.fillStyle = T.radial(k, c, c, 6, [[0, "#f2f4f5"], [1, "#59626b"]], c - 2, c - 2); T.disco(k, c, c, 6); k.fill();
  });
  imagenes.rueda = rueda.img;
  imagenes.rueda_noche = CL_P.silueta(rueda.img, "#06112a", 0.76);

  // ---------- pasto de adelante (dos capas que se mecen) ----------
  const pasto = (semilla, n, alto, tonos) => {
    const c = T.lienzo(480, 86), k = T.g(c), r = T.azar(semilla);
    for (let i = 0; i < n; i++) {
      const x = r() * 480, h = alto * (0.45 + r() * 0.55), w = 1.6 + r() * 2.6, d = (r() - 0.5) * 22;
      k.fillStyle = tonos[Math.floor(r() * tonos.length)];
      k.beginPath(); k.moveTo(x - w, 86); k.quadraticCurveTo(x - w * 0.4 + d * 0.3, 86 - h * 0.6, x + d, 86 - h); k.quadraticCurveTo(x + w * 0.6 + d * 0.3, 86 - h * 0.6, x + w, 86); k.closePath(); k.fill();
    }
    return c;
  };
  imagenes.pasto_atras = pasto(3, 210, 46, ["#4c7f2c", "#5d9134", "#3f6f26", "#7aa743"]);
  imagenes.pasto_adelante = pasto(8, 170, 70, ["#234a18", "#2f5c1e", "#1b3b13", "#3c6e24"]);
  const noc = T.lienzo(450, 120), gno = T.g(noc); gno.fillStyle = T.lineal(gno, 0, 0, 0, 120, [[0, "rgba(6,17,42,0)"], [0.4, "rgba(6,17,42,.7)"], [1, "rgba(6,17,42,.78)"]]); gno.fillRect(0, 0, 450, 120);
  imagenes.pasto_noche = noc;

  // ---------- bichitos de luz ----------
  const bicho = T.lienzo(22, 22), gb = T.g(bicho);
  gb.fillStyle = T.radial(gb, 11, 11, 11, [[0, "rgba(240,255,150,1)"], [0.22, "rgba(215,255,110,.85)"], [0.5, "rgba(190,255,90,.25)"], [1, "rgba(190,255,90,0)"]]); gb.fillRect(0, 0, 22, 22);
  imagenes.bicho = bicho;

  // ---------- clima ----------
  imagenes.lluvia = CL_P.lluvia(450, 450, 230, { semilla: 4, largo: 24, incl: 5, alfa: 0.55 });
  imagenes.nieve_lejos = CL_P.nieve(490, 450, 190, { semilla: 6, rmin: 0.6, rmax: 1.4, alfa: 0.8 });
  imagenes.nieve_cerca = CL_P.nieve(490, 450, 80, { semilla: 9, rmin: 1.6, rmax: 3.2, alfa: 0.95 });
  const nb = T.lienzo(450, 450), gnb = T.g(nb); gnb.fillStyle = T.lineal(gnb, 0, 0, 0, 450, [[0, "rgba(210,216,222,.35)"], [0.55, "rgba(226,230,234,.86)"], [0.75, "rgba(226,230,234,.8)"], [1, "rgba(210,216,222,.45)"]]); gnb.fillRect(0, 0, 450, 450);
  imagenes.niebla = nb;
  const mt = T.lienzo(450, 450), gmt = T.g(mt); gmt.fillStyle = "rgba(60,70,84,.42)"; gmt.fillRect(0, H - 30, 450, 190); gmt.globalCompositeOperation = "destination-in"; gmt.fillStyle = T.lineal(gmt, 0, H - 30, 0, H + 10, [[0, "rgba(0,0,0,0)"], [1, "#000"]]); gmt.fillRect(0, 0, 450, 450);
  imagenes.sombra_nube = mt;

  // ---------- ambiente: horizonte, molino y ombú en línea fina ----------
  const a = T.lienzo(), ga = T.g(a), linea = "rgba(150,175,200,.55)";
  ga.strokeStyle = linea; ga.lineWidth = 2.6; for (const [x, y, r] of copa) { T.disco(ga, x, y, r); ga.stroke(); }
  ga.fillStyle = "#000"; hojas(ga, 0); ga.fillRect(0, H, 450, 160);
  ga.lineWidth = 1.3; ga.beginPath(); ga.moveTo(95, 276); ga.quadraticCurveTo(93, 286, 88, H); ga.moveTo(127, 276); ga.quadraticCurveTo(129, 286, 136, H); ga.stroke();
  ga.beginPath(); ga.moveTo(0, H); ga.lineTo(450, H); ga.stroke();
  ga.beginPath(); ga.moveTo(326, H); ga.lineTo(340, my + 8); ga.moveTo(362, H); ga.lineTo(348, my + 8); ga.moveTo(mx, my); ga.lineTo(mx + 44, my + 3); ga.stroke();
  T.poligono(ga, [[mx + 40, my - 3], [mx + 66, my - 11], [mx + 66, my + 15], [mx + 40, my + 7]]); ga.stroke();
  T.disco(ga, mx, my, 37); ga.stroke(); T.disco(ga, mx, my, 22); ga.stroke();
  for (let i = 0; i < 9; i++) { const [x0, y0] = T.pol(8, i * 40, mx, my), [x1, y1] = T.pol(37, i * 40, mx, my); ga.beginPath(); ga.moveTo(x0, y0); ga.lineTo(x1, y1); ga.stroke(); }
  imagenes.amb = a;

  // ---------- escena ----------
  const viento = T.clima.es(T.clima.VIENTO, T.clima.TORMENTA);
  const girar = `${viento} ? (${T.anim.ciclo(12)}) * 1440 : (${T.anim.ciclo(12)}) * 360`;
  const bichos = [[150, 356, 4, 0], [70, 330, 5, 0.3], [250, 372, 6, 0.55], [322, 350, 5, 0.8], [196, 322, 3, 0.15], [382, 372, 4, 0.6], [112, 386, 6, 0.4]].map(([x, y, p, f], i) =>
    T.xml.imagen("bicho" + i, "bicho", { x, y, w: 22, h: 22, alpha: 0, extra: T.xml.transform("alpha", `(1 - ${T.luz.DIA}) * clamp(${T.anim.onda(p, f)} * 1.6, 0, 1) * 255`) + T.xml.transform("x", `${x} + ${T.anim.onda(12, f)} * 14`) + T.xml.transform("y", `${y} + ${T.anim.onda(10, f + 0.25)} * 9`) }));
  const partes = [
    T.xml.imagen("cielo", "cielo", enCielo),
    T.xml.imagen("ocaso", "ocaso", { ...enCielo, alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo()) }),
    T.xml.imagen("noche", "noche", { ...enCielo, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    CL_P.astro("sol", "sol", 150, { x0: 36, x1: 414, base: H + 4, alto: 132, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }),
    CL_P.astro("luna", "luna", 112, { x0: 36, x1: 414, base: H + 4, alto: 128, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    T.xml.grupo("nubes_g", [T.xml.cinta("nubes", "nubes", { x: -450, y: 14, w: 900, h: 200, dx: 450, ciclo: T.anim.cicloLento(3) })], { extra: T.xml.transform("alpha", `235 - (1 - ${T.luz.DIA}) * 150`) }),
    T.xml.grupo("aves", T.xml.cuadros("ave", "aves", 2, 0, 0, 150, 60, 3), { x: 460, y: 52, width: 150, height: 60, alpha: 0,
      extra: T.xml.transform("x", `460 - (${T.anim.ciclo(30)}) * 620`) + T.xml.transform("y", `52 + ${T.anim.onda(6)} * 7`) + T.xml.transform("alpha", T.luz.dia(235)) }),
    T.clima.capa("cubierto", CL_P.MAL_TIEMPO, [
      T.xml.imagen("velo", "velo", enCielo),
      T.xml.cinta("nubarrones", "nubarrones", { x: -450, y: 0, w: 900, h: 250, dx: 450, ciclo: T.anim.ciclo(60) }),
    ]),
    `<PartDraw name="relampago" x="0" y="0" width="450" height="300" alpha="0"><Rectangle x="0" y="0" width="450" height="300"><Fill color="#F2F6FF"/></Rectangle>${T.xml.transform("alpha", CL_P.relampago(225))}</PartDraw>`,
    T.xml.imagen("tierra", "tierra"),
    ...T.xml.giro("rueda", "rueda", mx, my, 84, girar),
    T.xml.imagen("pasto_atras", "pasto_atras", { x: -15, y: 352, w: 480, h: 86, extra: T.xml.transform("x", `-15 + ${T.anim.onda(5)} * 4`) }),
    T.xml.imagen("pasto_adelante", "pasto_adelante", { x: -15, y: 366, w: 480, h: 86, extra: T.xml.transform("x", `-15 + ${T.anim.onda(4, 0.3)} * 6`) }),
    T.clima.capa("sombra", CL_P.MAL_TIEMPO, [T.xml.imagen("sombra_nube", "sombra_nube")]),
    T.xml.imagen("tierra_ocaso", "tierra_ocaso", { alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo()) }),
    T.xml.grupo("de_noche", [
      T.xml.imagen("tierra_noche", "tierra_noche"),
      ...T.xml.giro("rueda_noche", "rueda_noche", mx, my, 84, girar),
      T.xml.imagen("pasto_noche", "pasto_noche", { x: 0, y: 330, w: 450, h: 120 }),
    ], { alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    ...bichos,
    T.clima.capa("niebla", [T.clima.NIEBLA], [T.xml.imagen("niebla_img", "niebla")]),
    T.clima.capa("lluvia", [T.clima.LLUVIA, T.clima.TORMENTA], [T.xml.cinta("lluvia_img", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
    T.clima.capa("nieve", [T.clima.NIEVE], [
      T.xml.cinta("nieve_lejos", "nieve_lejos", { x: -20, y: -450, w: 490, h: 900, dy: 450, ciclo: T.anim.ciclo(15) }),
      T.xml.imagen("nieve_cerca", "nieve_cerca", { x: -20, y: -450, w: 490, h: 900, extra: T.xml.transform("y", `-450 + (${T.anim.ciclo(6)}) * 450`) + T.xml.transform("x", `-20 + ${T.anim.onda(6)} * 14`) }),
    ]),
    ...CL_P.hora("hora", 55, 46, 340, 104, { fuente: "letra", tam: 98, alfaSombra: 95, dy: 3 }),
    ...CL_P.rotulo("clima", 75, 146, 300, 24, CL_P.TEMP_Y_ESTADO(), { fuente: "SYNC_TO_DEVICE", tam: 17, color: "#FFFFFF", alfaSombra: 110, si: CL_P.HAY_CLIMA }),
  ];
  const ambiente = [
    T.xml.imagen("amb", "amb"),
    T.xml.texto("hora_amb", 55, 46, 340, 104, T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 98, color: "#C4D2E0" }),
  ];
  return {
    ficha: { nombre: "Horizonte", descripcion: "La pampa con su cielo enorme: el sol y la luna cruzan según la hora, gira la rueda del molino (más rápido con viento), se mece el pasto, pasan pájaros de día y de noche salen los bichitos de luz. Con el clima de tu zona llegan nubes, lluvia, nieve, niebla y relámpagos.", estilo: "Animada", acento: "#7FC0F5" },
    tipo: "DIGITAL", comentario: "Paisaje de pampa: cielos por hora (T.luz), capas por clima (T.clima), rueda del molino y pasto con [SECOND_MILLISECOND].",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "jost300.ttf", texto: "0123456789:" } },
  };
});
