// Bola: una bola de nieve sobre su base de madera. Adentro, una cabaña entre pinos: siempre nieva (tres capas de copos
// que se corren al inclinar la muñeca), sale humo de la chimenea y el cielo sigue la hora (sol, luna, aurora de noche)
// y el clima de verdad: nevada más cerrada si nieva, rayas de lluvia si llueve, niebla y relámpagos.
T.cara("bola", () => {
  const C = T.C, imagenes = {};
  const G = { x: 225, y: 196, r: 170 };                    // la esfera de vidrio
  const B = [G.x - G.r, G.y - G.r, G.r * 2, G.r * 2];        // su caja en pantalla
  const enB = { x: B[0], y: B[1], w: B[2], h: B[3] };
  const adentro = (fn, recortar = true) => { const c = T.lienzo(B[2], B[3]), g = T.g(c); g.translate(-B[0], -B[1]); if (recortar) { T.disco(g, G.x, G.y, G.r); g.clip(); } fn(g); return c; };
  const cielo = (paradas, fn) => adentro((g) => { g.fillStyle = T.lineal(g, 0, B[1], 0, B[1] + B[3], paradas); g.fillRect(...B); if (fn) fn(g); });

  // ---------- cielos ----------
  imagenes.cielo = cielo([[0, "#3f8ad6"], [0.45, "#9fcdf0"], [0.75, "#e9f6fd"], [1, "#ffffff"]]);
  imagenes.ocaso = cielo([[0, "#2c2c72"], [0.3, "#8a4f94"], [0.5, "#e8748a"], [0.66, "#ffb070"], [0.8, "#ffe2b0"], [1, "#fff0d8"]]);
  imagenes.noche = cielo([[0, "#030716"], [0.45, "#0a1638"], [0.8, "#1a2a5c"], [1, "#24346a"]], (g) => CL_P.estrellas(g, B[0], B[1], B[2], 230, 200, 61));
  imagenes.aurora = adentro((g) => {
    g.filter = "blur(7px)";
    for (const [y, a, tono] of [[92, 0.5, "90,255,170"], [120, 0.38, "90,220,255"], [150, 0.26, "170,130,255"]]) {
      g.strokeStyle = T.lineal(g, 60, 0, 390, 0, [[0, `rgba(${tono},0)`], [0.3, `rgba(${tono},${a})`], [0.7, `rgba(${tono},${a * 0.8})`], [1, `rgba(${tono},0)`]]); g.lineWidth = 26;
      g.beginPath(); g.moveTo(50, y + 30); g.bezierCurveTo(140, y - 40, 250, y + 50, 400, y - 16); g.stroke();
    }
  });
  imagenes.sol = CL_P.sol(120);
  imagenes.luna = CL_P.luna(96);
  imagenes.velo = cielo([[0, "rgba(84,94,110,.78)"], [0.6, "rgba(128,138,152,.66)"], [1, "rgba(160,168,178,.5)"]]);
  imagenes.niebla = cielo([[0, "rgba(224,230,236,.4)"], [0.6, "rgba(232,236,240,.8)"], [1, "rgba(238,240,243,.7)"]]);

  // ---------- la escena: montañas, lomas nevadas, pinos, cabaña, muñeco ----------
  const pino = (g, x, y, h) => {
    const w = h * 0.52;
    g.fillStyle = "#4a3320"; g.fillRect(x - h * 0.035, y - h * 0.12, h * 0.07, h * 0.13);
    for (let i = 0; i < 4; i++) {
      const y0 = y - h * 0.1 - i * h * 0.21, ww = w * (1 - i * 0.2), hh = h * 0.36;
      g.fillStyle = T.lineal(g, x - ww / 2, 0, x + ww / 2, 0, [[0, "#2f7a4a"], [0.5, "#1f5a37"], [1, "#0f3a25"]]);
      T.poligono(g, [[x - ww / 2, y0], [x, y0 - hh], [x + ww / 2, y0]]); g.fill();
      // nieve sobre las ramas, del lado de la luz
      g.fillStyle = "rgba(255,255,255,.92)"; g.beginPath(); g.moveTo(x, y0 - hh); g.lineTo(x - ww * 0.42, y0 - hh * 0.12); g.quadraticCurveTo(x - ww * 0.2, y0 - hh * 0.3, x - ww * 0.12, y0 - hh * 0.16); g.quadraticCurveTo(x, y0 - hh * 0.5, x + ww * 0.12, y0 - hh * 0.62); g.closePath(); g.fill();
    }
  };
  const loma = (g, puntos, c0, c1) => { g.beginPath(); g.moveTo(puntos[0][0], puntos[0][1]); for (let i = 1; i < puntos.length; i += 3) g.bezierCurveTo(...puntos[i], ...puntos[i + 1], ...puntos[i + 2]); g.lineTo(400, 380); g.lineTo(50, 380); g.closePath(); g.fillStyle = T.lineal(g, 0, puntos[0][1] - 20, 0, 370, [[0, c0], [1, c1]]); g.fill(); };
  const escena = adentro((g) => {
    const az = T.azar(5);
    // montañas
    for (const [x, y, w, tono] of [[120, 196, 150, "#8fa9c9"], [300, 204, 170, "#9db5d2"], [215, 214, 130, "#aec3dc"]]) {
      T.poligono(g, [[x - w / 2, 276], [x, y], [x + w / 2, 276]]); g.fillStyle = T.lineal(g, x - w / 2, 0, x + w / 2, 0, [[0, tono], [0.5, tono], [0.5, "#7a93b4"], [1, "#6c86a8"]]); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(x, y); g.lineTo(x - w * 0.16, y + 26); g.lineTo(x - w * 0.07, y + 20); g.lineTo(x - w * 0.02, y + 30); g.lineTo(x + w * 0.05, y + 19); g.lineTo(x + w * 0.13, y + 27); g.closePath(); g.fill();
    }
    loma(g, [[50, 262], [120, 244], [170, 262], [240, 262], [300, 262], [340, 246], [400, 256]], "#f4faff", "#bcd3ea");
    for (const [x, y, h] of [[84, 276, 44], [106, 282, 56], [352, 274, 50], [374, 284, 40], [198, 268, 34]]) pino(g, x, y, h);
    loma(g, [[50, 300], [130, 270], [200, 290], [270, 296], [330, 300], [360, 284], [400, 290]], "#ffffff", "#c6daee");
    // cabaña de troncos
    const cx = 262, cy = 300;
    g.fillStyle = "rgba(90,120,160,.35)"; g.beginPath(); g.ellipse(cx + 8, cy + 14, 52, 7, 0, 0, 7); g.fill();
    g.fillStyle = "#7a4a28"; g.fillRect(cx - 34, cy - 26, 68, 40);
    for (let y = cy - 26; y < cy + 14; y += 6.6) { g.fillStyle = T.lineal(g, 0, y, 0, y + 6.6, [[0, "#a06a3c"], [0.5, "#7a4a28"], [1, "#4f2e16"]]); g.fillRect(cx - 34, y, 68, 6.6); }
    T.poligono(g, [[cx - 34, cy - 26], [cx, cy - 56], [cx + 34, cy - 26]]); g.fillStyle = T.lineal(g, 0, cy - 56, 0, cy - 26, [[0, "#8a5630"], [1, "#6a3f20"]]); g.fill();
    // chimenea
    g.fillStyle = T.lineal(g, cx + 14, 0, cx + 27, 0, [[0, "#b0563c"], [1, "#7a3524"]]); g.fillRect(cx + 14, cy - 62, 13, 26);
    g.fillStyle = "#fff"; T.caja(g, cx + 11, cy - 67, 19, 8, 4); g.fill();
    // techo nevado
    g.fillStyle = T.lineal(g, cx - 44, cy - 64, cx + 44, cy - 20, [[0, "#ffffff"], [0.6, "#f0f6fc"], [1, "#c4d8ec"]]);
    g.beginPath(); g.moveTo(cx - 44, cy - 20); g.quadraticCurveTo(cx - 30, cy - 46, cx, cy - 66); g.quadraticCurveTo(cx + 30, cy - 46, cx + 44, cy - 20); g.quadraticCurveTo(cx + 38, cy - 16, cx + 33, cy - 22); g.lineTo(cx, cy - 52); g.lineTo(cx - 33, cy - 22); g.quadraticCurveTo(cx - 38, cy - 16, cx - 44, cy - 20); g.closePath(); g.fill();
    // puerta y ventana
    g.fillStyle = "#8a2f28"; T.caja(g, cx - 6, cy - 12, 15, 26, [3, 3, 0, 0]); g.fill(); g.fillStyle = "#e9c46a"; T.disco(g, cx + 5.5, cy + 2, 1.2); g.fill();
    g.fillStyle = "#3a2414"; g.fillRect(cx - 28, cy - 14, 17, 16); g.fillStyle = "#bfe0f5"; g.fillRect(cx - 26, cy - 12, 13, 12); g.fillStyle = "#3a2414"; g.fillRect(cx - 20.2, cy - 12, 1.4, 12); g.fillRect(cx - 26, cy - 6.7, 13, 1.4);
    g.fillStyle = "#fff"; T.caja(g, cx - 30, cy + 1, 21, 4, 2); g.fill();
    // nieve al pie y sendero
    loma(g, [[50, 330], [120, 306], [180, 318], [236, 314], [280, 310], [330, 322], [400, 312]], "#ffffff", "#d2e2f2");
    g.fillStyle = "rgba(150,180,215,.4)"; g.beginPath(); g.moveTo(cx - 4, cy + 14); g.quadraticCurveTo(cx - 20, 332, cx - 60, 370); g.lineTo(cx - 24, 370); g.quadraticCurveTo(cx + 2, 332, cx + 8, cy + 14); g.closePath(); g.fill();
    // pinos de adelante y muñeco de nieve
    pino(g, 118, 332, 84); pino(g, 344, 330, 70);
    const mx = 172, my = 330;
    g.fillStyle = "rgba(90,120,160,.3)"; g.beginPath(); g.ellipse(mx + 6, my + 1, 20, 4, 0, 0, 7); g.fill();
    for (const [dy, r] of [[-11, 13], [-30, 9.5], [-45, 7]]) { g.fillStyle = T.radial(g, mx, my + dy, r, [[0, "#ffffff"], [0.7, "#f2f7fc"], [1, "#b9cfe6"]], mx - r * 0.35, my + dy - r * 0.4); T.disco(g, mx, my + dy, r); g.fill(); }
    g.fillStyle = "#d63f36"; T.caja(g, mx - 8, my - 40.5, 16, 4.6, 2); g.fill(); g.fillRect(mx + 3, my - 38, 4, 11);
    g.fillStyle = "#1f1f26"; g.fillRect(mx - 7, my - 53, 14, 2.6); g.fillRect(mx - 4.5, my - 62, 9, 9.5);
    g.fillStyle = "#1f1f26"; T.disco(g, mx - 2.6, my - 47, 0.9); g.fill(); T.disco(g, mx + 2.6, my - 47, 0.9); g.fill(); T.disco(g, mx, my - 32, 1); g.fill(); T.disco(g, mx, my - 26.5, 1); g.fill();
    g.fillStyle = "#f08a2c"; T.poligono(g, [[mx, my - 45.5], [mx - 8, my - 43.6], [mx, my - 43]]); g.fill();
    g.strokeStyle = "#5a3d24"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(mx - 9, my - 31); g.lineTo(mx - 19, my - 38); g.moveTo(mx + 9, my - 31); g.lineTo(mx + 19, my - 39); g.stroke();
    // destellos en la nieve
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.5 + az() * 0.5})`; T.disco(g, 60 + az() * 330, 300 + az() * 62, 0.5 + az() * 0.6); g.fill(); }
  });
  imagenes.escena = escena;
  imagenes.escena_ocaso = CL_P.silueta(escena, "#5a2c4a", 0.3);
  const en = CL_P.silueta(escena, "#07133a", 0.7), ge = T.g(en);
  ge.translate(-B[0], -B[1]);
  ge.fillStyle = T.radial(ge, 242.5, 294, 34, [[0, "rgba(255,196,96,.85)"], [0.4, "rgba(255,180,80,.3)"], [1, "rgba(255,180,80,0)"]]); ge.fillRect(200, 260, 90, 70);
  ge.fillStyle = "#ffd98a"; ge.fillRect(236, 288, 13, 12); ge.fillStyle = "#6a3f20"; ge.fillRect(241.8, 288, 1.4, 12); ge.fillRect(236, 293.3, 13, 1.4);
  ge.fillStyle = "rgba(255,200,110,.25)"; T.poligono(ge, [[236, 302], [249, 302], [262, 330], [214, 330]]); ge.fill();
  imagenes.escena_noche = en;
  imagenes.humo = (() => { const c = T.lienzo(30, 40), k = T.g(c); k.filter = "blur(2.4px)"; k.fillStyle = "rgba(235,240,246,.85)"; T.disco(k, 13, 26, 7); k.fill(); T.disco(k, 18, 16, 6); k.fill(); T.disco(k, 12, 9, 4.5); k.fill(); return c; })();

  // ---------- copos (tres capas) y lluvia ----------
  const NW = 400, NH = 340;
  imagenes.nieve_lejos = CL_P.nieve(NW, NH, 110, { semilla: 6, rmin: 0.6, rmax: 1.2, alfa: 0.85 });
  imagenes.nieve_media = CL_P.nieve(NW, NH, 60, { semilla: 9, rmin: 1.1, rmax: 2.1, alfa: 0.95 });
  imagenes.nieve_cerca = CL_P.nieve(NW, NH, 26, { semilla: 12, rmin: 2.2, rmax: 3.8, alfa: 1 });
  imagenes.nevada = CL_P.nieve(NW, NH, 240, { semilla: 15, rmin: 0.9, rmax: 2.4, alfa: 0.95 });
  imagenes.lluvia = CL_P.lluvia(NW, NH, 150, { semilla: 4, largo: 20, incl: 4, alfa: 0.6 });

  // ---------- por fuera: fondo, vidrio y base ----------
  const f = T.lienzo(), g = T.g(f);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, 200, 300, [[0, "#232a3a"], [0.6, "#121722"], [1, "#07090e"]]); g.fill();
  // resplandor alrededor de la esfera
  g.fillStyle = T.radial(g, G.x, G.y, G.r + 34, [[0, "rgba(160,200,255,.35)"], [0.83, "rgba(160,200,255,.3)"], [1, "rgba(160,200,255,0)"]]); T.disco(g, G.x, G.y, G.r + 34); g.fill();
  g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; T.disco(g, G.x, G.y, G.r); g.fill(); g.restore();
  // el espesor del vidrio: borde oscuro por dentro y filo claro
  g.save(); T.disco(g, G.x, G.y, G.r); g.clip();
  g.fillStyle = T.radial(g, G.x, G.y, G.r, [[0, "rgba(10,20,40,0)"], [0.8, "rgba(10,20,40,0)"], [0.93, "rgba(10,20,40,.2)"], [1, "rgba(10,20,40,.62)"]]); g.fillRect(...B);
  g.fillStyle = T.radial(g, G.x + 80, G.y + 110, 120, [[0, "rgba(255,255,255,.16)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(...B);
  g.restore();
  g.strokeStyle = T.lineal(g, B[0], B[1], B[0] + B[2], B[1] + B[3], [[0, "rgba(255,255,255,.95)"], [0.4, "rgba(200,225,255,.4)"], [1, "rgba(120,150,200,.55)"]]); g.lineWidth = 2.2; T.disco(g, G.x, G.y, G.r - 1); g.stroke();
  // base de madera torneada
  const base = () => { g.beginPath(); g.moveTo(74, 350); g.bezierCurveTo(74, 318, 376, 318, 376, 350); g.lineTo(392, 450); g.lineTo(58, 450); g.closePath(); };
  T.conSombra(g, () => { g.fillStyle = "#000"; base(); g.fill(); }, { blur: 14, dx: 0, dy: -4, color: "rgba(0,0,0,.6)" });
  CL_P.madera(g, base, [50, 320, 350, 130], { claro: "#8a5630", oscuro: "#5a341a", semilla: 21, vetas: 80 });
  g.save(); base(); g.clip();
  g.fillStyle = T.lineal(g, 58, 0, 392, 0, [[0, "rgba(0,0,0,.62)"], [0.25, "rgba(255,220,170,.18)"], [0.5, "rgba(255,220,170,.05)"], [0.8, "rgba(0,0,0,.3)"], [1, "rgba(0,0,0,.7)"]]); g.fillRect(50, 320, 350, 130);
  for (const [y, a] of [[352, 0.5], [358, 0.28], [414, 0.45], [420, 0.25]]) { g.strokeStyle = `rgba(20,8,0,${a})`; g.lineWidth = 2; g.beginPath(); g.moveTo(60, y + 12); g.bezierCurveTo(60, y - 20, 390, y - 20, 390, y + 12); g.stroke(); g.strokeStyle = `rgba(255,225,180,${a * 0.5})`; g.lineWidth = 1; g.beginPath(); g.moveTo(60, y + 14); g.bezierCurveTo(60, y - 18, 390, y - 18, 390, y + 14); g.stroke(); }
  g.restore();
  // aro de bronce donde apoya la esfera
  g.strokeStyle = T.lineal(g, 74, 0, 376, 0, [[0, "#5a4318"], [0.3, "#f2d68a"], [0.55, "#b08a36"], [0.8, "#e8c873"], [1, "#4f3a14"]]); g.lineWidth = 6; g.beginPath(); g.moveTo(76, 349); g.bezierCurveTo(78, 320, 372, 320, 374, 349); g.stroke();
  // placa de bronce
  const P = [140, 370, 170, 34];
  T.conSombra(g, () => { g.fillStyle = "#000"; T.caja(g, ...P, 5); g.fill(); }, { blur: 4, dx: 1, dy: 2 });
  T.caja(g, ...P, 5); g.fillStyle = T.lineal(g, P[0], P[1], P[0] + P[2], P[1] + P[3], [[0, "#f6e2a2"], [0.35, "#d4ad55"], [0.6, "#b58a34"], [0.85, "#e6c670"], [1, "#9a7428"]]); g.fill();
  g.strokeStyle = "rgba(90,60,10,.55)"; g.lineWidth = 1; T.caja(g, P[0] + 3.5, P[1] + 3.5, P[2] - 7, P[3] - 7, 3); g.stroke();
  for (const x of [P[0] + 9, P[0] + P[2] - 9]) { g.fillStyle = "#7a5a1c"; T.disco(g, x, P[1] + P[3] / 2, 2); g.fill(); g.fillStyle = "rgba(255,255,255,.5)"; T.disco(g, x - 0.6, P[1] + P[3] / 2 - 0.6, 0.8); g.fill(); }
  T.grano(f, 3, 5);
  imagenes.frente = CL_P.redondo(f);
  // reflejos del vidrio (se corren al inclinar la muñeca)
  imagenes.brillo = (() => { const c = T.lienzo(), k = T.g(c);
    k.save(); T.disco(k, G.x, G.y, G.r - 6); k.clip();
    k.filter = "blur(5px)"; k.strokeStyle = "rgba(255,255,255,.34)"; k.lineWidth = 16; k.lineCap = "round"; k.beginPath(); k.arc(G.x, G.y, G.r - 26, Math.PI * 1.08, Math.PI * 1.42); k.stroke();
    k.strokeStyle = "rgba(255,255,255,.14)"; k.lineWidth = 9; k.beginPath(); k.arc(G.x, G.y, G.r - 20, Math.PI * 0.12, Math.PI * 0.36); k.stroke();
    k.filter = "blur(1.5px)"; k.fillStyle = "rgba(255,255,255,.5)"; k.save(); k.translate(126, 104); k.rotate(-0.72); T.caja(k, -15, -9, 30, 18, 5); k.fill(); k.fillStyle = "rgba(255,255,255,.32)"; T.caja(k, -15, 14, 30, 7, 3); k.fill(); k.restore();
    k.restore(); return c; })();

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a), linea = "rgba(170,200,235,.5)";
  ga.strokeStyle = linea; ga.lineWidth = 1.5; ga.beginPath(); ga.arc(G.x, G.y, G.r - 1, Math.PI * 0.74, Math.PI * 2.26); ga.stroke();
  ga.beginPath(); ga.moveTo(74, 350); ga.bezierCurveTo(74, 318, 376, 318, 376, 350); ga.stroke();
  ga.beginPath(); ga.moveTo(74, 350); ga.lineTo(66, 400); ga.moveTo(376, 350); ga.lineTo(384, 400); ga.stroke();
  ga.strokeStyle = "rgba(170,200,235,.38)"; ga.lineWidth = 1.2;
  T.poligono(ga, [[228, 274], [262, 244], [296, 274]]); ga.stroke(); ga.strokeRect(232, 274, 60, 34);
  for (const [x, y, h] of [[118, 316, 70], [344, 314, 58]]) { T.poligono(ga, [[x - h * 0.26, y], [x, y - h], [x + h * 0.26, y]]); ga.stroke(); }
  for (let i = 0; i < 26; i++) { const r = T.azar(70 + i); ga.fillStyle = "rgba(220,235,255,.6)"; T.disco(ga, 95 + r() * 260, 170 + r() * 130, 0.9 + r() * 0.8); ga.fill(); }
  imagenes.amb = a;

  // ---------- escena ----------
  const lluvioso = [T.clima.LLUVIA, T.clima.TORMENTA];
  const NX = B[0] - 30, NY = B[1] - NH;
  const copos = (nombre, periodo, vaiven, fase, gyro) => T.xml.imagen(nombre, nombre, { x: NX, y: NY, w: NW, h: NH * 2,
    extra: T.xml.transform("y", `${NY} + (${T.anim.ciclo(periodo, fase)}) * ${NH}`) + T.xml.transform("x", `${NX} + ${T.anim.onda(periodo, fase)} * ${vaiven}`) + T.xml.gyro(gyro) });
  const sube = (nombre, recurso, x, y, w, h, periodo, fase, dx, dy, alfa) => T.xml.imagen(nombre, recurso, { x, y, w, h, alpha: 0,
    extra: T.xml.transform("x", `${x} + (${T.anim.ciclo(periodo, fase)}) * ${dx}`) + T.xml.transform("y", `${y} + (${T.anim.ciclo(periodo, fase)}) * ${dy}`) + T.xml.transform("alpha", `sin((${T.anim.ciclo(periodo, fase)}) * 3.14159) * ${alfa}`) });
  const partes = [
    T.xml.imagen("cielo", "cielo", enB),
    T.xml.imagen("ocaso", "ocaso", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo()) }),
    T.xml.imagen("noche", "noche", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    T.xml.imagen("aurora", "aurora", { ...enB, alpha: 0, extra: T.xml.transform("alpha", `(1 - ${T.luz.DIA}) * (150 + ${T.anim.onda(20)} * 90)`) + T.xml.transform("x", `${B[0]} + ${T.anim.onda(30, 0.2)} * 10`) }),
    CL_P.astro("sol", "sol", 120, { x0: 86, x1: 364, base: 268, alto: 84, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }),
    CL_P.astro("luna", "luna", 96, { x0: 86, x1: 364, base: 268, alto: 84, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    T.clima.capa("cubierto", CL_P.MAL_TIEMPO, [T.xml.imagen("velo", "velo", enB)]),
    `<PartDraw ${T.xml.attrs({ name: "relampago", x: B[0], y: B[1], width: B[2], height: B[3], alpha: 0 })}><Rectangle x="0" y="0" width="${B[2]}" height="${B[3]}"><Fill color="#F2F6FF"/></Rectangle>${T.xml.transform("alpha", CL_P.relampago(215))}</PartDraw>`,
    T.xml.imagen("escena", "escena", enB),
    T.xml.imagen("escena_ocaso", "escena_ocaso", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo()) }),
    T.xml.imagen("escena_noche", "escena_noche", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    sube("humo0", "humo", 270, 204, 30, 40, 6, 0, 16, -46, 215),
    sube("humo1", "humo", 270, 204, 30, 40, 6, 0.33, 22, -50, 190),
    sube("humo2", "humo", 270, 204, 30, 40, 6, 0.66, 12, -42, 200),
    T.clima.capa("niebla", [T.clima.NIEBLA], [T.xml.imagen("niebla_img", "niebla", enB)]),
    T.xml.grupo("copos", [copos("nieve_lejos", 20, 6, 0, 0.12), copos("nieve_media", 12, 9, 0.3, 0.28), copos("nieve_cerca", 6, 12, 0.6, 0.5)],
      { extra: T.xml.transform("alpha", `${T.clima.es(lluvioso)} ? 70 : 255`) }),
    T.clima.capa("nevada", [T.clima.NIEVE], [T.xml.imagen("nevada_img", "nevada", { x: NX, y: NY, w: NW, h: NH * 2, extra: T.xml.transform("y", `${NY} + (${T.anim.ciclo(4)}) * ${NH}`) + T.xml.transform("x", `${NX} + ${T.anim.onda(4, 0.4)} * 8`) + T.xml.gyro(0.35) })]),
    T.clima.capa("lluvia", lluvioso, [T.xml.cinta("lluvia_img", "lluvia", { x: NX, y: NY, w: NW, h: NH * 2, dy: NH, ciclo: T.anim.ciclo(1) })]),
    T.xml.imagen("frente", "frente"),
    T.xml.imagen("brillo", "brillo", { extra: T.xml.gyro(0.22) }),
    ...CL_P.hora("hora", 95, 66, 260, 84, { fuente: "letra", tam: 76, color: "#FFFFFF", sombra: "#0A1840", alfaSombra: 120, dy: 3 }),
    ...CL_P.rotulo("clima", 105, 150, 240, 22, CL_P.TEMP_Y_ESTADO(), { fuente: "SYNC_TO_DEVICE", tam: 15, color: "#FFFFFF", sombra: "#0A1840", alfaSombra: 150, si: CL_P.HAY_CLIMA }),
    T.xml.texto("fecha", P[0], P[1] + 6, P[2], 22, T.xml.plantilla("%s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), { fuente: "placa", tam: 15, color: "#4A3208", espaciado: 0.08 }),
  ];
  const ambiente = [
    T.xml.imagen("amb", "amb"),
    T.xml.texto("hora_amb", 95, 66, 260, 84, T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 76, color: "#C9D6E8" }),
  ];
  return {
    ficha: { nombre: "Bola de nieve", descripcion: "Una bola de nieve con su cabaña entre pinos: los copos caen en tres capas y se corren al inclinar la muñeca, sale humo de la chimenea y de noche se prende la ventana bajo la aurora. Sigue el clima de tu zona: nevada cerrada, lluvia, niebla o relámpagos.", estilo: "Animada", acento: "#BFE0F5" },
    tipo: "DIGITAL", comentario: "Bola de nieve: copos en cinta con paralaje (Gyro), cielo por hora (T.luz) y capas por clima (T.clima).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "playfair600.ttf", texto: "0123456789:" }, placa: { archivo: "cinzel500.ttf", texto: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ0123456789. " } },
  };
});
