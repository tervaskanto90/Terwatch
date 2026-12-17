// Truco: la mesa de un bar vista desde arriba. En la pizarra del tanteador, la hora ("NOS") y los minutos ("ELLOS").
// La carta boca arriba es la de la hora (del 1 al 12) y cambia de palo según el momento: oros a la mañana, copas a
// la tarde, espadas a la noche y bastos de madrugada. Los fósforos cuentan los pasos de a cinco, como los porotos.
// El mate humea, la lámpara colgante se mece y titila, y la servilleta canta distinto según la hora.
T.cara("truco", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const az = T.azar(40);
  const CW = 84, CH = 130;                       // la carta
  const TINTA = "#1d1a16";

  // ---------- cartas ----------
  const naipe = (g, dibujar) => {                // carta lisa con su sombra, en (0,0)
    T.conSombra(g, () => { T.caja(g, 0, 0, CW, CH, 7); g.fillStyle = "#000"; g.fill(); }, { blur: 6, dx: 2, dy: 4, color: "rgba(0,0,0,.55)" });
    T.caja(g, 0, 0, CW, CH, 7); g.fillStyle = T.lineal(g, 0, 0, CW, CH, [[0, "#fbf6e6"], [1, "#e9dfc4"]]); g.fill();
    g.strokeStyle = "rgba(90,70,40,.5)"; g.lineWidth = 0.8; g.stroke();
    if (dibujar) dibujar();
  };
  const dorso = (g) => naipe(g, () => {
    g.save(); T.caja(g, 5, 5, CW - 10, CH - 10, 4); g.fillStyle = "#1f4f9c"; g.fill(); g.clip();
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1;
    for (let k = -CH; k < CW + CH; k += 9) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + CH, CH); g.stroke(); g.beginPath(); g.moveTo(k, CH); g.lineTo(k + CH, 0); g.stroke(); }
    g.fillStyle = T.lineal(g, 0, 0, CW, CH, [[0, "rgba(255,255,255,.18)"], [1, "rgba(0,0,30,.25)"]]); g.fillRect(0, 0, CW, CH);
    g.restore();
    T.caja(g, 9, 9, CW - 18, CH - 18, 3); g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 1.2; g.stroke();
  });
  const puesta = (g, x, y, giro, dibujar) => { g.save(); g.translate(x, y); g.rotate(T.rad(giro)); g.translate(-CW / 2, -CH / 2); dibujar(g); g.restore(); };
  // palos: dibujos propios, de trazo simple, centrados en (42, 64)
  const filo = (g) => { g.strokeStyle = "#3a2408"; g.lineWidth = 1.1; g.lineJoin = "round"; g.stroke(); };
  const oroP = T.ORO;
  const palos = {
    oros: (g) => {
      T.disco(g, 42, 64, 25); g.fillStyle = T.radial(g, 42, 64, 26, [[0, "#fff1b0"], [0.6, "#e7b93a"], [1, "#a8780f"]], 34, 54); g.fill(); filo(g);
      T.disco(g, 42, 64, 19.5); g.strokeStyle = "#8a5d08"; g.lineWidth = 1; g.stroke();
      for (let a = 0; a < 360; a += 45) T.girado(g, a, () => { g.beginPath(); g.ellipse(42, 53, 3.6, 8.5, 0, 0, 6.3); g.fillStyle = a % 90 ? "#c9861a" : "#f7dc7a"; g.fill(); g.strokeStyle = "#8a5d08"; g.lineWidth = 0.7; g.stroke(); }, 42, 64);
      T.disco(g, 42, 64, 5.5); g.fillStyle = "#c8281e"; g.fill(); filo(g);
      for (let a = 0; a < 360; a += 15) { const [x, y] = T.pol(22.4, a, 42, 64); T.disco(g, x, y, 0.9); g.fillStyle = "#8a5d08"; g.fill(); }
    },
    copas: (g) => {
      g.beginPath(); g.moveTo(21, 40); g.lineTo(63, 40); g.bezierCurveTo(63, 66, 54, 76, 42, 77); g.bezierCurveTo(30, 76, 21, 66, 21, 40); g.closePath();
      g.fillStyle = T.lineal(g, 21, 0, 63, 0, [[0, "#e2463a"], [0.35, "#c8281e"], [1, "#7d0f0a"]]); g.fill(); filo(g);
      T.caja(g, 18, 35, 48, 8, 3); g.fillStyle = T.lineal(g, 18, 35, 66, 43, oroP); g.fill(); filo(g);
      g.save(); g.beginPath(); g.moveTo(21, 40); g.lineTo(63, 40); g.bezierCurveTo(63, 66, 54, 76, 42, 77); g.bezierCurveTo(30, 76, 21, 66, 21, 40); g.clip();
      g.fillStyle = T.lineal(g, 21, 0, 63, 0, oroP); g.fillRect(18, 55, 48, 5);
      g.fillStyle = "rgba(255,255,255,.35)"; g.beginPath(); g.ellipse(30, 54, 3, 11, 0.15, 0, 6.3); g.fill(); g.restore();
      T.caja(g, 39, 77, 6, 13, 1); g.fillStyle = T.lineal(g, 39, 0, 45, 0, oroP); g.fill(); filo(g);
      T.disco(g, 42, 83, 5); g.fillStyle = T.radial(g, 42, 83, 5, [[0, "#fff1b0"], [1, "#a8780f"]], 40, 81); g.fill(); filo(g);
      g.beginPath(); g.moveTo(26, 97); g.quadraticCurveTo(42, 84, 58, 97); g.closePath(); g.fillStyle = T.lineal(g, 26, 88, 58, 97, oroP); g.fill(); filo(g);
    },
    espadas: (g) => {
      g.beginPath(); g.moveTo(42, 16); g.lineTo(47, 27); g.lineTo(47, 84); g.lineTo(37, 84); g.lineTo(37, 27); g.closePath();
      g.fillStyle = T.lineal(g, 37, 0, 47, 0, [[0, "#e8f0f8"], [0.5, "#c0cedc"], [0.5, "#6f86a0"], [1, "#4a6078"]]); g.fill(); g.strokeStyle = "#1c2c40"; g.lineWidth = 1.1; g.stroke();
      T.caja(g, 23, 83, 38, 7, 3); g.fillStyle = T.lineal(g, 23, 83, 61, 90, oroP); g.fill(); filo(g);
      for (const x of [23, 61]) { T.disco(g, x, 86.5, 4.2); g.fillStyle = T.radial(g, x, 86.5, 4.2, [[0, "#fff1b0"], [1, "#a8780f"]], x - 1, 85); g.fill(); filo(g); }
      T.caja(g, 38.5, 90, 7, 16, 1); g.fillStyle = "#b5241b"; g.fill(); filo(g);
      g.strokeStyle = "#e7b93a"; g.lineWidth = 1.2; for (const y of [93.5, 97.5, 101.5]) { g.beginPath(); g.moveTo(38.5, y); g.lineTo(45.5, y + 1.5); g.stroke(); }
      T.disco(g, 42, 110, 5); g.fillStyle = T.radial(g, 42, 110, 5, [[0, "#fff1b0"], [1, "#a8780f"]], 40, 108); g.fill(); filo(g);
    },
    bastos: (g) => {
      g.beginPath(); g.moveTo(33, 26); g.quadraticCurveTo(42, 14, 52, 26); g.lineTo(48, 104); g.quadraticCurveTo(42, 110, 37, 104); g.closePath();
      g.fillStyle = T.lineal(g, 32, 0, 53, 0, [[0, "#8fb84a"], [0.45, "#5c8a2e"], [1, "#31501a"]]); g.fill(); filo(g);
      for (const [x, y, r] of [[29, 44, 5], [55, 60, 5], [31, 78, 4.5], [53, 90, 4]]) { T.disco(g, x, y, r); g.fillStyle = "#5c8a2e"; g.fill(); filo(g); T.disco(g, x, y, r - 2); g.fillStyle = "#c8281e"; g.fill(); }
      g.strokeStyle = "rgba(30,50,10,.6)"; g.lineWidth = 0.9; for (const [x, y] of [[40, 34], [45, 50], [39, 62], [44, 76], [41, 92]]) { g.beginPath(); g.ellipse(x, y, 2.2, 4.5, 0.2, 0, 6.3); g.stroke(); }
      g.beginPath(); g.ellipse(42.5, 23, 7.5, 3.6, 0, 0, 6.3); g.fillStyle = "#d8c088"; g.fill(); filo(g);
    },
  };
  // cada capa de la carta de la hora se dibuja ya girada, en un lienzo de 150 × 170
  const GIRO = 9, K = { w: 150, h: 170, x: 246, y: 232 };
  const capaCarta = (dibujar) => { const k = T.lienzo(K.w, K.h), g = T.g(k); puesta(g, K.w / 2, K.h / 2, GIRO, dibujar); return k; };
  imagenes.carta = capaCarta((g) => naipe(g, () => { g.strokeStyle = "#2b4a9a"; g.lineWidth = 1; g.beginPath(); g.moveTo(5.5, 5); g.lineTo(5.5, CH - 5); g.moveTo(CW - 5.5, 5); g.lineTo(CW - 5.5, CH - 5); g.stroke(); }));
  Object.entries(palos).forEach(([nombre, dibujar], cortes) => {
    imagenes[nombre] = capaCarta((g) => {
      // la "pinta": la raya del marco, arriba y abajo, cortada según el palo
      g.strokeStyle = "#2b4a9a"; g.lineWidth = 1;
      const tramos = cortes + 1, largo = (CW - 10) / tramos;
      for (const y of [5.5, CH - 5.5]) for (let t = 0; t < tramos; t++) { g.beginPath(); g.moveTo(5 + t * largo + (t ? 3 : 0), y); g.lineTo(5 + (t + 1) * largo - (t < tramos - 1 ? 3 : 0), y); g.stroke(); }
      dibujar(g);
    });
  });
  const FIGURA = { 1: "AS", 10: "SOTA", 11: "CABALLO", 12: "REY" };
  for (let n = 1; n <= 12; n++) imagenes[`n${n}`] = capaCarta((g) => {
    T.texto(g, String(n), 15, 18, { fuente: "playfair600", tam: 17, color: TINTA });
    g.save(); g.translate(CW - 15, CH - 18); g.rotate(Math.PI); T.texto(g, String(n), 0, 0, { fuente: "playfair600", tam: 17, color: TINTA }); g.restore();
    if (FIGURA[n]) T.texto(g, FIGURA[n], 37, 119.5, { fuente: "fell", tam: 8.5, color: TINTA, espaciado: 1.6 });
  });

  // ---------- mesa ----------
  const c = T.lienzo(), g = T.g(c);
  // aro de madera
  T.disco(g, C, C, 225); g.fillStyle = "#4a2a14"; g.fill();
  g.save(); T.aro(g, C, C, 203, 225); g.clip("evenodd");
  for (let i = 0; i < 260; i++) { const r = 203 + az() * 22, a0 = az() * 6.28, l = 0.2 + az() * 1.2; g.strokeStyle = az() < 0.5 ? `rgba(20,8,0,${az() * 0.35})` : `rgba(220,150,90,${az() * 0.22})`; g.lineWidth = 0.6 + az(); g.beginPath(); g.arc(C, C, r, a0, a0 + l); g.stroke(); }
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,220,170,.28)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.45)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  g.strokeStyle = "rgba(255,225,180,.45)"; g.lineWidth = 1.2; T.disco(g, C, C, 223.6); g.stroke();
  // paño verde
  T.hundido(g, () => T.disco(g, C, C, 204), { fondo: "#1f6e3c", prof: 4, cx: C, cy: C, r: 204 });
  g.save(); T.disco(g, C, C, 204); g.clip();
  g.fillStyle = T.radial(g, C, 215, 215, [[0, "rgba(120,220,130,.30)"], [0.5, "rgba(60,150,80,.10)"], [1, "rgba(0,20,5,.45)"]]); g.fillRect(0, 0, 450, 450);
  for (let i = 0; i < 9000; i++) { const x = az() * 450, y = az() * 450, a = az() * 6.28; g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.07})` : `rgba(0,30,10,${az() * 0.16})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 3, y + Math.sin(a) * 3); g.stroke(); }
  // la marca de un vaso
  g.strokeStyle = "rgba(0,25,8,.22)"; g.lineWidth = 3; g.beginPath(); g.arc(300, 170, 21, 0.4, 5.4); g.stroke();
  g.restore();

  // pizarra del tanteador
  const Z = { x: 120, y: 54, w: 210, h: 92 };
  T.conSombra(g, () => { T.caja(g, Z.x - 7, Z.y - 7, Z.w + 14, Z.h + 14, 4); g.fillStyle = "#000"; g.fill(); }, { blur: 9, dx: 3, dy: 5, color: "rgba(0,0,0,.6)" });
  T.caja(g, Z.x - 7, Z.y - 7, Z.w + 14, Z.h + 14, 4); g.fillStyle = T.lineal(g, Z.x, Z.y - 7, Z.x + Z.w, Z.y + Z.h + 7, [[0, "#c79a62"], [0.5, "#a8763f"], [1, "#7a4f24"]]); g.fill();
  g.save(); T.caja(g, Z.x - 7, Z.y - 7, Z.w + 14, Z.h + 14, 4); g.clip(); for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(60,30,5,${az() * 0.25})`; g.lineWidth = 0.7; const y = Z.y - 7 + az() * (Z.h + 14); g.beginPath(); g.moveTo(Z.x - 7, y); g.lineTo(Z.x + Z.w + 7, y + (az() - 0.5) * 3); g.stroke(); } g.restore();
  T.hundido(g, (m = 0) => T.caja(g, Z.x - m, Z.y - m, Z.w + 2 * m, Z.h + 2 * m, 1), { fondo: "#232a27", prof: 2 });
  g.save(); T.caja(g, Z.x, Z.y, Z.w, Z.h, 1); g.clip();
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(230,235,225,${az() * 0.045})`; g.beginPath(); g.ellipse(Z.x + az() * Z.w, Z.y + az() * Z.h, 20 + az() * 50, 5 + az() * 12, (az() - 0.5) * 0.6, 0, 6.3); g.fill(); }
  // tiza: títulos, raya del medio y los dos puntos
  const tiza = "rgba(240,238,226,.88)";
  T.texto(g, "NOS", Z.x + 52, Z.y + 13, { fuente: "marcador", tam: 13, color: tiza, espaciado: 2 });
  T.texto(g, "ELLOS", Z.x + Z.w - 52, Z.y + 13, { fuente: "marcador", tam: 13, color: tiza, espaciado: 2 });
  g.strokeStyle = tiza; g.lineCap = "round"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(Z.x + 8, Z.y + 24); g.quadraticCurveTo(Z.x + Z.w / 2, Z.y + 21, Z.x + Z.w - 8, Z.y + 25); g.stroke();
  g.lineWidth = 1.6; g.beginPath(); g.moveTo(Z.x + Z.w / 2 + 1, Z.y + 5); g.lineTo(Z.x + Z.w / 2, Z.y + 20); g.stroke();
  for (const y of [Z.y + 47, Z.y + 67]) { g.fillStyle = tiza; g.beginPath(); g.ellipse(Z.x + Z.w / 2, y, 4, 4.4, 0.3, 0, 6.3); g.fill(); }
  g.restore();

  // mazo y las dos cartas boca abajo de la mano
  for (let k = 3; k >= 0; k--) puesta(g, 96 - k * 1.2, 224 - k * 1.6, 14 + (k % 2 ? 1.5 : -1), k ? naipe : dorso);
  puesta(g, 178, 236, -26, dorso); puesta(g, 208, 230, -9, dorso);

  // servilleta de papel
  const SV = { x: 285, y: 352, w: 128, h: 74, giro: -7 };
  g.save(); g.translate(SV.x, SV.y); g.rotate(T.rad(SV.giro));
  T.conSombra(g, () => { g.fillStyle = "#000"; g.fillRect(-SV.w / 2, -SV.h / 2, SV.w, SV.h); }, { blur: 5, dx: 2, dy: 3, color: "rgba(0,0,0,.45)" });
  g.fillStyle = T.lineal(g, -SV.w / 2, -SV.h / 2, SV.w / 2, SV.h / 2, [[0, "#ffffff"], [0.6, "#f1efe8"], [1, "#dddad0"]]); g.fillRect(-SV.w / 2, -SV.h / 2, SV.w, SV.h);
  g.fillStyle = "rgba(120,120,110,.25)"; for (let x = -SV.w / 2 + 5; x < SV.w / 2 - 3; x += 4) { g.fillRect(x, -SV.h / 2 + 4, 1.4, 1.4); g.fillRect(x, SV.h / 2 - 5.4, 1.4, 1.4); }
  for (let y = -SV.h / 2 + 5; y < SV.h / 2 - 3; y += 4) { g.fillRect(-SV.w / 2 + 4, y, 1.4, 1.4); g.fillRect(SV.w / 2 - 5.4, y, 1.4, 1.4); }
  g.fillStyle = T.lineal(g, -8, 0, 8, 0, [[0, "rgba(0,0,0,0)"], [0.5, "rgba(0,0,0,.07)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(-8, -SV.h / 2, 16, SV.h);
  g.restore();

  // cajita de fósforos
  g.save(); g.translate(368, 306); g.rotate(T.rad(12));
  T.conSombra(g, () => { g.fillStyle = "#000"; g.fillRect(-25, -16, 50, 32); }, { blur: 5, dx: 2, dy: 3, color: "rgba(0,0,0,.5)" });
  g.fillStyle = "#3a2a1c"; g.fillRect(-25, -16, 50, 32); g.fillStyle = "#e8b53a"; g.fillRect(-21, -16, 42, 32);
  g.fillStyle = "#c8281e"; g.fillRect(-21, -5, 42, 10); T.texto(g, "FÓSFOROS", 0, 0.5, { fuente: "barlow600", tam: 6.4, color: "#fff4d0", espaciado: 1.2 });
  g.strokeStyle = "rgba(60,30,0,.5)"; g.lineWidth = 0.8; g.strokeRect(-18.5, -13.5, 37, 27);
  g.restore();

  // mate: calabaza, virola, yerba y bombilla
  const M = { x: 132, y: 340 };
  T.conSombra(g, () => { T.disco(g, M.x, M.y, 37); g.fillStyle = "#000"; g.fill(); }, { blur: 12, dx: 6, dy: 9, color: "rgba(0,0,0,.6)" });
  T.disco(g, M.x, M.y, 37); g.fillStyle = T.radial(g, M.x, M.y, 38, [[0, "#8a5a2c"], [0.7, "#6b3f1a"], [1, "#3c200a"]], M.x - 12, M.y - 14); g.fill();
  T.aro(g, M.x, M.y, 25, 31); g.fillStyle = T.conico(g, M.x, M.y, -45, [[0, "#f4f5f6"], [0.12, "#9aa0a6"], [0.25, "#e6e8ea"], [0.38, "#70777e"], [0.5, "#f0f1f2"], [0.62, "#8b9299"], [0.75, "#dfe2e4"], [0.88, "#6b727a"], [1, "#f4f5f6"]]); g.fill("evenodd");
  g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 0.8; T.disco(g, M.x, M.y, 31); g.stroke(); T.disco(g, M.x, M.y, 25); g.stroke();
  g.save(); T.disco(g, M.x, M.y, 25); g.clip(); g.fillStyle = "#56702a"; g.fillRect(M.x - 26, M.y - 26, 52, 52);
  for (let i = 0; i < 700; i++) { const x = M.x - 26 + az() * 52, y = M.y - 26 + az() * 52, t = az(); g.fillStyle = t < 0.4 ? "#7f9a3c" : t < 0.7 ? "#3d5219" : t < 0.9 ? "#a9b866" : "#d6cf9a"; g.fillRect(x, y, 1 + az() * 2, 1 + az() * 1.4); }
  g.fillStyle = T.radial(g, M.x + 7, M.y + 6, 16, [[0, "rgba(20,35,5,.85)"], [0.6, "rgba(30,50,10,.45)"], [1, "rgba(30,50,10,0)"]]); g.fillRect(M.x - 26, M.y - 26, 52, 52);
  g.fillStyle = T.lineal(g, M.x - 25, M.y - 25, M.x + 25, M.y + 25, [[0, "rgba(0,0,0,.45)"], [0.3, "rgba(0,0,0,0)"]]); g.fillRect(M.x - 26, M.y - 26, 52, 52);
  g.restore();
  // bombilla
  const bom = (ancho, color) => { g.strokeStyle = color; g.lineWidth = ancho; g.lineCap = "round"; g.beginPath(); g.moveTo(M.x + 6, M.y + 5); g.lineTo(M.x + 58, M.y - 44); g.stroke(); };
  T.conSombra(g, () => bom(5, "#000"), { blur: 4, dx: 3, dy: 5, color: "rgba(0,0,0,.5)" });
  bom(5, "#70777e"); bom(3, "#d9dcdf"); bom(1, "#ffffff");
  g.save(); g.translate(M.x + 60, M.y - 46); g.rotate(T.rad(-43)); T.caja(g, -3, -4.5, 13, 9, 3.5); g.fillStyle = T.lineal(g, 0, -4.5, 0, 4.5, [[0, "#f4f5f6"], [0.5, "#c0c5ca"], [1, "#70777e"]]); g.fill(); g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 0.7; g.stroke(); g.restore();
  T.grano(c, 2.2, 6);
  imagenes.mesa = c;

  // ---------- vapor del mate ----------
  for (let k = 0; k < 2; k++) {
    const v = T.lienzo(70, 90), gv = T.g(v), r = T.azar(50 + k); gv.filter = "blur(4px)"; gv.lineCap = "round";
    for (let i = 0; i < 3; i++) { gv.strokeStyle = `rgba(255,255,255,${0.7 - i * 0.12})`; gv.lineWidth = 6 - i; gv.beginPath(); let x = 22 + i * 12 + r() * 6; gv.moveTo(x, 84); for (let y = 70; y > 6; y -= 14) { x += (r() - 0.5) * 16; gv.quadraticCurveTo(x + (r() - 0.5) * 20, y + 7, x, y); } gv.stroke(); }
    imagenes[`vapor${k}`] = v;
  }
  // ---------- fósforos: cinco por grupo (cuatro en cuadro y uno cruzado) ----------
  const fosforo = (x0, y0, x1, y1) => {
    const k = T.lienzo(40, 40), gk = T.g(k);
    T.conSombra(gk, () => { gk.strokeStyle = "#e9d19c"; gk.lineWidth = 3; gk.lineCap = "butt"; gk.beginPath(); gk.moveTo(x0, y0); gk.lineTo(x1, y1); gk.stroke(); }, { blur: 2, dx: 1, dy: 1.6, color: "rgba(0,0,0,.6)" });
    gk.strokeStyle = "rgba(255,255,255,.5)"; gk.lineWidth = 0.8; gk.beginPath(); gk.moveTo(x0 - 0.6, y0 - 0.6); gk.lineTo(x1 - 0.6, y1 - 0.6); gk.stroke();
    gk.save(); gk.translate(x1, y1); gk.rotate(Math.atan2(y1 - y0, x1 - x0)); gk.beginPath(); gk.ellipse(-1, 0, 4, 2.6, 0, 0, 6.3); gk.fillStyle = T.radial(gk, -2, -1, 4, [[0, "#e2503a"], [1, "#8f1a10"]]); gk.fill(); gk.restore();
    return k;
  };
  [[5, 6, 34, 7], [34, 5, 33, 34], [35, 34, 6, 33], [6, 35, 7, 6], [8, 32, 32, 8]].forEach((p, k) => { imagenes[`f${k}`] = fosforo(...p); });
  // ---------- frases de la servilleta (birome azul) ----------
  const frase = (lineas) => {
    const k = T.lienzo(150, 100), gk = T.g(k); gk.translate(75, 50); gk.rotate(T.rad(SV.giro));
    lineas.forEach((l, i) => T.texto(gk, l, 0, (i - (lineas.length - 1) / 2) * 27 + 1, { fuente: "marcador", tam: lineas.length > 1 ? 22 : 30, color: "#1f3fae" }));
    gk.strokeStyle = "#1f3fae"; gk.lineWidth = 2; gk.lineCap = "round"; gk.beginPath(); const y = lineas.length > 1 ? 30 : 20; gk.moveTo(-38, y); gk.quadraticCurveTo(0, y + 5, 40, y - 2); gk.stroke();
    return k;
  };
  const frases = { envido: ["ENVIDO"], truco: ["TRUCO"], retruco: ["QUIERO", "RETRUCO"], cuatro: ["VALE", "CUATRO"], mazo: ["ME VOY", "AL MAZO"] };
  for (const [n, l] of Object.entries(frases)) imagenes[`frase_${n}`] = frase(l);
  // ---------- lámpara colgante: penumbra alrededor y luz tibia al medio ----------
  { const k = T.lienzo(540, 540), gk = T.g(k); gk.fillStyle = T.radial(gk, 270, 262, 300, [[0, "rgba(0,0,0,0)"], [0.36, "rgba(0,0,0,0)"], [0.62, "rgba(10,4,0,.42)"], [0.8, "rgba(8,3,0,.74)"], [1, "rgba(0,0,0,.92)"]]); gk.fillRect(0, 0, 540, 540); imagenes.penumbra = RT_tercio(k); }
  { const k = T.lienzo(540, 540), gk = T.g(k); gk.fillStyle = T.radial(gk, 270, 262, 210, [[0, "rgba(255,196,110,.30)"], [0.5, "rgba(255,180,90,.12)"], [1, "rgba(255,170,80,0)"]]); gk.fillRect(0, 0, 540, 540); imagenes.luz = RT_tercio(k); }

  // ---------- escena ----------
  const H = "[HOUR_0_23]", BIEN = "[BATTERY_PERCENT] > 20";
  const si = (nombre, recurso, caja, cuenta) => X.imagen(nombre, recurso, { ...caja, alpha: 0, extra: X.transform("alpha", RT_si(cuenta)) });
  const cajaCarta = { x: K.x - K.w / 2, y: K.y - K.h / 2, w: K.w, h: K.h };
  const NOCHE = `(1 - ${T.luz.DIA})`, MECE = `${T.anim.onda(6)} * 6`;
  const tantos = [];
  [[344, 176], [350, 222], [342, 266]].forEach(([x, y], grupo) => { for (let k = 0; k < 5; k++) { const n = grupo * 5 + k + 1; tantos.push(si(`tanto${n}`, `f${k}`, { x: x - 20, y: y - 20, w: 40, h: 40 }, `[STEP_PERCENT] * 15 >= ${n * 100}`)); } });
  const cajaFrase = { x: SV.x - 75, y: SV.y - 50, w: 150, h: 100 };
  const vapor = (k, x, fase) => X.imagen(`vapor${k}`, `vapor${k}`, { x, y: 240, w: 70, h: 90, alpha: 0,
    extra: X.transform("y", `262 - ${T.anim.ciclo(6, fase)} * 46`) + X.transform("alpha", `sin(${T.anim.ciclo(6, fase)} * 3.14159) * 190`) });
  const numero = (nombre, x, w, cuenta) => X.texto(nombre, x, Z.y + 27, w, 62, X.plantilla("%02d", [cuenta]), { fuente: "tiza", tam: 56, color: "#F0EEE2", alinear: "CENTER", alpha: 235 });
  const partes = [X.imagen("mesa", "mesa"),
    numero("hora", Z.x + 4, 96, H), numero("minutos", Z.x + Z.w - 100, 96, "[MINUTE]"),
    X.imagen("carta", "carta", cajaCarta),
    si("oros", "oros", cajaCarta, `${H} >= 6 && ${H} < 12`), si("copas", "copas", cajaCarta, `${H} >= 12 && ${H} < 19`),
    si("espadas", "espadas", cajaCarta, `${H} >= 19`), si("bastos", "bastos", cajaCarta, `${H} < 6`),
    ...Array.from({ length: 12 }, (_, k) => si(`n${k + 1}`, `n${k + 1}`, cajaCarta, `[HOUR_1_12] == ${k + 1}`)),
    ...tantos,
    si("frase_envido", "frase_envido", cajaFrase, `${BIEN} && ${H} >= 6 && ${H} < 12`), si("frase_truco", "frase_truco", cajaFrase, `${BIEN} && ${H} >= 12 && ${H} < 19`),
    si("frase_retruco", "frase_retruco", cajaFrase, `${BIEN} && ${H} >= 19`), si("frase_cuatro", "frase_cuatro", cajaFrase, `${BIEN} && ${H} < 6`),
    si("frase_mazo", "frase_mazo", cajaFrase, "[BATTERY_PERCENT] <= 20"),
    vapor(0, 82, 0), vapor(1, 98, 0.5),
    X.imagen("luz", "luz", { x: -45, y: -45, w: 540, h: 540, extra: X.transform("x", `-45 + ${MECE}`) + X.transform("alpha", `110 + ${NOCHE} * 120 + ${T.anim.onda(3)} * 14 + ${T.anim.onda(1, 0.3)} * 8`) }),
    X.imagen("penumbra", "penumbra", { x: -45, y: -45, w: 540, h: 540, extra: X.transform("x", `-45 + ${MECE}`) + X.transform("alpha", `130 + ${NOCHE} * 112 + ${T.anim.onda(3)} * 8 + ${T.anim.onda(1, 0.3)} * 5`) }),
  ];
  const ambiente = [
    X.texto("titulo_amb", C - 120, 128, 240, 22, "NOS          ELLOS", { fuente: "tiza", tam: 16, color: "#5E7A60", alinear: "CENTER" }),
    X.texto("hora_amb", C - 150, 158, 300, 96, X.plantilla("%02d:%02d", [H, "[MINUTE]"]), { fuente: "tiza", tam: 88, color: "#D8D4C4", alinear: "CENTER" }),
    `<PartDraw name="raya_amb" x="${C - 110}" y="262" width="220" height="3"><Rectangle x="0" y="0" width="220" height="2"><Fill color="#3E5A40"/></Rectangle></PartDraw>`,
  ];
  return {
    ficha: { nombre: "Truco", descripcion: "Una mesa de truco desde arriba: en la pizarra, la hora en NOS y los minutos en ELLOS. La carta boca arriba es la de la hora y cambia de palo con el día (oros, copas, espadas, bastos); los fósforos cuentan los pasos de a cinco. El mate humea, la lámpara se mece y titila, y la servilleta canta envido, truco o retruco según la hora (y se va al mazo con poca batería).", estilo: "Animada", acento: "#2A8048" },
    tipo: "DIGITAL", comentario: "Mesa de truco: naipes propios por capas (palo según la hora), tantos con fósforos por pasos, vapor y lámpara animados (Permanent Marker, licencia Apache; IM Fell, licencia OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { tiza: { archivo: "marcador.ttf", texto: "0123456789: NOSEL" } },
  };
});
