// Ciudad: la hora escrita con ventanas prendidas. Cuatro torres, una por cifra; el resto de la ciudad vive alrededor:
// cielo de la hora, luces que se prenden al anochecer, autos por la avenida, lluvia y relámpagos.
T.cara("ciudad", () => {
  const imagenes = {}, X = T.xml, az = T.azar(41);
  const cielo = (p) => { const c = T.lienzo(8, 200), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 200, p); g.fillRect(0, 0, 8, 200); return c; };
  imagenes.dia = cielo([[0, "#3b82b8"], [0.55, "#9cc9df"], [1, "#e9eee2"]]); imagenes.ocaso = cielo([[0, "#251a4d"], [0.3, "#6b2f73"], [0.55, "#d14e6d"], [0.75, "#ff9a5c"], [1, "#ffdc96"]]);
  const no = T.lienzo(450, 400), gn = T.g(no); gn.fillStyle = T.lineal(gn, 0, 0, 0, 400, [[0, "#04071a"], [0.55, "#141b48"], [0.85, "#3c2a68"], [1, "#6b3a6e"]]); gn.fillRect(0, 0, 450, 400); CL_P.estrellas(gn, 0, 0, 450, 170, 130, 6); imagenes.noche = no;
  imagenes.sol = CL_P.sol(110); imagenes.luna = CL_P.luna(100);
  imagenes.nubes = CL_P.cintaNubes(450, 110, [[70, 55, 20, { semilla: 4, alfa: 0.85 }], [260, 80, 15, { semilla: 6, alfa: 0.8 }], [390, 45, 22, { semilla: 9, alfa: 0.85 }]]);
  // ---------- edificios del fondo ----------
  const FONDO = [], VENT = [T.lienzo(), T.lienzo(), T.lienzo(), T.lienzo()];
  const fo = T.lienzo(), gf = T.g(fo);
  for (const [plano, claro, oscuro, ymin, ymax, w0] of [[0, "#8fa3bd", "#a9b6c6", 118, 200, 20], [1, "#5d718f", "#74859c", 150, 238, 26]]) {
    for (let x = -10; x < 455;) { const w = w0 + az() * 22, centro = Math.abs(x + w / 2 - 225) / 225, y = ymin + az() * (ymax - ymin) * 0.8 + centro * centro * 50; gf.fillStyle = T.lineal(gf, x, 0, x + w, 0, [[0, claro], [0.7, oscuro], [1, claro]]); gf.fillRect(x, y, w, 420 - y);
      const t = az(); if (t < 0.25) { T.poligono(gf, [[x, y], [x + w / 2, y - 14], [x + w, y]]); gf.fill(); } else if (t < 0.5) { gf.fillRect(x + w * 0.3, y - 8, w * 0.4, 9); gf.fillRect(x + w / 2 - 0.8, y - 26, 1.6, 20); } else if (t < 0.65) { gf.fillRect(x + w * 0.15, y - 6, w * 0.7, 7); }
      for (let yy = y + 6; yy < 380; yy += plano ? 8 : 6.5) for (let xx = x + 3; xx < x + w - 4; xx += plano ? 6.5 : 5.5) { const ww = plano ? 3.4 : 2.6, hh = plano ? 4.4 : 3.4; gf.fillStyle = "rgba(20,35,65,.28)"; gf.fillRect(xx, yy, ww, hh); const q = az(); if (q < 0.5) { const k = T.g(VENT[Math.floor(q * 8)]); k.fillStyle = ["#ffd98a", "#ffe9b8", "#ffc46b", "#bfe4ff"][Math.floor(az() * 4)]; k.globalAlpha = plano ? 0.95 : 0.65; k.fillRect(xx, yy, ww, hh); } }
      FONDO.push(x); x += w + (az() < 0.3 ? 3 : -1); }
  }
  // ---------- cuatro torres ----------
  const PW = 13.2, PH = 17.4, VW = 9.6, VH = 12.4, TW = 5 * PW + 13, TORRES = [[46, 150], [136, 132], [234, 124], [324, 146]]; // [x, y de la primera fila de ventanas]
  const to = T.lienzo(), g = T.g(to), CUERPO = [["#33465f", "#1a2638"], ["#4a3a4c", "#251b2b"], ["#2c4a52", "#152930"], ["#4b4236", "#26201a"]];
  TORRES.forEach(([x, y], i) => {
    const y0 = y - 20, [a, b] = CUERPO[i];
    T.conSombra(g, () => { g.fillStyle = "#000"; g.fillRect(x, y0, TW, 300); }, { blur: 14, dx: 6, dy: 0, color: "rgba(5,8,25,.6)" });
    g.fillStyle = T.lineal(g, x, 0, x + TW, 0, [[0, a], [0.75, b], [1, "#0c121c"]]); g.fillRect(x, y0, TW, 320); g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(x, y0, 1.6, 320); g.fillRect(x, y0, TW, 1.6);
    // remates distintos
    g.fillStyle = a;
    if (i === 0) { g.fillRect(x + 12, y0 - 12, TW - 24, 13); g.fillStyle = "#6b4a34"; g.fillRect(x + 26, y0 - 32, 26, 16); T.poligono(g, [[x + 23, y0 - 32], [x + 39, y0 - 43], [x + 55, y0 - 32]]); g.fillStyle = "#8a5f42"; g.fill(); g.strokeStyle = "#2c1d14"; g.lineWidth = 1.6; for (const q of [28, 39, 50]) { g.beginPath(); g.moveTo(x + q, y0 - 17); g.lineTo(x + q, y0 - 11); g.stroke(); } }
    if (i === 1) { for (const [m, h] of [[8, 9], [18, 18], [28, 27]]) g.fillRect(x + m, y0 - h, TW - 2 * m, h + 1); g.fillRect(x + TW / 2 - 1.4, y0 - 62, 2.8, 38); }
    if (i === 2) { T.poligono(g, [[x, y0], [x + TW, y0 - 30], [x + TW, y0 + 1]]); g.fillStyle = T.lineal(g, x, y0, x + TW, y0, [[0, a], [1, "#0c1a20"]]); g.fill(); g.strokeStyle = "rgba(180,230,240,.55)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + TW, y0 - 30); g.stroke(); }
    if (i === 3) { g.beginPath(); g.arc(x + TW / 2, y0 + 1, 26, Math.PI, 0); g.fill(); g.fillRect(x + TW / 2 - 1.2, y0 - 46, 2.4, 22); g.strokeStyle = "rgba(255,225,180,.3)"; g.lineWidth = 1; for (const q of [-13, 0, 13]) { g.beginPath(); g.ellipse(x + TW / 2, y0 + 1, Math.abs(q) + 0.1, 26, 0, Math.PI, 0); g.stroke(); } }
    // ventanas apagadas: hasta la calle
    for (let f = 0; f < 15; f++) for (let c = 0; c < 5; c++) { const vx = x + 8.4 + c * PW, vy = y + f * PH; g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(vx - 0.8, vy - 0.8, VW + 1.6, VH + 1.6); g.fillStyle = T.lineal(g, vx, vy, vx + VW, vy + VH, [[0, "#3a5068"], [0.5, "#1c2a3c"], [1, "#101824"]]); g.fillRect(vx, vy, VW, VH); }
  });
  imagenes.torres = to;
  // cifras de 5 × 7 ventanas
  const D = ["01110100011000110001100011000101110", "00100011000010000100001000010001110", "01110100010000100110010001000011111", "01110100010000100110000011000101110", "00010001100101010010111110001000010", "11111100001111000001000011000101110", "00110010001000011110100011000101110", "11111000010001000100010000100001000", "01110100011000101110100011000101110", "01110100011000101111000010001001100"];
  const M = 12; // aire para el resplandor
  D.forEach((s, n) => { for (const amb of [0, 1]) { const c = T.lienzo(Math.round(5 * PW + 2 * M), Math.round(7 * PH + 2 * M)), k = T.g(c), r = T.azar(n * 7 + 3);
    [...s].forEach((b, i) => { if (b === "0") return; const x = M + (i % 5) * PW, y = M + Math.floor(i / 5) * PH; if (amb) { k.fillStyle = "#d9b468"; k.fillRect(x + 0.8, y + 0.8, VW - 1.6, VH - 1.6); return; }
      k.shadowColor = "rgba(255,190,80,.85)"; k.shadowBlur = 9; k.fillStyle = "#ffcf6e"; k.fillRect(x, y, VW, VH); k.shadowBlur = 0; k.fillStyle = T.lineal(k, x, y, x, y + VH, [[0, "#fff8dc"], [0.5, "#ffe08c"], [1, "#ffb648"]]); k.fillRect(x, y, VW, VH);
      const q = r(); k.fillStyle = "rgba(120,60,10,.42)"; if (q < 0.18) { T.disco(k, x + 4.8, y + 6.4, 1.6); k.fill(); k.fillRect(x + 2.9, y + 8, 3.8, 4.4); } else if (q < 0.36) k.fillRect(x, y, VW * 0.3, VH); else if (q < 0.5) { k.fillRect(x + 2, y + 8.4, 2.4, 4); k.fillStyle = "rgba(60,110,50,.6)"; T.disco(k, x + 3.2, y + 7.4, 2); k.fill(); } });
    imagenes[(amb ? "a" : "n") + n] = c; } });
  VENT.forEach((v, i) => { const c = T.lienzo(), k = T.g(c); k.drawImage(v, 0, 0); k.globalCompositeOperation = "destination-out"; k.fillStyle = "#000"; for (const [x, y] of TORRES) k.fillRect(x, y - 20, TW, 330); imagenes["luces" + i] = c; });
  imagenes.fondo = fo; imagenes.fondo_noche = CL_P.mitad(CL_P.silueta(fo, "#0a0e2c", 0.76)); imagenes.fondo_ocaso = CL_P.mitad(CL_P.silueta(fo, "#7a2f5e", 0.4)); imagenes.torres_noche = CL_P.mitad(CL_P.silueta(to, "#05081c", 0.45));
  // ---------- avenida ----------
  const av = T.lienzo(450, 110), ga = T.g(av); // y = 340
  for (let i = 0; i < 34; i++) { const x = i * 13.6 + az() * 6; ga.fillStyle = "#3a2c22"; ga.fillRect(x - 1, 10, 2, 16); for (let j = 0; j < 9; j++) { ga.fillStyle = ["#3f7a42", "#2d5d36", "#5d9a50"][j % 3]; T.disco(ga, x + (az() - 0.5) * 13, 8 + (az() - 0.5) * 11, 3.4 + az() * 2.4); ga.fill(); } }
  ga.fillStyle = "#8d8f98"; ga.fillRect(0, 22, 450, 7); ga.fillStyle = T.lineal(ga, 0, 28, 0, 110, [[0, "#3b3e4a"], [1, "#16181f"]]); ga.fillRect(0, 28, 450, 82); ga.fillStyle = "#e8c65a"; ga.fillRect(0, 56.5, 450, 1.4); ga.fillRect(0, 59.5, 450, 1.4); ga.fillStyle = "rgba(255,255,255,.6)"; for (let x = 4; x < 450; x += 26) { ga.fillRect(x, 42, 13, 1.6); ga.fillRect(x, 78, 15, 2); }
  imagenes.avenida = av;
  // autos: vista de costado, uno con faro a la derecha y otro a la izquierda; con luces de noche
  const auto = (col, dir, tipo) => { const c = T.lienzo(64, 28), k = T.g(c); if (dir < 0) { k.translate(64, 0); k.scale(-1, 1); } k.fillStyle = "rgba(0,0,0,.45)"; k.beginPath(); k.ellipse(32, 24.5, 26, 3, 0, 0, 7); k.fill();
    if (tipo) { T.caja(k, 5, 2, 54, 20, 4); k.fillStyle = T.lineal(k, 0, 2, 0, 22, [[0, col], [0.5, col], [1, "#1a1410"]]); k.fill(); k.fillStyle = "#cfe8f2"; for (let i = 0; i < 6; i++) k.fillRect(9 + i * 8, 5, 6, 6); k.fillStyle = "#f3ead0"; k.fillRect(5, 13, 54, 2); }
    else { k.fillStyle = col; k.beginPath(); k.moveTo(6, 20); k.quadraticCurveTo(5, 13, 13, 12); k.quadraticCurveTo(20, 4, 30, 4); k.quadraticCurveTo(42, 4, 46, 12); k.quadraticCurveTo(58, 13, 58, 20); k.closePath(); k.fill(); k.fillStyle = "rgba(255,255,255,.3)"; k.fillRect(13, 12, 40, 1.4); k.fillStyle = "#bfe0ee"; T.poligono(k, [[18, 11.5], [23, 6.4], [30, 6.4], [30, 11.5]]); k.fill(); T.poligono(k, [[32, 11.5], [32, 6.4], [38, 6.6], [43, 11.5]]); k.fill(); }
    for (const x of [17, 47]) { T.disco(k, x, 21, 4.6); k.fillStyle = "#15161a"; k.fill(); T.disco(k, x, 21, 2); k.fillStyle = "#b9bec6"; k.fill(); } k.fillStyle = "#fff3c0"; k.fillRect(56, 14.5, 3, 3.4); k.fillStyle = "#e8302a"; k.fillRect(5, 14.5, 2.6, 3.4); return c; };
  const AUTOS = [["#d8402f", 1, 0], ["#e8b32c", 1, 1], ["#e9edf0", -1, 0], ["#2f7fc0", -1, 0]]; AUTOS.forEach(([c, d, t], i) => (imagenes["auto" + i] = auto(c, d, t)));
  const fr = T.lienzo(90, 30), kf = T.g(fr); kf.fillStyle = T.lineal(kf, 0, 0, 90, 0, [[0, "rgba(255,240,180,.8)"], [1, "rgba(255,240,180,0)"]]); T.poligono(kf, [[0, 12], [90, 2], [90, 30], [0, 18]]); kf.filter = "blur(2px)"; kf.fill(); imagenes.faro_d = fr; const fi = T.lienzo(90, 30), kg = T.g(fi); kg.translate(90, 0); kg.scale(-1, 1); kg.drawImage(fr, 0, 0); imagenes.faro_i = fi;
  imagenes.avenida_noche = (() => { const c = T.lienzo(225, 55), k = T.g(c); k.scale(0.5, 0.5); k.drawImage(CL_P.silueta(av, "#04071a", 0.6), 0, 0); k.globalCompositeOperation = "source-atop"; for (const x of [45, 135, 225, 315, 405]) { k.fillStyle = T.radial(k, x, 40, 60, [[0, "rgba(255,190,100,.55)"], [1, "rgba(255,180,90,0)"]]); k.fillRect(x - 60, 0, 120, 110); } return c; })();
  imagenes.lluvia = CL_P.lluvia(450, 450, 200, { semilla: 6, largo: 24, incl: 5, alfa: 0.5 }); imagenes.nieve = CL_P.nieve(450, 450, 130, { semilla: 5, rmax: 2.5 });
  // ---------- ambiente: contorno de las torres ----------
  const a = T.lienzo(), kA = T.g(a); kA.strokeStyle = "#3d4a66"; kA.lineWidth = 1.3; TORRES.forEach(([x, y]) => { kA.beginPath(); kA.moveTo(x, 350); kA.lineTo(x, y - 20); kA.lineTo(x + TW, y - 20); kA.lineTo(x + TW, 350); kA.stroke(); }); kA.beginPath(); kA.moveTo(44, 350); kA.lineTo(406, 350); kA.stroke(); imagenes.amb = a;

  const mal = [2, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA], enC = { x: 0, y: 0, w: 450, h: 400 }, H = "[HOUR_0_23_MINUTE]";
  // las ventanas se prenden por tandas entre las 18:30 y las 21, y se apagan entre las 23 y las 2:30; una tanda queda
  const on = [18.5, 19.2, 19.9, 20.6], off = [30, 26.5, 25, 23.3], h2 = `(${H} + (${H} >= 12 ? 0 : 24))`;
  const luz = (i) => `clamp((${h2} - ${on[i]}) * 2, 0, 1) * clamp((${off[i]} - ${h2}) * 2, 0, 1) * 255`;
  const pasa = (n, y, p, f, dir, noche) => { const x = dir > 0 ? -90 : 470, e = X.transform("x", `${x} + (${T.anim.ciclo(p, f)}) * ${dir * 560}`); return X.grupo(n + "_g", [X.imagen(n, n, { x: 0, y: 0, w: 64, h: 28 }), X.imagen(n + "_f", dir > 0 ? "faro_d" : "faro_i", { x: dir > 0 ? 57 : -83, y: 3, w: 90, h: 30, alpha: 0, extra: X.transform("alpha", T.luz.noche()) })], { x, y, width: 64, height: 28, extra: e }); };
  const cifras = (p, nom) => [["floor([HOUR_0_23] / 10)", 2], ["[HOUR_0_23] % 10", 9], ["floor([MINUTE] / 10)", 5], ["[MINUTE] % 10", 9]].flatMap(([e, t], i) => X.cifra(nom + i, p, Math.round(TORRES[i][0] + 8.4 - M), Math.round(TORRES[i][1] - M), Math.round(5 * PW + 2 * M), Math.round(7 * PH + 2 * M), e, t));
  const baliza = (n, x, y, f) => `<PartDraw name="${n}" x="${x - 7}" y="${y - 7}" width="14" height="14"><Ellipse x="0" y="0" width="14" height="14"><Fill color="#55FF3B30"/></Ellipse><Ellipse x="4" y="4" width="6" height="6"><Fill color="#FFFF5A4A"/></Ellipse>${X.transform("alpha", `clamp(${T.anim.onda(2, f)} * 4, 0, 1) * 255`)}</PartDraw>`;
  const rect = (n, col) => `<PartDraw name="${n}" x="0" y="0" width="450" height="400"><Rectangle x="0" y="0" width="450" height="400"><Fill color="${col}"/></Rectangle></PartDraw>`;
  const nocheA = { alpha: 0, extra: X.transform("alpha", T.luz.noche()) };
  const partes = [
    X.imagen("dia", "dia", enC), X.imagen("ocaso", "ocaso", { ...enC, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }), X.imagen("noche", "noche", { ...enC, ...nocheA }),
    CL_P.astro("sol", "sol", 110, { x0: 40, x1: 410, base: 240, alto: 188, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }), CL_P.astro("luna", "luna", 100, { x0: 40, x1: 410, base: 240, alto: 188, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    X.grupo("nubes_g", [X.cinta("nubes", "nubes", { x: -450, y: 24, w: 900, h: 110, dx: 450, ciclo: T.anim.cicloLento(3) })], { extra: X.transform("alpha", `220 - (1 - ${T.luz.DIA}) * 180`) }),
    T.clima.capa("gris", mal, [rect("gris_r", "#B86A7686")]), X.grupo("gn", [T.clima.capa("gris_n", mal, [rect("gris_nr", "#A8080C1E")])], nocheA),
    `<PartDraw name="rayo" x="0" y="0" width="450" height="400" alpha="0"><Rectangle x="0" y="0" width="450" height="400"><Fill color="#EAF1FF"/></Rectangle>${X.transform("alpha", CL_P.relampago(200))}</PartDraw>`,
    X.imagen("fondo", "fondo"), X.imagen("fondo_ocaso", "fondo_ocaso", { alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }), X.imagen("fondo_noche", "fondo_noche", nocheA),
    ...[0, 1, 2, 3].map((i) => X.imagen("luces" + i, "luces" + i, { alpha: 0, extra: X.transform("alpha", luz(i)) })),
    X.imagen("torres", "torres"), X.imagen("torres_noche", "torres_noche", nocheA), ...cifras("n", "v"),
    baliza("b1", Math.round(136 + TW / 2), 50, 0), baliza("b2", Math.round(324 + TW / 2), 80, 0.5),
    X.imagen("avenida", "avenida", { x: 0, y: 340, w: 450, h: 110 }), X.imagen("avenida_noche", "avenida_noche", { x: 0, y: 340, w: 450, h: 110, ...nocheA }),
    pasa("auto2", 362, 10, 0.1, -1), pasa("auto3", 362, 10, 0.55, -1), pasa("auto0", 396, 6, 0.35, 1), pasa("auto1", 396, 12, 0.8, 1),
    T.clima.capa("lluvia_g", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]), T.clima.capa("nieve_g", [T.clima.NIEVE], [X.cinta("nieve", "nieve", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(10) })]),
  ];
  return {
    ficha: { nombre: "Ciudad", descripcion: "La hora escrita con ventanas prendidas en cuatro torres. Alrededor vive la ciudad: autos por la avenida, sol y luna, lluvia de verdad, y las luces que se prenden de a poco al anochecer y se apagan de madrugada.", estilo: "Animada", acento: "#FFC46B" },
    tipo: "DIGITAL", comentario: "Cifras de 5 × 7 ventanas (imagen por número); luces por tandas según la hora.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), ...cifras("a", "w")]),
  };
});
