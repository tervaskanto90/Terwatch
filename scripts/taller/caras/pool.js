// Pool: paño azul visto de arriba. Las cuatro bolas son la hora, cada número con su color de siempre, y la blanca
// corre pegada a la banda: da una vuelta por minuto.
T.cara("pool", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c), RB = 192;
  // ---------- paño ----------
  const im = g.createImageData(450, 450), n = T.B.ruido(3, [5, 2.4], [1, 0.9]), n2 = T.B.ruido(9, [170, 60], [1, 0.4]);
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) { const d = Math.hypot(x - 205, y - 195) / 240, t = 1.08 - d * d * 0.62 + (n(x, y) - 0.5) * 0.2 + (n2(x, y) - 0.5) * 0.12, k = (y * 450 + x) * 4; im.data[k] = 16 * t; im.data[k + 1] = 112 * t; im.data[k + 2] = 156 * t; im.data[k + 3] = 255; } g.putImageData(im, 0, 0);
  // punto de saque y tiza en el paño
  g.strokeStyle = "rgba(235,248,255,.2)"; g.lineWidth = 1.4; T.disco(g, C, C, 150); g.stroke(); g.fillStyle = "rgba(255,255,255,.55)"; T.disco(g, C, C, 3); g.fill();
  // ---------- banda de goma y madera ----------
  T.aro(g, C, C, RB, 226); g.fillStyle = "#0b5f84"; g.fill("evenodd");
  g.save(); T.disco(g, C, C, RB); g.clip(); g.shadowColor = "rgba(0,8,25,.95)"; g.shadowBlur = 16; g.shadowOffsetX = 5; g.shadowOffsetY = 8; g.strokeStyle = "#000"; g.lineWidth = 8; T.disco(g, C, C, RB + 4); g.stroke(); g.restore();
  T.aro(g, C, C, RB, 201); g.fillStyle = T.lineal(g, 70, 70, 380, 380, [[0, "#3fb0d8"], [0.5, "#177ba6"], [1, "#08384f"]]); g.fill("evenodd");
  CL_P.madera(g, () => T.aro(g, C, C, 200, 226), [0, 0, 450, 450], { claro: "#a35a2a", oscuro: "#5a2810", semilla: 5, vetas: 240 });
  // el recorte de madera usa la regla normal: se repone el paño de adentro con una copia
  g.save(); T.aro(g, C, C, 200, 226); g.clip("evenodd"); g.fillStyle = T.radial(g, C, C, 226, [[0.885, "rgba(0,0,0,.6)"], [0.91, "rgba(255,220,170,.3)"], [0.96, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.65)"]]); g.fillRect(0, 0, 450, 450); g.fillStyle = T.lineal(g, 60, 60, 390, 390, [[0, "rgba(255,230,190,.35)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.45)"]]); g.fillRect(0, 0, 450, 450); g.restore();
  for (let i = 0; i < 24; i++) if (i % 4 !== 2) { const [x, y] = T.pol(213, i * 15); T.girado(g, i * 15, () => { T.poligono(g, [[C, C - 218], [C + 3.4, C - 213], [C, C - 208], [C - 3.4, C - 213]]); g.fillStyle = T.lineal(g, C - 3, C - 217, C + 3, C - 209, [[0, "#ffffff"], [0.5, "#dfe9ee"], [1, "#9fb4c4"]]); g.fill(); }); }
  // seis troneras con aro de bronce
  for (let i = 0; i < 6; i++) { const [x, y] = T.pol(205, 30 + i * 60); T.conSombra(g, () => { T.disco(g, x, y, 21); g.fillStyle = "#3a2508"; g.fill(); }, { blur: 5, dx: 1, dy: 2 }); T.disco(g, x, y, 21); g.fillStyle = T.lineal(g, x - 16, y - 16, x + 16, y + 16, [[0, "#ffe9b0"], [0.45, "#b98a3a"], [1, "#54370d"]]); g.fill(); T.disco(g, x, y, 17); g.fillStyle = T.radial(g, x, y, 17, [[0, "#000"], [0.7, "#07090c"], [1, "#20262c"]], x + 3, y + 4); g.fill(); }
  imagenes.mesa = CL_P.redondo(c);
  // ---------- bolas: esfera con reflejo de lámpara; de la 9 en adelante, rayadas ----------
  const COL = { 1: "#f6c21c", 2: "#1f4fc4", 3: "#dc2a24", 4: "#5b2a94", 5: "#f27a1a", 6: "#0f7a44", 7: "#8c1c2c", 8: "#15161a", 9: "#f6c21c", 0: "#1f4fc4" };
  const S = 124, R = 57, bola = (num, R_ = R, S_ = S) => {
    const b = T.lienzo(S_, S_), k = T.g(b), m = S_ / 2, ray = num === 0 || num === 9, col = COL[num];
    k.save(); T.disco(k, m, m, R_); k.clip(); k.fillStyle = num === undefined ? "#fbf7ea" : ray ? "#fbf7ea" : col; k.fillRect(0, 0, S_, S_);
    if (ray) { k.fillStyle = col; k.beginPath(); k.moveTo(0, m - R_ * 0.5); k.quadraticCurveTo(m, m - R_ * 0.74, S_, m - R_ * 0.5); k.lineTo(S_, m + R_ * 0.5); k.quadraticCurveTo(m, m + R_ * 0.74, 0, m + R_ * 0.5); k.fill(); }
    if (num !== undefined) { T.disco(k, m, m, R_ * 0.64); k.fillStyle = "#fdfaf0"; k.fill(); T.texto(k, String(num), m, m + R_ * 0.055, { fuente: "fredoka600", tam: R_ * 1.12, color: "#111318" }); }
    k.fillStyle = T.radial(k, m, m, R_ * 1.7, [[0, "rgba(255,255,255,.2)"], [0.35, "rgba(255,255,255,0)"], [0.62, "rgba(0,0,15,.12)"], [0.85, "rgba(0,0,20,.62)"], [1, "rgba(0,0,20,.85)"]], m - R_ * 0.34, m - R_ * 0.4); k.fillRect(0, 0, S_, S_);
    // rebote azul del paño y reflejo de la lámpara
    k.strokeStyle = "rgba(90,205,255,.5)"; k.lineWidth = R_ * 0.07; k.filter = `blur(${R_ * 0.045}px)`; k.beginPath(); k.arc(m, m, R_ * 0.93, 0.35, 1.5); k.stroke(); k.filter = `blur(${R_ * 0.02}px)`; k.fillStyle = "rgba(255,255,255,.92)"; k.save(); k.translate(m - R_ * 0.42, m - R_ * 0.62); k.rotate(-0.55); T.caja(k, -R_ * 0.24, -R_ * 0.075, R_ * 0.48, R_ * 0.15, R_ * 0.07); k.fill(); k.restore(); k.restore();
    return b; };
  for (let i = 0; i < 10; i++) imagenes["b" + i] = bola(i);
  imagenes.blanca = bola(undefined, 15, 34);
  const som = T.lienzo(150, 150), ks = T.g(som); ks.filter = "blur(8px)"; ks.fillStyle = "rgba(0,10,30,.8)"; T.disco(ks, 75, 75, 52); ks.fill(); imagenes.sombra = som;
  // ---------- ambiente ----------
  const a = T.lienzo(), ka = T.g(a), POS = [[164, 161], [286, 161], [164, 285], [286, 285]]; ka.strokeStyle = "#1d6d92"; ka.lineWidth = 1.4; T.disco(ka, C, C, 200); ka.stroke(); for (let i = 0; i < 6; i++) { const [x, y] = T.pol(205, 30 + i * 60); T.disco(ka, x, y, 17); ka.fillStyle = "#000"; ka.fill(); ka.strokeStyle = "#8a6a30"; ka.stroke(); } imagenes.amb = a;
  for (let i = 0; i < 10; i++) { const b = T.lienzo(S, S), k = T.g(b), m = S / 2; const col = i === 8 ? "#9aa0a8" : i === 2 || i === 0 ? "#4f7bea" : i === 4 ? "#8f5ad0" : i === 6 ? "#28a062" : i === 7 ? "#c04a5a" : COL[i]; k.strokeStyle = col; k.lineWidth = 2; T.disco(k, m, m, R - 2); k.stroke(); if (i === 0 || i === 9) { k.lineWidth = 1.4; for (const s of [-1, 1]) { k.beginPath(); k.moveTo(m - R * 0.82, m + s * R * 0.52); k.quadraticCurveTo(m, m + s * R * 0.76, m + R * 0.82, m + s * R * 0.52); k.stroke(); } } T.texto(k, String(i), m, m + 3, { fuente: "fredoka600", tam: R * 1.12, color: "#dfe4e8" }); imagenes["a" + i] = b; }
  const EX = [["floor([HOUR_0_23] / 10)", 2], ["[HOUR_0_23] % 10", 9], ["floor([MINUTE] / 10)", 5], ["[MINUTE] % 10", 9]], cif = (p, nn) => EX.flatMap(([e, t], i) => X.cifra(nn + i, p, POS[i][0] - S / 2, POS[i][1] - S / 2, S, S, e, t));
  const an = "[SECOND_MILLISECOND] * 0.10471976", RR = 171, orb = (dx, dy, w) => X.transform("x", `${C - w / 2 + dx} + sin(${an}) * ${RR}`) + X.transform("y", `${C - w / 2 + dy} - cos(${an}) * ${RR}`);
  const partes = [X.imagen("mesa", "mesa"), X.imagen("bs", "sombra", { x: C - 21, y: 40, w: 42, h: 42, extra: orb(5, 7, 42) }), ...POS.map(([x, y], i) => X.imagen("s" + i, "sombra", { x: x - 66, y: y - 61, w: 150, h: 150 })), ...cif("b", "v"), X.imagen("blanca", "blanca", { x: C - 17, y: 37, w: 34, h: 34, extra: orb(0, 0, 34) })];
  return {
    ficha: { nombre: "Pool", descripcion: "La hora en cuatro bolas sobre el paño azul, cada número con su color de siempre. La bola blanca corre pegada a la banda y da una vuelta por minuto.", estilo: "Digital", acento: "#1F8FBF" },
    tipo: "DIGITAL", comentario: "Una imagen por bola; la blanca marca los segundos.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), ...cif("a", "w")]),
  };
});
