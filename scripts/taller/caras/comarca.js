// Comarca: una casita bajo la loma, con su puerta redonda verde. El sol y la luna cruzan el cielo según la hora,
// sale humo de la chimenea, de noche se prenden el farol y la ventana y salen luciérnagas; llueve y nieva con el clima.
T.cara("comarca", () => {
  const C = T.C, imagenes = {}, P = { x: 225, y: 220, r: 66 };   // la puerta
  const loma = (g) => { g.beginPath(); g.moveTo(-10, 218); g.quadraticCurveTo(60, 122, 190, 108); g.quadraticCurveTo(330, 96, 460, 192); g.lineTo(460, 460); g.lineTo(-10, 460); g.closePath(); };
  const cresta = (x) => { // alto de la loma en x (para apoyar cosas)
    if (x <= 190) { const t = (x + 10) / 200, tt = (-140 + Math.sqrt(19600 + 4 * 60 * (x + 10))) / 120; return (1 - tt) ** 2 * 218 + 2 * (1 - tt) * tt * 122 + tt * tt * 108 + t * 0; }
    const a = -10, b = 280, cc = 190 - x, tt = (-b + Math.sqrt(b * b - 4 * a * cc)) / (2 * a); return (1 - tt) ** 2 * 108 + 2 * (1 - tt) * tt * 96 + tt * tt * 192;
  };
  const jardin = (g) => { g.beginPath(); g.moveTo(-10, 306); g.quadraticCurveTo(225, 282, 460, 306); g.lineTo(460, 460); g.lineTo(-10, 460); g.closePath(); };
  const L = { x: 118, y: 236 };   // el farol
  const V = { x: 348, y: 236, r: 25 };   // la ventana
  const CARTEL = { x: 110, y: 334, w: 230, h: 72 };

  // ---------- cielos ----------
  const cd = T.lienzo(), gd = T.g(cd);
  T.disco(gd, C, C, 225); gd.fillStyle = T.lineal(gd, 0, 0, 0, 230, [[0, "#3f8fdc"], [0.55, "#8cc6ee"], [1, "#d6eef8"]]); gd.fill();
  imagenes.cielo = cd;
  const cn = T.lienzo(), gn = T.g(cn);
  T.disco(gn, C, C, 225); gn.fillStyle = T.lineal(gn, 0, 0, 0, 230, [[0, "#070b24"], [0.6, "#14204a"], [1, "#2a3a6c"]]); gn.fill();
  TM_estrellas(gn, 70, 5, (x, y) => y < 215 && Math.hypot(x - C, y - C) < 220, { rmax: 1.3 });
  imagenes.cielo_n = cn;
  const e2 = T.lienzo(), ge2 = T.g(e2);
  TM_estrellas(ge2, 26, 9, (x, y) => y < 190 && Math.hypot(x - C, y - C) < 215, { rmax: 2, color: "255,250,225" });
  imagenes.titilan = e2;
  const cr = T.lienzo(), gcr = T.g(cr);
  T.disco(gcr, C, C, 225); gcr.fillStyle = T.lineal(gcr, 0, 30, 0, 230, [[0, "rgba(255,120,60,0)"], [0.45, "rgba(255,130,70,.55)"], [1, "rgba(255,200,110,.95)"]]); gcr.fill();
  imagenes.crepusculo = cr;
  // sol y luna
  const sol = T.lienzo(110, 110), gs = T.g(sol);
  gs.fillStyle = T.radial(gs, 55, 55, 55, [[0, "rgba(255,250,200,1)"], [0.34, "rgba(255,236,140,1)"], [0.4, "rgba(255,225,120,.5)"], [1, "rgba(255,220,120,0)"]]); gs.fillRect(0, 0, 110, 110);
  imagenes.sol = sol;
  const luna = T.lienzo(90, 90), gl = T.g(luna);
  gl.fillStyle = T.radial(gl, 45, 45, 45, [[0, "rgba(220,230,255,.5)"], [0.45, "rgba(200,215,255,.25)"], [1, "rgba(200,215,255,0)"]]); gl.fillRect(0, 0, 90, 90);
  T.disco(gl, 45, 45, 19); gl.fillStyle = T.radial(gl, 45, 45, 26, [[0, "#fdfdf2"], [1, "#cfd6e6"]], 38, 38); gl.fill();
  for (const [x, y, r] of [[39, 40, 4], [52, 50, 5], [47, 35, 2.5], [38, 53, 3]]) { T.disco(gl, x, y, r); gl.fillStyle = "rgba(150,160,185,.45)"; gl.fill(); }
  imagenes.luna = luna;
  // nubes que pasan (se repiten cada 450)
  const nubes = (alfa, tono, n, semilla) => {
    const c = T.lienzo(450, 100), g = T.g(c), az = T.azar(semilla); g.scale(0.5, 0.5);
    for (let i = 0; i < n; i++) {
      const x = az() * 450, y = 28 + az() * 120, s = 0.6 + az() * 0.8;
      for (const o of [-450, 0, 450, 900]) for (const [dx, dy, r] of [[0, 0, 22], [24, 4, 18], [-24, 5, 16], [10, -11, 17], [-10, -8, 14], [44, 8, 11], [-42, 9, 10]]) {
        g.fillStyle = T.radial(g, x + o + dx * s, y + dy * s, r * s * 1.25, [[0, `rgba(${tono},${alfa})`], [0.7, `rgba(${tono},${alfa * 0.8})`], [1, `rgba(${tono},0)`]]);
        T.disco(g, x + o + dx * s, y + dy * s, r * s * 1.25); g.fill();
      }
    }
    return c;
  };
  imagenes.nubes = nubes(0.8, "255,255,255", 3, 3);
  imagenes.nubarrones = nubes(0.9, "150,158,172", 9, 8);
  const tapa = T.lienzo(), gt = T.g(tapa);
  T.disco(gt, C, C, 225); gt.fillStyle = T.lineal(gt, 0, 0, 0, 240, [[0, "rgba(96,106,124,.92)"], [1, "rgba(160,170,184,.8)"]]); gt.fill();
  imagenes.encapotado = tapa;

  // ---------- la loma con la casa (de día) ----------
  const d = T.lienzo(), g = T.g(d), az = T.azar(17);
  g.save(); T.disco(g, C, C, 225); g.clip();
  // lomas lejanas
  g.beginPath(); g.moveTo(-10, 190); g.quadraticCurveTo(40, 128, 120, 170); g.lineTo(120, 260); g.lineTo(-10, 260); g.closePath(); g.fillStyle = "#86b88a"; g.fill();
  g.beginPath(); g.moveTo(300, 190); g.quadraticCurveTo(390, 108, 470, 150); g.lineTo(470, 260); g.lineTo(300, 260); g.closePath(); g.fillStyle = "#93c294"; g.fill();
  // árbol sobre la loma (detrás)
  const AX = 338, AY = Math.round(cresta(338));
  g.fillStyle = T.lineal(g, AX - 6, 0, AX + 7, 0, [[0, "#6b4a2a"], [1, "#3e2a16"]]); g.beginPath(); g.moveTo(AX - 6, AY + 6); g.quadraticCurveTo(AX - 3, AY - 20, AX - 5, AY - 40); g.lineTo(AX + 5, AY - 40); g.quadraticCurveTo(AX + 4, AY - 18, AX + 8, AY + 6); g.fill();
  for (const [dx, dy, r, col] of [[-22, -52, 22, "#3f7f35"], [18, -50, 24, "#3a7631"], [-2, -72, 26, "#4a8e3c"], [-16, -66, 16, "#5aa046"], [14, -70, 14, "#5aa046"], [0, -50, 18, "#346c2d"], [-6, -82, 12, "#66ad50"]]) {
    g.fillStyle = T.radial(g, AX + dx, AY + dy, r, [[0, col], [1, "#2c5e27"]], AX + dx - r * 0.4, AY + dy - r * 0.4); T.disco(g, AX + dx, AY + dy, r); g.fill();
  }
  // chimenea
  const HX = 122, HY = Math.round(cresta(122));
  g.fillStyle = T.lineal(g, HX - 11, 0, HX + 11, 0, [[0, "#c9825a"], [0.6, "#a85f3e"], [1, "#7c4229"]]); g.fillRect(HX - 11, HY - 34, 22, 44);
  g.strokeStyle = "rgba(70,30,15,.45)"; g.lineWidth = 0.8; for (let y = HY - 28; y < HY + 8; y += 6) { g.beginPath(); g.moveTo(HX - 11, y); g.lineTo(HX + 11, y); g.stroke(); }
  g.fillStyle = "#6f3b25"; g.fillRect(HX - 14, HY - 39, 28, 6); g.fillStyle = "#3a2218"; g.fillRect(HX - 8, HY - 43, 16, 4);
  // la loma
  loma(g); g.fillStyle = T.lineal(g, 0, 100, 0, 320, [[0, "#8fc552"], [0.35, "#6aa83e"], [1, "#3f7d2c"]]); g.fill();
  g.save(); loma(g); g.clip();
  g.fillStyle = T.radial(g, 120, 130, 220, [[0, "rgba(220,255,140,.38)"], [1, "rgba(220,255,140,0)"]]); g.fillRect(0, 0, 450, 450);
  // el frente de la casa: muro de piedra clara metido en la loma
  T.conSombra(g, () => { T.disco(g, P.x, P.y, 98); g.fillStyle = "#2c5a22"; g.fill(); }, { blur: 16, dx: 0, dy: 0, color: "rgba(20,50,10,.75)" });
  T.disco(g, P.x, P.y, 100); g.fillStyle = T.lineal(g, 130, 120, 320, 320, [[0, "#f1e2b4"], [0.6, "#d9c48f"], [1, "#b89f6c"]]); g.fill();
  g.save(); T.disco(g, P.x, P.y, 100); g.clip();
  g.strokeStyle = "rgba(120,95,50,.35)"; g.lineWidth = 1;
  for (let fila = 0; fila < 12; fila++) { const y = 128 + fila * 17; g.beginPath(); g.moveTo(120, y); g.lineTo(330, y); g.stroke(); for (let x = 120 + (fila % 2) * 15; x < 330; x += 30) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 17); g.stroke(); } }
  g.fillStyle = T.lineal(g, 0, 120, 0, 175, [[0, "rgba(40,60,20,.5)"], [1, "rgba(40,60,20,0)"]]); g.fillRect(120, 120, 210, 60);   // sombra del alero de pasto
  g.restore();
  g.restore();
  // pasto del frente y sendero
  jardin(g); g.fillStyle = T.lineal(g, 0, 285, 0, 450, [[0, "#7cba48"], [0.4, "#5a9c38"], [1, "#346e28"]]); g.fill();
  g.beginPath(); g.moveTo(P.x - 34, 292); g.quadraticCurveTo(P.x - 30, 330, P.x - 78, 460); g.lineTo(P.x + 78, 460); g.quadraticCurveTo(P.x + 30, 330, P.x + 34, 292); g.closePath();
  g.fillStyle = T.lineal(g, 0, 290, 0, 450, [[0, "#e8d3a0"], [1, "#c2a468"]]); g.fill();
  for (let i = 0; i < 9; i++) { const y = 300 + i * 8 + az() * 4, x = P.x + (az() - 0.5) * (40 + i * 6); g.fillStyle = "rgba(150,120,70,.35)"; g.beginPath(); g.ellipse(x, y, 9 + az() * 5, 3 + az() * 1.5, 0, 0, 7); g.fill(); }
  // escalón
  g.fillStyle = "rgba(40,30,10,.35)"; g.beginPath(); g.ellipse(P.x, 293, 62, 9, 0, 0, 7); g.fill();
  g.fillStyle = T.lineal(g, 0, 282, 0, 298, [[0, "#d8d2c2"], [1, "#9a9484"]]); g.beginPath(); g.ellipse(P.x, 289, 56, 8, 0, 0, 7); g.fill();
  // marco y puerta
  T.conSombra(g, () => { T.disco(g, P.x, P.y, P.r + 13); g.fillStyle = "#000"; g.fill(); }, { blur: 8, dx: 3, dy: 4, color: "rgba(40,25,5,.6)" });
  T.aro(g, P.x, P.y, P.r, P.r + 13); g.fillStyle = T.lineal(g, P.x - 80, P.y - 80, P.x + 80, P.y + 80, [[0, "#f3d79a"], [0.5, "#c79a55"], [1, "#8a6230"]]); g.fill("evenodd");
  for (let a = 0; a < 360; a += 30) { const [x0, y0] = T.pol(P.r, a + 15, P.x, P.y), [x1, y1] = T.pol(P.r + 13, a + 15, P.x, P.y); g.strokeStyle = "rgba(90,55,20,.5)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
  T.disco(g, P.x, P.y, P.r); g.fillStyle = T.lineal(g, P.x - P.r, P.y - P.r, P.x + P.r, P.y + P.r, [[0, "#4fae5c"], [0.5, "#2f8a44"], [1, "#1c6230"]]); g.fill();
  g.save(); T.disco(g, P.x, P.y, P.r); g.clip();
  for (let x = P.x - P.r + 11; x < P.x + P.r; x += 19) { g.strokeStyle = "rgba(10,50,20,.55)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, P.y - P.r); g.lineTo(x, P.y + P.r); g.stroke(); g.strokeStyle = "rgba(190,255,190,.22)"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x + 1.5, P.y - P.r); g.lineTo(x + 1.5, P.y + P.r); g.stroke(); }
  g.fillStyle = T.radial(g, P.x - 26, P.y - 30, 100, [[0, "rgba(255,255,220,.25)"], [0.6, "rgba(0,0,0,0)"], [1, "rgba(0,30,10,.45)"]]); g.fillRect(P.x - P.r, P.y - P.r, 2 * P.r, 2 * P.r);
  g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 5; T.disco(g, P.x, P.y, P.r + 1); g.stroke();
  g.restore();
  // bisagras de hierro y pomo de bronce en el centro
  for (const y of [P.y - 30, P.y + 30]) { const x0 = P.x - Math.sqrt(P.r * P.r - (y - P.y) ** 2) + 1; g.fillStyle = "#2a2a2c"; g.beginPath(); g.moveTo(x0, y - 4); g.lineTo(x0 + 34, y - 2.5); g.lineTo(x0 + 40, y); g.lineTo(x0 + 34, y + 2.5); g.lineTo(x0, y + 4); g.closePath(); g.fill(); g.fillStyle = "#6a6a70"; T.disco(g, x0 + 7, y, 1.4); g.fill(); T.disco(g, x0 + 22, y, 1.4); g.fill(); }
  T.conSombra(g, () => { T.disco(g, P.x, P.y, 8.5); g.fillStyle = "#000"; g.fill(); }, { blur: 4, dx: 2, dy: 3 });
  T.disco(g, P.x, P.y, 8.5); g.fillStyle = T.radial(g, P.x, P.y, 10, [[0, "#fff6c0"], [0.4, "#e2b84e"], [1, "#7a5616"]], P.x - 3, P.y - 3); g.fill();
  // ventana redonda
  T.conSombra(g, () => { T.disco(g, V.x, V.y, V.r + 7); g.fillStyle = "#000"; g.fill(); }, { blur: 6, dx: 2, dy: 3, color: "rgba(30,40,10,.55)" });
  T.disco(g, V.x, V.y, V.r + 7); g.fillStyle = T.lineal(g, V.x - 30, V.y - 30, V.x + 30, V.y + 30, [[0, "#f3d79a"], [1, "#96703a"]]); g.fill();
  T.disco(g, V.x, V.y, V.r); g.fillStyle = T.lineal(g, V.x - 20, V.y - 25, V.x + 20, V.y + 25, [[0, "#9fc4d8"], [0.45, "#3f5f78"], [1, "#22384c"]]); g.fill();
  g.strokeStyle = "#c79a55"; g.lineWidth = 3; g.beginPath(); g.moveTo(V.x - V.r, V.y); g.lineTo(V.x + V.r, V.y); g.moveTo(V.x, V.y - V.r); g.lineTo(V.x, V.y + V.r); g.stroke();
  // maceta con flores bajo la ventana
  g.fillStyle = "#8a5a30"; T.caja(g, V.x - 24, V.y + V.r + 8, 48, 10, 2); g.fill();
  for (let i = 0; i < 9; i++) { const x = V.x - 20 + i * 5, y = V.y + V.r + 6 - az() * 6; g.fillStyle = ["#ff5a5a", "#ffd23c", "#ffffff", "#ff8ac0"][i % 4]; T.disco(g, x, y, 2.6); g.fill(); }
  // alero de pasto: matas que cuelgan sobre el muro
  for (let a = -78; a <= 78; a += 3.2) { const [x, y] = T.pol(100, a + (az() - 0.5) * 2, P.x, P.y); g.fillStyle = ["#6aa83e", "#7cba48", "#4f8f34"][Math.floor(az() * 3)]; g.beginPath(); g.ellipse(x, y + 2, 5 + az() * 3, 6 + az() * 6, 0, 0, 7); g.fill(); }
  // pastitos y flores sueltas
  for (let i = 0; i < 260; i++) {
    const x = az() * 450, y = 150 + az() * 300; if (y < cresta(x) + 8 || Math.hypot(x - P.x, y - P.y) < 112 || Math.hypot(x - V.x, y - V.y - 8) < 46 || (y > 286 && Math.abs(x - P.x) < 40 + (y - 286) * 0.3) || (x > CARTEL.x - 6 && x < CARTEL.x + CARTEL.w + 6 && y > CARTEL.y - 4)) continue;
    g.strokeStyle = az() < 0.5 ? "rgba(190,240,120,.5)" : "rgba(30,80,25,.45)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 1.5, y - 5 - az() * 3); g.moveTo(x, y); g.lineTo(x + 2, y - 4 - az() * 3); g.stroke();
    if (az() < 0.2) { g.fillStyle = ["#fff", "#ffd23c", "#ff6a6a", "#c9a0ff"][Math.floor(az() * 4)]; T.disco(g, x, y - 6, 1.9); g.fill(); g.fillStyle = "#e89a20"; T.disco(g, x, y - 6, 0.7); g.fill(); }
  }
  // farol: poste con brazo y linterna
  g.strokeStyle = "#3a2a1c"; g.lineWidth = 4; g.lineCap = "round"; g.beginPath(); g.moveTo(L.x - 16, 300); g.lineTo(L.x - 16, L.y - 26); g.quadraticCurveTo(L.x - 16, L.y - 34, L.x - 6, L.y - 34); g.lineTo(L.x, L.y - 34); g.stroke();
  g.lineWidth = 1.2; g.beginPath(); g.moveTo(L.x, L.y - 34); g.lineTo(L.x, L.y - 14); g.stroke();
  g.fillStyle = "#2b2420"; g.beginPath(); g.moveTo(L.x - 9, L.y - 12); g.lineTo(L.x, L.y - 19); g.lineTo(L.x + 9, L.y - 12); g.closePath(); g.fill(); g.fillRect(L.x - 7, L.y + 9, 14, 3);
  g.fillStyle = "rgba(230,240,235,.55)"; g.fillRect(L.x - 6, L.y - 12, 12, 21); g.strokeStyle = "#2b2420"; g.lineWidth = 1.2; g.strokeRect(L.x - 6, L.y - 12, 12, 21);
  // cartel de madera
  const K = CARTEL;
  g.fillStyle = T.lineal(g, 0, 0, 12, 0, [[0, "#7a5632"], [1, "#4a3018"]]);
  for (const x of [K.x + 18, K.x + K.w - 30]) { g.save(); g.translate(x, 0); g.fillRect(0, K.y - 8, 12, 130); g.restore(); }
  T.conSombra(g, () => { T.caja(g, K.x, K.y, K.w, K.h, 6); g.fillStyle = "#000"; g.fill(); }, { blur: 8, dx: 3, dy: 5, color: "rgba(10,30,5,.6)" });
  T.caja(g, K.x, K.y, K.w, K.h, 6); g.fillStyle = T.lineal(g, 0, K.y, 0, K.y + K.h, [[0, "#7c5530"], [0.5, "#5e3d20"], [1, "#452b15"]]); g.fill();
  g.save(); T.caja(g, K.x, K.y, K.w, K.h, 6); g.clip();
  for (let i = 0; i < 26; i++) { const y = K.y + az() * K.h; g.strokeStyle = az() < 0.5 ? "rgba(255,220,160,.10)" : "rgba(20,10,0,.22)"; g.lineWidth = 0.6 + az(); g.beginPath(); g.moveTo(K.x, y); g.bezierCurveTo(K.x + 70, y + (az() - 0.5) * 6, K.x + 150, y + (az() - 0.5) * 6, K.x + K.w, y + (az() - 0.5) * 3); g.stroke(); }
  g.strokeStyle = "rgba(20,10,0,.5)"; g.lineWidth = 1; g.beginPath(); g.moveTo(K.x, K.y + 50.5); g.lineTo(K.x + K.w, K.y + 50.5); g.stroke();
  g.strokeStyle = "rgba(255,220,160,.35)"; g.lineWidth = 1.5; T.caja(g, K.x + 1, K.y + 1, K.w - 2, K.h - 2, 5); g.stroke();
  g.restore();
  for (const [x, y] of [[K.x + 9, K.y + 9], [K.x + K.w - 9, K.y + 9], [K.x + 9, K.y + K.h - 9], [K.x + K.w - 9, K.y + K.h - 9]]) { T.disco(g, x, y, 2.4); g.fillStyle = T.radial(g, x, y, 3, [[0, "#d8d8d8"], [1, "#444"]], x - 1, y - 1); g.fill(); }
  g.restore();
  TM_textura(d, { escala: 34, amp: 9, semilla: 21, oct: 3 });
  imagenes.loma = d;

  // ---------- la misma loma de noche: azulada, con la ventana y el farol prendidos ----------
  const n = T.lienzo(), gg = T.g(n);
  gg.drawImage(d, 0, 0);
  gg.globalCompositeOperation = "multiply"; gg.fillStyle = "#5d72b4"; gg.fillRect(0, 0, 450, 450);
  gg.globalCompositeOperation = "destination-in"; gg.drawImage(d, 0, 0);
  gg.globalCompositeOperation = "source-atop";
  // ventana encendida y luz que tira
  T.disco(gg, V.x, V.y, V.r); gg.fillStyle = T.radial(gg, V.x, V.y, V.r, [[0, "#fff2b0"], [0.7, "#ffc85a"], [1, "#e0902c"]]); gg.fill();
  gg.strokeStyle = "#5a3a18"; gg.lineWidth = 3; gg.beginPath(); gg.moveTo(V.x - V.r, V.y); gg.lineTo(V.x + V.r, V.y); gg.moveTo(V.x, V.y - V.r); gg.lineTo(V.x, V.y + V.r); gg.stroke();
  gg.globalCompositeOperation = "lighter";
  const luzSobreLoma = (x, y, r, a) => { const t = T.lienzo(), g2 = T.g(t); g2.fillStyle = T.radial(g2, x, y, r, [[0, `rgba(255,170,70,${a})`], [0.5, `rgba(255,140,50,${a * 0.4})`], [1, "rgba(255,120,40,0)"]]); g2.fillRect(0, 0, 450, 450); g2.globalCompositeOperation = "destination-in"; g2.drawImage(d, 0, 0); gg.drawImage(t, 0, 0); };
  luzSobreLoma(V.x, V.y + 6, 80, 0.55); luzSobreLoma(L.x, L.y + 6, 105, 0.5);
  gg.globalCompositeOperation = "source-over";
  gg.fillStyle = "#ffe9a0"; gg.fillRect(L.x - 5, L.y - 11, 10, 19);
  imagenes.loma_n = n;
  // halo del farol (parpadea) y luciérnaga
  imagenes.halo = TM_halo(120, [[0, "rgba(255,225,150,.95)"], [0.12, "rgba(255,190,90,.6)"], [0.45, "rgba(255,150,50,.18)"], [1, "rgba(255,130,40,0)"]]);
  imagenes.bicho = TM_halo(16, [[0, "rgba(240,255,160,1)"], [0.3, "rgba(200,255,90,.7)"], [1, "rgba(160,255,60,0)"]]);
  imagenes.humo = TM_halo(44, [[0, "rgba(245,245,245,.85)"], [0.5, "rgba(225,225,230,.5)"], [1, "rgba(220,220,225,0)"]]);

  // ---------- clima ----------
  const nv = T.lienzo(), gv = T.g(nv);
  gv.save(); T.disco(gv, C, C, 225); gv.clip();
  gv.lineCap = "round"; gv.shadowColor = "rgba(255,255,255,.9)"; gv.shadowBlur = 5;
  gv.strokeStyle = "#f6fbff"; gv.lineWidth = 13; gv.beginPath(); gv.moveTo(-10, 224); gv.quadraticCurveTo(60, 128, 190, 114); gv.quadraticCurveTo(330, 102, 460, 198); gv.stroke();
  gv.lineWidth = 6; gv.beginPath(); gv.arc(P.x, P.y, P.r + 12, T.rad(-150), T.rad(-30)); gv.stroke();
  gv.beginPath(); gv.arc(V.x, V.y, V.r + 7, T.rad(-145), T.rad(-35)); gv.stroke();
  gv.beginPath(); gv.moveTo(K.x + 6, K.y); gv.lineTo(K.x + K.w - 6, K.y); gv.stroke();
  gv.fillStyle = "#f6fbff"; gv.fillRect(HX - 13, HY - 44, 26, 5);
  for (const [dx, dy, r] of [[-22, -62, 15], [18, -62, 16], [-2, -86, 18]]) { gv.beginPath(); gv.ellipse(AX + dx, AY + dy, r, r * 0.5, 0, 0, 7); gv.fill(); }
  gv.shadowBlur = 0; const azn = T.azar(44);
  for (let i = 0; i < 70; i++) { const x = azn() * 450, y = 300 + azn() * 150; gv.fillStyle = `rgba(255,255,255,${0.25 + azn() * 0.4})`; gv.beginPath(); gv.ellipse(x, y, 8 + azn() * 16, 2 + azn() * 3, 0, 0, 7); gv.fill(); }
  gv.restore();
  imagenes.nevado = nv;
  const gris = T.lienzo(), ggr = T.g(gris); T.disco(ggr, C, C, 225); ggr.fillStyle = "rgba(40,55,80,.3)"; ggr.fill(); imagenes.gris = gris;
  const ry = T.lienzo(), gry = T.g(ry); T.disco(gry, C, C, 225); gry.fillStyle = T.lineal(gry, 0, 0, 0, 450, [[0, "rgba(235,240,255,.95)"], [1, "rgba(200,215,255,.35)"]]); gry.fill(); imagenes.rayo = ry;
  const nb = T.lienzo(), gnb = T.g(nb); T.disco(gnb, C, C, 225); gnb.fillStyle = T.lineal(gnb, 0, 60, 0, 330, [[0, "rgba(225,230,235,.85)"], [0.6, "rgba(225,230,235,.6)"], [1, "rgba(225,230,235,.15)"]]); gnb.fill(); imagenes.niebla = nb;

  // ---------- ambiente ----------
  const am = T.lienzo(), ga = T.g(am);
  ga.strokeStyle = "#2f6a3a"; ga.lineWidth = 2; T.disco(ga, P.x, P.y, P.r); ga.stroke(); ga.strokeStyle = "#5a4a2a"; T.disco(ga, P.x, P.y, P.r + 12); ga.stroke();
  ga.strokeStyle = "#2f5a2a"; ga.lineWidth = 1.5; ga.beginPath(); ga.moveTo(20, 196); ga.quadraticCurveTo(80, 124, 190, 108); ga.quadraticCurveTo(320, 97, 432, 170); ga.stroke();
  T.disco(ga, P.x, P.y, 6); ga.fillStyle = "#b08a3a"; ga.fill();
  imagenes.amb = am;

  // ---------- partes ----------
  const SOL = T.luz.SOL, LUNA = T.luz.LUNA, pi = 3.14159;
  const humo = (k) => { const c = T.anim.ciclo(6, k / 3); return T.xml.imagen("humo" + k, "humo", { x: HX - 22, y: HY - 70, w: 44, h: 44, alpha: 0,
    extra: T.xml.transform("y", `${HY - 62} - (${c}) * 74`) + T.xml.transform("x", `${HX - 22} + (${c}) * 26 + 5 * ${T.anim.onda(3, k / 3)}`)
      + T.xml.transform("alpha", `sin((${c}) * ${pi}) * 215`) + T.xml.transform("scaleX", `0.45 + (${c}) * 0.95`) + T.xml.transform("scaleY", `0.45 + (${c}) * 0.95`) }); };
  const bicho = (k, x, y) => T.xml.imagen("bicho" + k, "bicho", { x, y, w: 16, h: 16,
    extra: T.xml.transform("x", `${x} + 16 * ${T.anim.onda(10, k * 0.23)}`) + T.xml.transform("y", `${y} + 9 * ${T.anim.onda(6, k * 0.37)}`) + T.xml.transform("alpha", `clamp(110 + 150 * ${T.anim.onda(3, k * 0.31)}, 0, 255)`) });
  const hora = T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const sombra = (s) => `<Shadow color="#B0000000" offsetX="2" offsetY="2" radius="3">${s}</Shadow>`;
  const partes = [
    T.xml.imagen("cielo", "cielo"),
    T.luz.capaNoche("noche_cielo", [T.xml.imagen("cielo_n", "cielo_n"), T.xml.imagen("titilan", "titilan", { extra: T.xml.transform("alpha", `clamp(140 + 115 * ${T.anim.onda(4)}, 0, 255)`) })]),
    T.xml.imagen("crepusculo", "crepusculo", { alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo(230)) }),
    T.xml.imagen("sol", "sol", { x: 0, y: 0, w: 110, h: 110, extra: T.xml.transform("x", `-5 + ${SOL} * 350`) + T.xml.transform("y", `120 - 135 * sin(${SOL} * ${pi})`) + T.xml.transform("alpha", T.luz.dia()) }),
    T.xml.imagen("luna", "luna", { x: 0, y: 0, w: 90, h: 90, alpha: 0, extra: T.xml.transform("x", `5 + ${LUNA} * 350`) + T.xml.transform("y", `125 - 125 * sin(${LUNA} * ${pi})`) + T.xml.transform("alpha", T.luz.noche()) }),
    T.luz.capaDia("nubes_g", [T.xml.cinta("nubes", "nubes", { x: -450, y: 0, w: 900, h: 200, dx: 450, ciclo: T.anim.ciclo(60) })]),
    T.clima.capa("encapotado_g", [2, T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE, T.clima.NIEBLA], [T.xml.imagen("encapotado", "encapotado"), T.xml.cinta("nubarrones", "nubarrones", { x: -450, y: 0, w: 900, h: 200, dx: 450, ciclo: T.anim.ciclo(30) })], 235),
    // parcialmente nublado o ventoso: pasan nubes grises pero se sigue viendo el cielo
    T.clima.capa("parcial_g", [14, 15], [T.xml.cinta("nubes_grises", "nubarrones", { x: -450, y: 0, w: 900, h: 200, dx: 450, ciclo: T.anim.ciclo(30) })], 150),
    humo(0), humo(1), humo(2),
    T.xml.imagen("loma", "loma"),
    T.luz.capaNoche("noche_loma", [T.xml.imagen("loma_n", "loma_n"),
      T.xml.imagen("halo", "halo", { x: L.x - 60, y: L.y - 62, w: 120, h: 120, extra: T.xml.transform("alpha", `clamp(205 + 30 * ${T.anim.onda(1)} + 20 * ${T.anim.onda(3, 0.2)}, 0, 255)`) }),
      bicho(0, 60, 250), bicho(1, 300, 310), bicho(2, 384, 200), bicho(3, 170, 150), bicho(4, 40, 330)]),
    T.clima.capa("nevado_g", [T.clima.NIEVE], [T.xml.imagen("nevado", "nevado")]),
    T.clima.capa("gris_g", [T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE], [T.xml.imagen("gris", "gris")]),
    T.clima.capa("niebla_g", [T.clima.NIEBLA], [T.xml.imagen("niebla", "niebla")]),
    ...TM_precipitacion(imagenes),
    // relámpago: dos destellos seguidos cada 10 segundos
    T.clima.capa("tormenta_g", [T.clima.TORMENTA], [T.xml.imagen("rayo", "rayo", { alpha: 0, extra: T.xml.transform("alpha", `clamp(1 - abs(${T.anim.ciclo(10)} - 0.40) * 70, 0, 1) * 190 + clamp(1 - abs(${T.anim.ciclo(10)} - 0.44) * 90, 0, 1) * 120`) })]),
    T.xml.texto("hora", K.x, K.y - 3, K.w, 54, sombra(hora), { fuente: "letra", tam: 48, color: "#FFF1C8" }),
    T.xml.texto("fecha", K.x + 14, K.y + 51, 110, 20, T.xml.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), { fuente: "letra", tam: 14, color: "#E8C98A", alinear: "START" }),
    T.xml.texto("temp", K.x + K.w - 124, K.y + 51, 110, 20, T.xml.plantilla("%d°", ["[WEATHER.TEMPERATURE]"]), { fuente: "letra", tam: 14, color: "#E8C98A", alinear: "END",
      extra: T.xml.transform("alpha", "[WEATHER.IS_AVAILABLE] ? 255 : 0") }),
  ];
  const ambiente = [T.xml.imagen("amb", "amb"), T.xml.texto("hora_amb", K.x, K.y - 3, K.w, 54, hora, { fuente: "letra", tam: 48, color: "#C9B88A" })];
  return {
    ficha: { nombre: "Comarca", descripcion: "Una casita bajo la loma con su puerta redonda verde. El sol y la luna cruzan el cielo según la hora, sale humo de la chimenea y pasan nubes; de noche se prenden el farol y la ventana y vuelan luciérnagas. Si llueve, llueve; si nieva, la loma amanece blanca.", estilo: "Animada", acento: "#4FAE5C" },
    tipo: "DIGITAL", comentario: "Paisaje ilustrado por capas: cielo de día/noche por la hora, sol y luna con recorrido, humo y luciérnagas por cuenta, y capas de clima (nublado, lluvia, nieve, niebla). Letra: MedievalSharp (OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "medieval.ttf", texto: "0123456789:° .ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ" } },
  };
});
