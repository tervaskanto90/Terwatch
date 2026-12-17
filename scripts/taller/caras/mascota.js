// Mascota: un juguete de mascota virtual de los 90. Carcasa de plástico con forma de huevo, tres botones y una
// pantalla de matriz de puntos donde vive un bicho de píxeles: camina y salta, se pone contento con los pasos,
// tiene hambre si faltan, se enferma con poca batería y duerme de noche. El clima sale en el ícono de arriba.
T.cara("mascota", () => {
  const C = T.C, imagenes = {};
  const P = 4;                                    // tamaño del punto de la pantalla
  const L = { x: 125, y: 122, w: 200, h: 176 };   // pantalla: 50 × 44 puntos
  const TINTA = "#1f2718", FONDO_LCD = "#a7b397";
  const pal = { "#": TINTA };
  const dot = (cx, cy) => [L.x + cx * P, L.y + cy * P];

  // ---------- fondo: escritorio, carcasa y pantalla vacía ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(90);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, C, 240, [[0, "#2a2350"], [0.7, "#191437"], [1, "#0c0a20"]], 150, 120); g.fill();
  // garabatos noventosos, muy apagados
  g.save(); T.disco(g, C, C, 225); g.clip();
  const tonos = ["#ff5fa2", "#35d6c9", "#ffd23f", "#8f6bff"];
  for (let i = 0; i < 46; i++) {
    const x = az() * 450, y = az() * 450, t = tonos[i % 4], k = i % 3;
    g.save(); g.translate(x, y); g.rotate(az() * 6.28); g.globalAlpha = 0.20; g.strokeStyle = t; g.fillStyle = t; g.lineWidth = 3; g.lineCap = "round";
    if (k === 0) { g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(-6, -9, 0, 0); g.quadraticCurveTo(6, 9, 12, 0); g.stroke(); }
    else if (k === 1) { g.beginPath(); g.moveTo(0, -8); g.lineTo(8, 6); g.lineTo(-8, 6); g.closePath(); g.stroke(); }
    else { T.disco(g, 0, 0, 4); g.fill(); }
    g.restore();
  }
  g.restore();
  // huevo
  const huevo = (m = 0) => {
    g.beginPath(); g.moveTo(225, 24 + m);
    g.bezierCurveTo(335 - m * 0.7, 24 + m, 404 - m, 150, 404 - m, 262);
    g.bezierCurveTo(404 - m, 366 - m * 0.4, 322, 428 - m, 225, 428 - m);
    g.bezierCurveTo(128, 428 - m, 46 + m, 366 - m * 0.4, 46 + m, 262);
    g.bezierCurveTo(46 + m, 150, 115 + m * 0.7, 24 + m, 225, 24 + m); g.closePath();
  };
  // argolla del llavero
  g.strokeStyle = T.lineal(g, 200, 0, 250, 40, T.ACERO); g.lineWidth = 5; T.disco(g, 225, 14, 15); g.stroke();
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 1; T.disco(g, 225, 14, 17.5); g.stroke();
  T.conSombra(g, () => { huevo(); g.fillStyle = "#000"; g.fill(); }, { blur: 22, dx: 8, dy: 12, color: "rgba(0,0,0,.75)" });
  huevo(); g.fillStyle = T.radial(g, 225, 240, 300, [[0, "#a886ff"], [0.35, "#7a49dc"], [0.8, "#4a22a6"], [1, "#2d1272"]], 150, 110); g.fill();
  g.save(); huevo(); g.clip();
  // lo que se adivina adentro del plástico traslúcido
  g.globalAlpha = 0.16; g.strokeStyle = "#1a0a4a"; g.fillStyle = "#1a0a4a"; g.lineWidth = 2;
  T.disco(g, 225, 392, 20); g.stroke(); T.disco(g, 92, 250, 6); g.fill(); T.disco(g, 358, 250, 6); g.fill(); T.disco(g, 225, 60, 6); g.fill();
  T.caja(g, 108, 104, 234, 212, 26); g.stroke();
  g.globalAlpha = 1;
  // canto oscuro y junta de las dos mitades
  g.strokeStyle = "rgba(20,5,70,.55)"; g.lineWidth = 10; huevo(); g.stroke();
  g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 1.2; huevo(9); g.stroke();
  g.strokeStyle = "rgba(20,5,70,.35)"; g.lineWidth = 1.2; huevo(10.5); g.stroke();
  // brillos del plástico
  g.fillStyle = T.radial(g, 138, 120, 95, [[0, "rgba(255,255,255,.55)"], [0.5, "rgba(255,255,255,.12)"], [1, "rgba(255,255,255,0)"]]);
  g.beginPath(); g.ellipse(138, 120, 46, 86, T.rad(32), 0, 6.3); g.fill();
  g.fillStyle = "rgba(255,255,255,.5)"; g.beginPath(); g.ellipse(120, 96, 9, 22, T.rad(36), 0, 6.3); g.fill();
  g.fillStyle = T.radial(g, 330, 370, 90, [[0, "rgba(190,150,255,.30)"], [1, "rgba(190,150,255,0)"]]); g.fillRect(230, 280, 200, 170);
  g.restore();
  // marco amarillo de la pantalla
  const M = { x: L.x - 19, y: L.y - 19, w: L.w + 38, h: L.h + 38 };
  T.conSombra(g, () => { T.caja(g, M.x, M.y, M.w, M.h, 30); g.fillStyle = "#000"; g.fill(); }, { blur: 8, dx: 3, dy: 4, color: "rgba(10,0,50,.6)" });
  T.caja(g, M.x, M.y, M.w, M.h, 30); g.fillStyle = T.lineal(g, M.x, M.y, M.x + M.w, M.y + M.h, [[0, "#fff0a0"], [0.25, "#ffd23f"], [0.75, "#f0aa10"], [1, "#b97800"]]); g.fill();
  T.caja(g, M.x + 4, M.y + 4, M.w - 8, M.h - 8, 26); g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.2; g.stroke();
  T.caja(g, L.x - 6, L.y - 6, L.w + 12, L.h + 12, 9); g.fillStyle = T.lineal(g, L.x, L.y, L.x + L.w, L.y + L.h, [[0, "#8a5a00"], [1, "#ffe27a"]]); g.fill();
  T.hundido(g, (m = 0) => T.caja(g, L.x - m, L.y - m, L.w + 2 * m, L.h + 2 * m, 5), { fondo: FONDO_LCD, prof: 4 });
  // puntos apagados de la matriz
  g.fillStyle = "rgba(40,55,30,.055)";
  for (let j = 0; j < 44; j++) for (let i = 0; i < 50; i++) g.fillRect(L.x + i * P, L.y + j * P, P - 1, P - 1);
  // corazones vacíos (los llenos van encima según la batería)
  const CORAZON = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."];
  const HUECO = [".##.##.", "#..#..#", "#.....#", ".#...#.", "..#.#..", "...#..."];
  const corX = (k) => 17 + k * 8;
  for (let k = 0; k < 4; k++) RT_px(g, HUECO, { "#": "rgba(31,39,24,.8)" }, ...dot(corX(k), 3), P, 1);
  // suelo del bicho
  g.fillStyle = "rgba(31,39,24,.8)"; for (let i = 2; i < 48; i += 2) g.fillRect(L.x + i * P, L.y + 32 * P, P - 1, P - 1);
  // botones
  [[163, 350], [225, 366], [287, 350]].forEach(([x, y]) => {
    T.disco(g, x, y, 18.5); g.fillStyle = "rgba(20,5,70,.6)"; g.fill();
    T.conSombra(g, () => { T.disco(g, x, y, 15); g.fillStyle = "#000"; g.fill(); }, { blur: 5, dx: 2, dy: 3, color: "rgba(10,0,50,.7)" });
    T.disco(g, x, y, 15); g.fillStyle = T.radial(g, x, y, 17, [[0, "#ff9cc6"], [0.6, "#ff4f97"], [1, "#b81562"]], x - 5, y - 6); g.fill();
    g.fillStyle = "rgba(255,255,255,.6)"; g.beginPath(); g.ellipse(x - 5, y - 6, 5, 3, T.rad(-35), 0, 6.3); g.fill();
  });
  T.texto(g, "MASCOTA VIRTUAL", C, 319, { fuente: "jost400", tam: 9.5, color: "rgba(255,255,255,.75)", espaciado: 3.2 });
  T.grano(c, 2.5, 7);
  imagenes.fondo = c;

  // ---------- lo que se prende en la pantalla ----------
  const tinta = (filas) => RT_sprite(filas, pal, P, 1);
  // el bicho: cuerpo + ojos + boca + pies, 20 × 18 puntos
  const CUERPO = ["....................", ".....##......##.....", "....#..#....#..#....", "....#..######..#....", "...#............#...", "..#..............#..",
    "..#..............#..", ".#................#.", ".#................#.", ".#................#.", ".#................#.", ".#................#.",
    "..#..............#..", "..#..............#..", "...##..........##...", ".....##########.....", "....................", "...................."];
  const bicho = (sellos) => {
    const m = CUERPO.map((f) => [...f]);
    for (const [x, y, filas] of sellos) filas.forEach((f, j) => [...f].forEach((ch, i) => { if (ch === "#") m[y + j][x + i] = "#"; }));
    return tinta(m.map((f) => f.join("")));
  };
  const OJOS = { abiertos: [[6, 7, ["##", "##"]], [12, 7, ["##", "##"]]], contentos: [[5, 7, [".#.", "#.#"]], [12, 7, [".#.", "#.#"]]],
    cerrados: [[5, 8, ["###"]], [12, 8, ["###"]]], cruz: [[5, 6, ["#.#", ".#.", "#.#"]], [12, 6, ["#.#", ".#.", "#.#"]]],
    tristes: [[6, 7, ["##", "##"]], [12, 7, ["##", "##"]], [5, 5, ["..#", ".#."]], [12, 5, ["#..", ".#."]]], guino: [[5, 8, ["###"]], [12, 7, ["##", "##"]]] };
  const BOCA = { sonrisa: [[8, 10, ["#..#", ".##."]]], abierta: [[8, 10, ["####", ".##."]]], triste: [[8, 10, [".##.", "#..#"]]], recta: [[8, 11, ["####"]]], mareo: [[7, 10, ["#.#.#.", ".#.#.#"]]], o: [[9, 10, ["##", "##"]]] };
  const PIES = { a: [[4, 16, ["###......###"]]], b: [[6, 16, ["###..###"]]], quieto: [[5, 16, ["###....###"]]] };
  const BRAZOS = { arriba: [[0, 4, ["#"]], [1, 5, ["#"]], [19, 4, ["#"]], [18, 5, ["#"]]], abajo: [[0, 10, ["#"]], [19, 10, ["#"]]], cachetes: [[4, 10, ["#"]], [15, 10, ["#"]]] };
  const estados = {
    normal: [[...OJOS.abiertos, ...BOCA.sonrisa, ...PIES.a], [...OJOS.abiertos, ...BOCA.sonrisa, ...PIES.b]],
    feliz: [[...OJOS.contentos, ...BOCA.abierta, ...PIES.a, ...BRAZOS.arriba, ...BRAZOS.cachetes], [...OJOS.contentos, ...BOCA.abierta, ...PIES.b, ...BRAZOS.abajo, ...BRAZOS.cachetes]],
    hambre: [[...OJOS.tristes, ...BOCA.triste, ...PIES.quieto], [...OJOS.tristes, ...BOCA.o, ...PIES.quieto]],
    enfermo: [[...OJOS.cruz, ...BOCA.mareo, ...PIES.quieto], [...OJOS.cruz, ...BOCA.recta, ...PIES.quieto]],
    dormido: [[...OJOS.cerrados, ...BOCA.recta, ...PIES.quieto], [...OJOS.cerrados, ...BOCA.o, ...PIES.quieto]],
  };
  for (const [nombre, cuadros] of Object.entries(estados)) cuadros.forEach((s, k) => { imagenes[`${nombre}${k}`] = bicho(s); });
  // íconos
  const NUBE = ["....###....", "...#####...", "..#######..", ".#########.", "###########", "###########", ".#########."];
  const iconos = {
    sol0: [".....#.....", ".#...#...#.", "..#.....#..", "....###....", "...#####...", "##.#####.##", "...#####...", "....###....", "..#.....#..", ".#...#...#."],
    sol1: ["...........", "..#..#..#..", "...........", "....###....", ".#.#####.#.", "...#####...", ".#.#####.#.", "....###....", "...........", "..#..#..#.."],
    luna: [".....###...", "...###.....", "..###......", "..##.......", "..##.......", "..###......", "..####...#.", "...######..", ".....###...", "..........."],
    nube: ["...........", ...NUBE, "...........", "..........."],
    lluvia0: [...NUBE, "...........", "..#...#...#", ".#...#...#."], lluvia1: [...NUBE, "...........", "#...#...#..", "...#...#..."],
    nieve0: [...NUBE, "...........", ".#...#...#.", "...#...#..."], nieve1: [...NUBE, "...........", "...#...#...", ".#...#...#."],
    rayo0: [...NUBE, "....##.....", "...##......", "....#......"], rayo1: [...NUBE, "...........", "..#...#...#", ".#...#...#."],
    corazon: CORAZON,
    zeta0: ["........", "........", "........", "........", "........", "###.....", ".#......", "###....."],
    zeta1: ["...#####", "......#.", ".....#..", "....#...", "...#####", "###.....", ".#......", "###....."],
    cubiertos: ["#.#.#...#", "#.#.#..##", "#.#.#..##", "#####..##", ".###...##", "..#....##", "..#.....#", "..#.....#", "..#.....#"],
    pila: ["#########.", "#.......##", "#.#.....##", "#.#.....##", "#.......##", "#########."],
  };
  for (const [n, filas] of Object.entries(iconos)) imagenes[n] = tinta(filas);

  // ---------- rejilla, vidrio y penumbra ----------
  const r = T.lienzo(), gr = T.g(r);
  gr.save(); T.caja(gr, L.x, L.y, L.w, L.h, 5); gr.clip();
  gr.fillStyle = "rgba(167,179,151,.55)";
  for (let i = 0; i <= 50; i++) gr.fillRect(L.x + i * P - 1, L.y, 1, L.h);
  for (let j = 0; j <= 44; j++) gr.fillRect(L.x, L.y + j * P - 1, L.w, 1);
  gr.fillStyle = T.lineal(gr, 0, L.y, 0, L.y + 16, [[0, "rgba(0,0,0,.35)"], [1, "rgba(0,0,0,0)"]]); gr.fillRect(L.x, L.y, L.w, 16);
  gr.fillStyle = T.lineal(gr, L.x, 0, L.x + 14, 0, [[0, "rgba(0,0,0,.28)"], [1, "rgba(0,0,0,0)"]]); gr.fillRect(L.x, L.y, 14, L.h);
  gr.restore();
  imagenes.rejilla = r;
  const v = T.lienzo(), gv = T.g(v);
  gv.save(); T.caja(gv, L.x, L.y, L.w, L.h, 5); gv.clip();
  gv.fillStyle = T.lineal(gv, L.x - 40, L.y, L.x + L.w * 0.8, L.y + L.h, [[0, "rgba(255,255,255,.26)"], [0.3, "rgba(255,255,255,.08)"], [0.31, "rgba(255,255,255,0)"], [0.7, "rgba(255,255,255,0)"], [0.72, "rgba(255,255,255,.07)"], [0.85, "rgba(255,255,255,0)"]]);
  gv.fillRect(L.x - 40, L.y, L.w + 80, L.h); gv.restore();
  imagenes.vidrio = v;
  const n = T.lienzo(), gn = T.g(n);
  T.disco(gn, C, C, 225); gn.fillStyle = T.radial(gn, C, 210, 250, [[0, "rgba(4,3,30,.50)"], [0.6, "rgba(4,3,30,.72)"], [1, "rgba(2,1,16,.92)"]]); gn.fill();
  imagenes.penumbra = RT_tercio(n);

  // ---------- escena ----------
  const DIA = T.luz.DIA, DESPIERTO = `${DIA} >= 0.5`, DORMIDO = `${DIA} < 0.5`;
  const POCA = "[BATTERY_PERCENT] <= 20", BIEN = "[BATTERY_PERCENT] > 20";
  const cond = {
    dormido: DORMIDO, enfermo: `${DESPIERTO} && ${POCA}`, hambre: `${DESPIERTO} && ${BIEN} && [STEP_PERCENT] < 30`,
    feliz: `${DESPIERTO} && ${BIEN} && [STEP_PERCENT] >= 60`, normal: `${DESPIERTO} && ${BIEN} && [STEP_PERCENT] >= 30 && [STEP_PERCENT] < 60`,
  };
  const PASO = T.anim.cuadro(2, 2);   // 0, 1, 0, 1… dos veces por segundo
  const en = (nombre, recurso, dx, dy, cuenta, w, h) => { const [x, y] = dot(dx, dy); return T.xml.imagen(nombre, recurso, { x, y, w: w * P, h: h * P, alpha: 0, extra: T.xml.transform("alpha", RT_si(cuenta)) }); };
  const partes = [T.xml.imagen("fondo", "fondo")];
  // clima
  const MALO = T.clima.es(T.clima.NUBLADO, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA);
  const BUENO = "(" + [0, 1, 8].map((k) => `[WEATHER.CONDITION] == ${k}`).join(" || ") + ")";
  for (const k of [0, 1]) {
    partes.push(en(`sol${k}`, `sol${k}`, 3, 2, `${BUENO} && ${DESPIERTO} && ${T.anim.cuadro(2, 1)} == ${k}`, 11, 10));
    partes.push(en(`lluvia${k}`, `lluvia${k}`, 3, 2, `${T.clima.es(T.clima.LLUVIA)} && ${PASO} == ${k}`, 11, 10));
    partes.push(en(`nieve${k}`, `nieve${k}`, 3, 2, `${T.clima.es(T.clima.NIEVE)} && ${T.anim.cuadro(2, 1)} == ${k}`, 11, 10));
    partes.push(en(`rayo${k}`, `rayo${k}`, 3, 2, `${T.clima.es(T.clima.TORMENTA)} && ${PASO} == ${k}`, 11, 10));
  }
  partes.push(en("luna", "luna", 3, 2, `${BUENO} && ${DORMIDO}`, 11, 10));
  partes.push(en("nube", "nube", 3, 2, T.clima.es(T.clima.NUBLADO, T.clima.NIEBLA), 11, 10));
  // corazones: la batería en cuartos; el último titila cuando queda poca
  [5, 30, 55, 80].forEach((umbral, k) => partes.push(en(`corazon${k}`, "corazon", corX(k), 3, k === 0 ? `[BATTERY_PERCENT] > 20 || ${PASO} == 0` : `[BATTERY_PERCENT] >= ${umbral}`, 7, 6)));
  // el bicho: camina de lado a lado y salta, siempre de a un punto entero
  const cuadrosBicho = [];
  for (const nombre of Object.keys(estados)) for (const k of [0, 1])
    cuadrosBicho.push(en(`${nombre}${k}`, `${nombre}${k}`, 15, 14, `${cond[nombre]} && ${nombre === "dormido" ? T.anim.cuadro(2, 0.5) : PASO} == ${k}`, 20, 18));
  const quieto = `(${DORMIDO} || ${POCA})`;
  partes.push(T.xml.grupo("bicho", cuadrosBicho, { extra:
    T.xml.transform("x", `${quieto} ? 0 : round(${T.anim.onda(10)} * 3) * ${2 * P}`) +
    T.xml.transform("y", `${quieto} ? 0 : (${PASO}) * -${P}`) }));
  // avisos al costado
  for (const k of [0, 1]) partes.push(en(`zeta${k}`, `zeta${k}`, 38, 12, `${DORMIDO} && ${T.anim.cuadro(2, 1)} == ${k}`, 8, 8));
  partes.push(en("cubiertos", "cubiertos", 3, 19, `${cond.hambre} && ${T.anim.cuadro(2, 1)} == 0`, 9, 9));
  partes.push(en("pila", "pila", 38, 21, `${cond.enfermo} && ${T.anim.cuadro(2, 1)} == 0`, 10, 6));
  // la hora, en la misma matriz (cada letra ocupa 8 × 8 puntos)
  const [hx, hy] = dot(5, 35);
  const hora = (nombre, x, w, contenido, extra = "") => T.xml.texto(nombre, x, hy, w, 28, contenido, { fuente: "puntos", tam: 32, color: TINTA, alinear: "START", extra });
  partes.push(hora("hora", hx, 64, T.xml.plantilla("%02d", ["[HOUR_0_23]"])));
  partes.push(hora("dos_puntos", hx + 64, 32, ":", T.xml.transform("alpha", "[SECOND] % 2 == 0 ? 255 : 60")));
  partes.push(hora("minutos", hx + 96, 64, T.xml.plantilla("%02d", ["[MINUTE]"])));
  partes.push(T.xml.imagen("rejilla", "rejilla"));
  // de noche la pantalla y la pieza quedan a media luz
  partes.push(T.xml.imagen("penumbra", "penumbra", { alpha: 0, extra: T.xml.transform("alpha", T.luz.noche(215)) }));
  partes.push(T.xml.imagen("vidrio", "vidrio", { extra: T.xml.gyro(0.5, 0.3) }));

  const ambiente = [
    `<PartDraw name="marco_amb" x="${L.x - 8}" y="${L.y + 28}" width="${L.w + 16}" height="${L.h - 28}"><RoundRectangle x="1" y="1" width="${L.w + 14}" height="${L.h - 30}" cornerRadiusX="10" cornerRadiusY="10"><Stroke color="#4E5A40" thickness="2"/></RoundRectangle></PartDraw>`,
    T.xml.imagen("bicho_amb", "dormido0", { x: C - 40, y: L.y + 40, w: 80, h: 72, alpha: 150 }),
    T.xml.texto("hora_amb", C - 80, hy - 8, 160, 28, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "puntos", tam: 32, color: "#A7B397", alinear: "START" }),
  ];
  return {
    ficha: { nombre: "Mascota", descripcion: "Una mascota virtual de los 90: el bicho de píxeles camina y salta en su pantalla, festeja cuando sumás pasos, pide comida si faltan, se enferma con poca batería y duerme de noche. Los corazones son la batería y el ícono de arriba, el clima de verdad.", estilo: "Animada", acento: "#8F6BFF" },
    tipo: "DIGITAL", comentario: "Mascota virtual: cuadros de píxeles que se prenden según pasos, batería, hora y clima; la hora es texto vivo (Press Start 2P, licencia OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { puntos: { archivo: "pressstart.ttf", texto: "0123456789:" } },
  };
});
