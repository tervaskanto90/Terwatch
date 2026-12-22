// Invasión: maquinita de los 70. Tres filas de bichos de píxeles bajan marcando el paso; cada tanto de pasos que
// caminás elimina uno. Las vidas son la batería. Dibujos propios, tubo con líneas de barrido y vidrio curvo.
T.cara("invasion", () => {
  const imagenes = {}, X = T.xml, P = 3;
  // dibuja un mapa de bits; # = prendido
  const bits = (filas, color, p = P, brillo = true) => { const w = filas[0].length, h = filas.length, b = 4, c = T.lienzo(w * p + b * 2, h * p + b * 2), g = T.g(c); const pinta = () => filas.forEach((f, y) => [...f].forEach((ch, x) => { if (ch !== ".") g.fillRect(b + x * p, b + y * p, p, p); })); g.fillStyle = color; if (brillo) { g.shadowColor = color; g.shadowBlur = 5; } pinta(); g.shadowBlur = 0; pinta(); return c; };
  const BICHOS = { // cada uno, dos cuadros
    medusa: [["...####...", ".########.", "##########", "##.####.##", "##########", "..##..##..", ".##.##.##.", "##......##"], ["...####...", ".########.", "##########", "##.####.##", "##########", "...#..#...", "..#.##.#..", ".#.#..#.#."]],
    cornudo: [["#...##...#", ".#.####.#.", ".########.", "###.##.###", "##########", "#.######.#", "#.#....#.#", "...#..#..."], ["....##....", "#..####..#", "#.######.#", "###.##.###", "##########", "..######..", "..#....#..", ".#......#."]],
    gordito: [["....##....", "...####...", ".########.", "##..##..##", "##########", ".##.##.##.", ".#......#.", "..#....#.."], ["....##....", "...####...", ".########.", "##..##..##", "##########", ".##.##.##.", "#..#..#..#", ".#......#."]],
  };
  const COL = { medusa: "#ff4fd8", cornudo: "#39e6ff", gordito: "#7dff5a" };
  for (const [n, cs] of Object.entries(BICHOS)) cs.forEach((f, i) => { imagenes[n + i] = bits(f, COL[n]); });
  imagenes.nave = bits(["......#......", ".....###.....", ".....###.....", ".###########.", "#############", "#############", "#############"], "#ffe14a");
  imagenes.vida = bits(["...#...", "..###..", "#######", "#######"], "#ffe14a", 2);
  imagenes.plato = bits([".....######.....", "...##########...", "..############..", ".##.##.##.##.##.", "################", "..###..##..###..", "...#........#..."], "#ff5648", 2.5);
  const mu = ["..########..", ".##########.", "############", "############", "############", "####....####", "###......###"];
  imagenes.muro = bits(mu, "#7dff5a"); imagenes.tiro = bits(["#", "#", "#", "#"], "#ffffff"); imagenes.rayo = bits([".#.", "#..", ".#.", "..#", ".#."], "#ff9a4a", 2.5);
  imagenes.bum = bits(["#..#..#..#", ".#..##..#.", "..#....#..", "##......##", "..#....#..", ".#..##..#.", "#..#..#..#"], "#ffffff");

  const f = T.lienzo(), g = T.g(f), az = T.azar(5);
  g.fillStyle = T.radial(g, 225, 215, 240, [[0, "#12102e"], [0.6, "#080818"], [1, "#000004"]]); g.fillRect(0, 0, 450, 450);
  for (let i = 0; i < 110; i++) { g.fillStyle = ["#ffffff", "#8fb4ff", "#ffb3e6"][i % 3]; g.globalAlpha = 0.2 + az() * 0.6; const s = az() < 0.8 ? 1.5 : 2.5; g.fillRect(az() * 450, az() * 450, s, s); } g.globalAlpha = 1;
  // planeta de píxeles abajo
  for (let y = 0; y < 20; y++) for (let x = -56; x < 56; x++) { const px = 225 + x * 4, py = 374 + y * 4, d = Math.hypot(px - 225, py - 720); if (d < 344) { const n = Math.sin(x * 0.31 + y * 0.5) + Math.sin(x * 0.13 - y * 0.9) + az() * 0.7; g.fillStyle = d > 338 ? "#7ef0c0" : n > 0.7 ? "#2f9e6a" : n > -0.5 ? "#1f5f9e" : "#174a86"; g.fillRect(px, py, 4, 4); } }
  g.fillStyle = "rgba(4,6,18,.82)"; g.fillRect(173, 394, 104, 40); g.fillStyle = "#7ef0c0"; g.fillRect(173, 392, 104, 2);
  imagenes.fondo = f;
  // vidrio del tubo: líneas de barrido y viñeta
  const v = T.lienzo(), gv = T.g(v); for (let y = 0; y < 450; y += 3) { gv.fillStyle = "rgba(0,0,0,.24)"; gv.fillRect(0, y, 450, 1); } gv.fillStyle = T.radial(gv, 225, 225, 225, [[0, "rgba(0,0,0,0)"], [0.78, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.75)"]]); gv.fillRect(0, 0, 450, 450);
  gv.save(); gv.beginPath(); gv.ellipse(170, 78, 130, 44, -0.45, 0, 7); gv.clip(); gv.fillStyle = T.lineal(gv, 100, 30, 200, 130, [[0, "rgba(255,255,255,.1)"], [1, "rgba(255,255,255,0)"]]); gv.fillRect(0, 0, 450, 450); gv.restore();
  imagenes.tubo = v;
  const a = T.lienzo(), ga = T.g(a); ga.globalAlpha = 0.75; [["medusa", 128], ["cornudo", 208], ["gordito", 288]].forEach(([n, x]) => ga.drawImage(imagenes[n + "0"], x, 250)); ga.drawImage(imagenes.nave, 201, 342); imagenes.amb = a;

  // ---------- la partida ----------
  const COLS = 7, tipos = ["medusa", "cornudo", "gordito"], bw = 38, bh = 32, partes = [];
  // La formación camina a los saltos: 8 pasos para un lado, 8 para el otro, uno por segundo.
  const s16 = "floor([SECOND_MILLISECOND] * 2) % 20", andar = `(${s16} < 10 ? ${s16} : 19 - ${s16}) * 5 - 22`;
  const VENCIDOS = `floor(clamp([STEP_PERCENT], 0, 99) * ${COLS * 3} / 100)`; // cuántos ya cayeron
  const tropa = []; let n = 0;
  const orden = []; for (let q = 0; q < 3; q++) for (let k = 0; k < COLS; k++) orden.push([2 - q, (k * 3 + q * 2) % COLS]);
  orden.forEach(([fila, col]) => { const i = n++, x = 84 + col * 41, y = 214 + fila * 35, vivo = `${VENCIDOS} <= ${i}`;
    for (const c of [0, 1]) tropa.push(X.imagen(`b${i}_${c}`, tipos[fila] + c, { x, y, w: bw, h: bh, alpha: c ? 0 : 255, extra: X.transform("alpha", `(${vivo}) && floor([SECOND_MILLISECOND] * 2) % 2 == ${c} ? 255 : 0`) })); });
  // nave: va y viene; el tiro sale desde donde estaba al disparar (cada 3 s, la nave se mueve cada 12)
  const nx = (t) => `sin((floor(${t} / 3) * 3) / 12 * 6.283185) * 88`;
  const xNave = `202 + ${T.anim.onda(12)} * 88`, SEG = "[SECOND_MILLISECOND]";
  partes.push(X.imagen("fondo", "fondo"),
    X.imagen("plato", "plato", { x: 470, y: 176, w: 48, h: 26, extra: X.transform("x", `470 - (${T.anim.ciclo(15)}) * 1100`) }),
    X.grupo("tropa", tropa, { extra: X.transform("x", andar) }),
    ...[92, 207, 322].map((x, i) => X.imagen("muro" + i, "muro", { x, y: 322, w: 44, h: 29 })),
    X.imagen("tiro", "tiro", { x: 220, y: 350, w: 11, h: 20, extra: X.transform("x", `219 + ${nx(SEG)}`) + X.transform("y", `356 - (${T.anim.ciclo(3)}) * 300`) + X.transform("alpha", `(${T.anim.ciclo(3)}) < 0.13 ? 255 : 0`) }),
    X.imagen("rayo", "rayo", { x: 150, y: 300, w: 15.5 | 0, h: 20, extra: X.transform("x", `130 + (floor(${SEG} / 4) * 7 % 5) * 45`) + X.transform("y", `305 + (${T.anim.ciclo(4)}) * 230`) + X.transform("alpha", `(${T.anim.ciclo(4)}) < 0.3 ? 255 : 0`) }),
    X.imagen("nave", "nave", { x: 202, y: 360, w: 47, h: 29, extra: X.transform("x", xNave) }));
  const letras = (nom, x, y, w, h, cont, tam, color) => X.texto(nom, x, y, w, h, cont, { fuente: "letra", tam, color });
  const halo = (nom, x, y, w, h, tam, color, brillo) => X.texto(nom, x, y, w, h, `<OutGlow color="${brillo}" radius="9">${X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"])}</OutGlow>`, { fuente: "letra", tam, color });
  partes.push(
    letras("puntos_t", 125, 36, 200, 16, "PASOS", 11, "#FF4FD8"), letras("puntos", 125, 54, 200, 20, X.plantilla("%05d", ["[STEP_COUNT]"]), 16, "#FFFFFF"),
    halo("hora", 45, 84, 360, 80, 58, "#FFFFFF", "#CC39E6FF"),
    ...[0, 1, 2].map((i) => X.imagen("vida" + i, "vida", { x: 187 + i * 27, y: 400, w: 22, h: 16, extra: X.transform("alpha", `[BATTERY_PERCENT] > ${[5, 33, 66][i]} ? 255 : 45`) })),
    letras("bat", 175, 419, 100, 14, X.plantilla("%d%%", ["[BATTERY_PERCENT]"]), 10, "#FFE14A"),
    X.imagen("tubo", "tubo"));
  return {
    ficha: { nombre: "Invasión", descripcion: "Una maquinita de los 70 en la muñeca: tres filas de bichos de píxeles marchan de lado a lado y tu nave les dispara. Cada tanda de pasos elimina uno; si llegás a tu meta, casi no queda ninguno. Las vidas son la batería.", estilo: "Animada", acento: "#39E6FF" },
    tipo: "DIGITAL", comentario: "Bichos en dos cuadros; los pasos los van eliminando y la batería son las vidas.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), letras("hora_amb", 45, 130, 360, 80, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), 58, "#9FD8E2")]),
    fuentes: { letra: { archivo: "pressstart.ttf", texto: "0123456789:%PASO" } },
  };
});
