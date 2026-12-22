// Cataratas: saltos de agua en la selva colorada. El agua cae sin parar y crece cuando llueve; con sol aparece el
// arcoíris, de noche la luna los platea, y cada tanto cruza un tucán.
T.cara("catarata", () => {
  const imagenes = {}, X = T.xml;
  const cielo = (p) => { const c = T.lienzo(8, 130), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 130, p); g.fillRect(0, 0, 8, 130); return c; };
  imagenes.dia = cielo([[0, "#2f86c9"], [0.6, "#8fcdea"], [1, "#e2f3f0"]]); imagenes.ocaso = cielo([[0, "#3a2560"], [0.4, "#a8436f"], [0.75, "#ff8a5a"], [1, "#ffd890"]]);
  const no = T.lienzo(450, 260), gn = T.g(no); gn.fillStyle = T.lineal(gn, 0, 0, 0, 260, [[0, "#030818"], [1, "#17385a"]]); gn.fillRect(0, 0, 450, 260); CL_P.estrellas(gn, 0, 0, 450, 200, 220, 5); imagenes.noche = no;
  imagenes.sol = CL_P.sol(120); imagenes.luna = CL_P.luna(100);
  imagenes.nubes = CL_P.cintaNubes(450, 120, [[60, 60, 22, { semilla: 4, alfa: 0.9 }], [230, 80, 16, { semilla: 6, alfa: 0.85 }], [370, 48, 24, { semilla: 9, alfa: 0.9 }]]);
  // ---------- agua: hebras verticales que se repiten cada 200 px ----------
  const agua = (w, H, sem, n = 1) => { const c = T.lienzo(w, H * 2), g = T.g(c), az = T.azar(sem); g.fillStyle = T.lineal(g, 0, 0, w, 0, [[0, "#b9d9e2"], [0.3, "#eef8fa"], [0.6, "#d5eaf0"], [1, "#a3c9d6"]]); g.fillRect(0, 0, w, H * 2);
    for (let i = 0; i < w * 3.2 * n; i++) { const x = az() * w, y = az() * H, l = 20 + az() * 80, cl = az(), a = 0.12 + az() * 0.4; for (const o of [-H, 0, H]) { const gr = T.lineal(g, 0, y + o, 0, y + o + l, [[0, "rgba(255,255,255,0)"], [0.5, cl < 0.62 ? `rgba(255,255,255,${a})` : `rgba(70,130,150,${a * 0.7})`], [1, "rgba(255,255,255,0)"]]); g.strokeStyle = gr; g.lineWidth = 0.8 + az() * 2; g.beginPath(); g.moveTo(x, y + o); g.lineTo(x + 0.5, y + o + l); g.stroke(); } } return c; };
  imagenes.agua = agua(300, 200, 3);
  // ---------- frente: barranca con los saltos calados ----------
  // saltos: [x0, x1, arriba, abajo]
  const S = [[22, 66, 188, 330], [84, 122, 184, 330], [142, 232, 178, 330], [244, 316, 176, 330], [336, 368, 184, 330], [388, 430, 188, 330]];
  const c = T.lienzo(), g = T.g(c), az = T.azar(33);
  const borde = (x) => 178 + Math.abs(x - 225) ** 1.6 * 0.002 + Math.sin(x * 0.09) * 3;
  g.beginPath(); g.moveTo(-5, 460); for (let x = -5; x <= 455; x += 3) g.lineTo(x, borde(x)); g.lineTo(455, 460); g.closePath(); g.fillStyle = T.lineal(g, 0, 170, 0, 340, [[0, "#8d4a2c"], [0.4, "#6b3220"], [1, "#2c1614"]]); g.fill();
  g.save(); g.clip(); for (let i = 0; i < 520; i++) { const x = az() * 450, y = 180 + az() * 160, w = 8 + az() * 26, h = 3 + az() * 9; T.caja(g, x, y, w, h, 2); g.fillStyle = az() < 0.45 ? `rgba(214,128,80,${az() * 0.35})` : `rgba(20,6,6,${az() * 0.4})`; g.fill(); }
  for (let y = 190; y < 340; y += 17) { g.strokeStyle = "rgba(15,4,4,.4)"; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= 450; x += 6) g[x ? "lineTo" : "moveTo"](x, y + Math.sin(x * 0.05 + y) * 4); g.stroke(); } g.restore();
  const mata = (k, x, y, s, tonos) => { for (let i = 0; i < 20; i++) { const a = az() * 6.28, d = Math.sqrt(az()) * s, px = x + Math.cos(a) * d * 1.25, py = y + Math.sin(a) * d * 0.7; k.fillStyle = tonos[Math.min(3, Math.floor((py - y + s * 0.7) / (s * 1.4) * 3 + az()))] || tonos[3]; T.disco(k, px, py, s * (0.16 + az() * 0.17)); k.fill(); } };
  const VERDE = ["#8cc152", "#4f9440", "#2f6d35", "#17412a"], VERDE2 = ["#a5cf5c", "#5da048", "#2c6a34", "#103322"];
  for (let x = -4; x < 456; x += 9) mata(g, x, borde(x) - 3 - az() * 4, 11 + az() * 5, VERDE);
  // palmeras en el borde
  const palmera = (k, x, y, h, s) => { k.strokeStyle = "#5b4028"; k.lineWidth = 3.4 * s; k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo(x + 5 * s, y - h * 0.5, x + 2, y - h); k.stroke(); for (let i = 0; i < 11; i++) { const a = -Math.PI + (i / 10) * Math.PI + (az() - 0.5) * 0.2, l = (24 + az() * 7) * s, ex = x + 2 + Math.cos(a) * l, ey = y - h + Math.sin(a) * l * 0.55 + l * 0.42; for (let t = 0.1; t <= 1; t += 0.08) { const u = 1 - t, qx = u * u * (x + 2) + 2 * u * t * (x + 2 + Math.cos(a) * l * 0.6) + t * t * ex, qy = u * u * (y - h) + 2 * u * t * (y - h + Math.sin(a) * l * 0.75 - 4) + t * t * ey; k.strokeStyle = i % 2 ? "#2f6d35" : "#5da048"; k.lineWidth = 1.5 * s; k.beginPath(); k.moveTo(qx - 1, qy); k.lineTo(qx + Math.cos(a) * 3 - 2, qy + 7 * s); k.moveTo(qx + 1, qy); k.lineTo(qx + Math.cos(a) * 3 + 3, qy + 6 * s); k.stroke(); } } };
  palmera(g, 60, 192, 50, 1); palmera(g, 84, 190, 34, 0.8); palmera(g, 392, 190, 56, 1); palmera(g, 430, 200, 40, 0.85); palmera(g, 358, 186, 32, 0.7);
  // calado de los saltos
  g.save(); g.globalCompositeOperation = "destination-out"; for (const [x0, x1, y0, y1] of S) { g.beginPath(); g.moveTo(x0, y1 + 20); for (let y = y1; y >= y0 + 8; y -= 6) g.lineTo(x0 + Math.sin(y * 0.05 + x0) * 2.6 - (y - y0) * 0.02, y); g.quadraticCurveTo((x0 + x1) / 2, y0 - 7, x1, y0 + 8); for (let y = y0 + 8; y <= y1; y += 6) g.lineTo(x1 + Math.sin(y * 0.045 + x1) * 2.6 + (y - y0) * 0.02, y); g.lineTo(x1, y1 + 20); g.closePath(); g.fill(); } g.restore();
  // piedras que parten el agua
  const piedra = (x, y, w, h) => { g.beginPath(); g.moveTo(x - w, y + h); for (let i = 0; i <= 8; i++) { const t = i / 8; g.lineTo(x - w + 2 * w * t, y + h - Math.sin(Math.PI * t) ** 0.55 * h * (1.5 + az() * 0.5)); } g.lineTo(x + w, y + h); g.closePath(); g.fillStyle = T.lineal(g, x - w, y - h, x + w, y + h, [[0, "#9a5a3a"], [0.5, "#5b2e20"], [1, "#24110f"]]); g.fill();
    g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 2.2; g.lineCap = "round"; g.beginPath(); g.moveTo(x - w - 1, y + h); g.quadraticCurveTo(x, y - h * 1.5, x + w + 1, y + h); g.stroke(); };
  for (const [x0, x1, y0] of S) { // costados en sombra y labio de espuma
    for (const [xa, xb] of [[x0 - 5, x0 + 10], [x1 + 5, x1 - 10]]) { g.fillStyle = T.lineal(g, xa, 0, xb, 0, [[0, "rgba(20,60,80,.75)"], [1, "rgba(20,60,80,0)"]]); g.save(); g.globalCompositeOperation = "destination-over"; g.fillRect(Math.min(xa, xb), y0, 15, 150); g.restore(); }
    g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + 2, y0 + 8); g.quadraticCurveTo((x0 + x1) / 2, y0 - 6, x1 - 2, y0 + 8); g.stroke(); }
  for (const [x, y, w, h] of [[166, 296, 15, 9], [206, 306, 18, 9], [262, 300, 16, 10], [298, 309, 14, 7], [40, 308, 12, 7], [104, 306, 12, 8], [352, 307, 11, 7], [408, 308, 13, 7]]) piedra(x, y, w, h);
  // vapor al pie (dentro del dibujo quieto: más abajo se anima)
  imagenes.barranca = c;
  // río y selva de adelante
  const r = T.lienzo(), k = T.g(r); k.fillStyle = T.lineal(k, 0, 306, 0, 450, [[0, "#d9ebe6"], [0.2, "#8fbfb6"], [0.6, "#3f8078"], [1, "#143c3a"]]); k.beginPath(); k.moveTo(-5, 316); k.quadraticCurveTo(225, 300, 455, 316); k.lineTo(455, 455); k.lineTo(-5, 455); k.fill();
  for (let i = 0; i < 240; i++) { const y = 318 + az() ** 1.4 * 120, x = az() * 450, l = 6 + (y - 310) * 0.22 * az(); k.strokeStyle = `rgba(245,255,252,${0.12 + az() * 0.4})`; k.lineWidth = 1 + az(); k.beginPath(); k.moveTo(x - l, y); k.quadraticCurveTo(x, y - 2, x + l, y); k.stroke(); }
  imagenes.rio = r;
  const s = T.lienzo(450, 150), ks = T.g(s); ks.translate(0, -300);
  for (const inv of [0, 1]) { ks.save(); if (inv) { ks.translate(450, 0); ks.scale(-1, 1); } for (let i = 0; i < 46; i++) { const u = az(), x = -8 + u * 150, y = 400 - (1 - u) * 60 + az() * 46; mata(ks, x, y, 13 + az() * 9, VERDE2); }
    for (let i = 0; i < 9; i++) { const x = 6 + i * 15, y = 372 + i * 5.4, a = -1.9 + az() * 1.1; ks.save(); ks.translate(x, y); ks.rotate(a); ks.beginPath(); ks.moveTo(0, 0); ks.bezierCurveTo(14, -13, 34, -9, 44, 0); ks.bezierCurveTo(34, 9, 14, 13, 0, 0); ks.fillStyle = T.lineal(ks, 0, -10, 0, 10, [[0, "#9ad05a"], [0.5, "#3f8a3c"], [1, "#1a4f2c"]]); ks.fill(); ks.strokeStyle = "rgba(230,255,190,.5)"; ks.lineWidth = 1; ks.beginPath(); ks.moveTo(2, 0); ks.lineTo(42, 0); ks.stroke(); ks.restore(); }
    for (const [x, y] of [[40, 366], [72, 384], [24, 396]]) { for (let q = 0; q < 5; q++) { const [px, py] = T.pol(5, q * 72, x, y); ks.fillStyle = "#ff5a4a"; T.disco(ks, px, py, 4); ks.fill(); } ks.fillStyle = "#ffd257"; T.disco(ks, x, y, 2.6); ks.fill(); } ks.restore(); }
  imagenes.selva = s;
  // ---------- bruma, arcoíris y tucán ----------
  const br = T.lienzo(450, 50), kb = T.g(br); for (let i = 0; i < 60; i++) { const x = az() * 225, y = 27 + az() * 9, q = 7 + az() * 11, a = 0.1 + az() * 0.12; for (const o of [-225, 0, 225, 450]) { kb.fillStyle = T.radial(kb, x + o, y, q, [[0, `rgba(255,255,255,${a * 1.7})`], [1, "rgba(255,255,255,0)"]]); T.disco(kb, x + o, y, q); kb.fill(); } } imagenes.bruma = br;
  const ar = T.lienzo(170, 100), ka = T.g(ar); const COL = ["255,70,70", "255,150,50", "255,232,80", "90,220,110", "70,170,255", "150,95,235"]; ka.filter = "blur(1.1px)"; COL.forEach((v, i) => { ka.strokeStyle = `rgba(${v},.62)`; ka.lineWidth = 3.1; ka.beginPath(); ka.arc(85, 96, 80 - i * 2.8, Math.PI, 0); ka.stroke(); }); ka.filter = "none"; ka.globalCompositeOperation = "destination-in"; ka.fillStyle = T.lineal(ka, 0, 0, 0, 100, [[0, "#000"], [0.6, "rgba(0,0,0,.8)"], [1, "rgba(0,0,0,0)"]]); ka.fillRect(0, 0, 170, 100); imagenes.arco = ar;
  const tucan = (ala) => { const t = T.lienzo(70, 44), q = T.g(t); q.fillStyle = "#16161c"; q.beginPath(); q.moveTo(4, 24); q.quadraticCurveTo(24, 14, 44, 19); q.quadraticCurveTo(50, 24, 43, 28); q.quadraticCurveTo(24, 33, 4, 24); q.fill(); q.fillStyle = "#fff6e0"; q.beginPath(); q.ellipse(44, 24, 5, 4.6, 0, 0, 7); q.fill(); q.fillStyle = T.lineal(q, 0, 17, 0, 27, [[0, "#ffb32c"], [1, "#e8641c"]]); q.beginPath(); q.moveTo(47, 18); q.quadraticCurveTo(62, 15, 67, 24); q.quadraticCurveTo(58, 24, 48, 27); q.fill(); q.fillStyle = "#16161c"; T.disco(q, 66, 23, 1.8); q.fill(); q.fillStyle = "#3aa0d8"; T.disco(q, 45, 21, 2); q.fill(); q.fillStyle = "#000"; T.disco(q, 45, 21, 1); q.fill(); q.fillStyle = "#26262e"; q.beginPath(); q.moveTo(36, 22); q.quadraticCurveTo(26, 22 + ala * 0.6, 14, 22 + ala); q.quadraticCurveTo(16, 24, 20, 25); q.closePath(); q.fill(); return t; };
  imagenes.tucan0 = tucan(-20); imagenes.tucan1 = tucan(-4); imagenes.tucan2 = tucan(17); imagenes.tucan3 = tucan(-4);
  const tinte = (p) => { const t = T.lienzo(4, 150), q = T.g(t); q.fillStyle = T.lineal(q, 0, 0, 0, 150, p); q.fillRect(0, 0, 4, 150); return t; };
  // la noche se pinta con la forma de la tierra para no tapar el cielo
  const nocheT = T.lienzo(), kt = T.g(nocheT); kt.drawImage(c, 0, 0); for (const [x0, x1, y0] of S) { kt.fillStyle = "#000"; kt.fillRect(x0 - 5, y0 + 6, x1 - x0 + 10, 150); } kt.fillRect(0, 312, 450, 140);
  imagenes.tierra_noche = CL_P.mitad(CL_P.silueta(nocheT, "#04102a", 0.66)); imagenes.tierra_ocaso = CL_P.mitad(CL_P.silueta(nocheT, "#c04a3a", 0.26));
  imagenes.selva_noche = CL_P.mitad(CL_P.silueta(s, "#04102a", 0.62));
  imagenes.lluvia = CL_P.lluvia(450, 450, 200, { semilla: 6, largo: 24, incl: 4, alfa: 0.5 });
  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#5f8a52"; ga.lineWidth = 1.5; ga.beginPath(); for (let x = 20; x <= 430; x += 4) ga[x > 20 ? "lineTo" : "moveTo"](x, borde(x) - 6 + Math.sin(x * 0.6) * 2.5); ga.stroke();
  for (const [x0, x1, y0, y1] of S) for (let x = x0 + 4; x < x1; x += 8) { const l = y1 - y0, d = az() * 20; ga.strokeStyle = "rgba(150,195,215,.6)"; ga.lineWidth = 1.1; ga.beginPath(); ga.moveTo(x, y0 + 6 + d); ga.lineTo(x, y0 + l * (0.7 + az() * 0.3)); ga.stroke(); }
  for (const y of [330, 342, 356]) { ga.strokeStyle = "rgba(90,150,150,.5)"; ga.beginPath(); for (let x = 60 + (y - 330); x < 390 - (y - 330); x += 4) ga[x > 60 + (y - 330) ? "lineTo" : "moveTo"](x, y + Math.sin(x * 0.09 + y) * 2); ga.stroke(); } imagenes.amb = a;

  const llueve = [T.clima.LLUVIA, T.clima.TORMENTA], mal = [2, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA], enC = { x: 0, y: 0, w: 450, h: 178 };
  const cae = (n, x, y, w, p, al) => X.imagen(n, "agua", { x, y: y - 200, w, h: 400, alpha: al, extra: X.transform("y", `${y - 200} + (${T.anim.ciclo(p)}) * 200`) });
  const bruma = (n, y, h, p, f, al) => X.imagen(n, "bruma", { x: -450, y, w: 900, h, extra: X.transform("x", `-450 + (${T.anim.ciclo(p, f)}) * 450`) + X.transform("alpha", `${al} + ${T.anim.onda(6, f)} * 25 + (${T.clima.es(llueve)} ? 60 : 0) - (1 - ${T.luz.DIA}) * 90`) });
  const partes = [
    // el agua va primero: el cielo le tapa lo que sobra arriba, el río lo de abajo, y se ve sólo por los calados
    cae("agua1", 0, 172, 226, 2), cae("agua2", 224, 172, 226, 2),
    T.clima.capa("crecida", llueve, [cae("agua3", 0, 172, 226, 1, 190), cae("agua4", 224, 172, 226, 1, 190)]),
    X.imagen("dia", "dia", enC), X.imagen("ocaso", "ocaso", { ...enC, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }), X.imagen("noche", "noche", { ...enC, alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    CL_P.astro("sol", "sol", 120, { x0: 30, x1: 420, base: 150, alto: 112, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }), CL_P.astro("luna", "luna", 100, { x0: 30, x1: 420, base: 150, alto: 112, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    X.grupo("nubes_g", [X.cinta("nubes", "nubes", { x: -450, y: 40, w: 900, h: 120, dx: 450, ciclo: T.anim.cicloLento(3) })], { extra: X.transform("alpha", `225 - (1 - ${T.luz.DIA}) * 180`) }),
    T.clima.capa("cubierto", mal, [`<PartDraw name="gris" x="0" y="0" width="450" height="178"><Rectangle x="0" y="0" width="450" height="178"><Fill color="#C8697684"/></Rectangle></PartDraw>`]),
    X.grupo("cn", [T.clima.capa("cubierto_n", mal, [`<PartDraw name="negro" x="0" y="0" width="450" height="178"><Rectangle x="0" y="0" width="450" height="178"><Fill color="#B0060B1A"/></Rectangle></PartDraw>`])], { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    `<PartDraw name="rayo" x="0" y="0" width="450" height="178" alpha="0"><Rectangle x="0" y="0" width="450" height="178"><Fill color="#EAF1FF"/></Rectangle>${X.transform("alpha", CL_P.relampago(210))}</PartDraw>`,
    X.imagen("barranca", "barranca"), X.imagen("rio", "rio"),
    X.imagen("tierra_ocaso", "tierra_ocaso", { alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }),
    X.grupo("arco_g", [X.imagen("arco", "arco", { x: 84, y: 196, w: 282, h: 158, extra: X.transform("alpha", `${T.clima.es(mal, T.clima.NIEBLA)} ? 0 : 200 + ${T.anim.onda(10)} * 45`) })], { extra: X.transform("alpha", T.luz.dia()) }),
    X.imagen("tierra_noche", "tierra_noche", { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    bruma("bruma1", 262, 100, 30, 0, 190), bruma("bruma2", 286, 80, 20, 0.4, 170),
    X.imagen("selva", "selva", { x: 0, y: 300, w: 450, h: 150, extra: X.gyro(0.12, 0.06) }),
X.imagen("selva_noche", "selva_noche", { x: 0, y: 300, w: 450, h: 150, alpha: 0, extra: X.transform("alpha", T.luz.noche()) + X.gyro(0.12, 0.06) }),
    X.grupo("tucan_g", X.cuadros("tucan", "tucan", 4, 0, 0, 70, 44, 8), { x: -80, y: 150, width: 70, height: 44, extra: X.transform("x", `-80 + clamp((${T.anim.ciclo(30)}) * 4, 0, 1) * 560`) + X.transform("y", `150 + ${T.anim.onda(4)} * 7`) + X.transform("alpha", T.luz.dia()) }),
    T.clima.capa("lluvia_g", llueve, [X.cinta("lluvia", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
    ...CL_P.hora("hora", 75, 40, 300, 100, { fuente: "letra", tam: 88, alfaSombra: 130, dy: 3 }),
    ...CL_P.rotulo("clima", 100, 398, 250, 24, CL_P.TEMP_Y_ESTADO(), { fuente: "SYNC_TO_DEVICE", tam: 16, alfaSombra: 220, si: CL_P.HAY_CLIMA }),
  ];
  return {
    ficha: { nombre: "Cataratas", descripcion: "Saltos de agua en la selva colorada que caen sin parar. Con sol aparece el arcoíris y cada tanto cruza un tucán; cuando llueve de verdad el río crece, y de noche todo queda bajo la luna.", estilo: "Animada", acento: "#4F9D88" },
    tipo: "DIGITAL", comentario: "Agua en cinta por los calados de la barranca; arcoíris con sol y crecida con lluvia.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("hora_amb", 75, 40, 300, 100, X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 88, color: "#C6DAD6" })]),
    fuentes: { letra: { archivo: "outfit300.ttf", texto: "0123456789:" } },
  };
});
