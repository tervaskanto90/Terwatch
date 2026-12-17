// Todo bien: un cuarto en llamas y un perro de sombrero que toma su café como si nada. Las llamas bailan y crecen
// cuando baja la batería, el humo corre por el techo y por la ventana se ve el tiempo de afuera.
T.cara("todobien", () => {
  const C = T.C, imagenes = {};
  const TINTA = "#2a1408";
  const V = { x: 322, y: 148, w: 80, h: 84 };   // la ventana

  // ---------- el perro, la mesa y el café (también en líneas, para el modo ambiente) ----------
  const perro = (g, lineas) => {
    const col = (c) => (lineas ? "#000000" : c), borde = lineas ? "#8a6a2c" : TINTA, ancho = lineas ? 2 : 3;
    const fig = (camino, relleno, o = {}) => MM_figura(g, camino, col(relleno), { borde, ancho, ...o });
    if (!lineas) {
      // respaldo y patas de la silla
      fig(() => T.caja(g, 216, 236, 84, 120, 10), T.lineal(g, 216, 236, 300, 356, [[0, "#a4562a"], [1, "#6e3216"]]));
      fig(() => T.caja(g, 226, 248, 64, 40, 6), "#8a4420", { ancho: 2 });
      fig(() => T.caja(g, 206, 356, 104, 13, 4), "#8a4420");
      fig(() => T.caja(g, 212, 369, 9, 62, 2), "#6e3216"); fig(() => T.caja(g, 295, 369, 9, 62, 2), "#6e3216");
    }
    // torso
    fig(() => { g.beginPath(); g.moveTo(216, 330); g.bezierCurveTo(206, 280, 226, 258, 256, 258); g.bezierCurveTo(288, 258, 306, 282, 298, 330); g.closePath(); },
      T.lineal(g, 210, 258, 300, 330, [[0, "#fff8ea"], [1, "#e6d3b0"]]));
    if (!lineas) { g.save(); g.beginPath(); g.moveTo(216, 330); g.bezierCurveTo(206, 280, 226, 258, 256, 258); g.bezierCurveTo(288, 258, 306, 282, 298, 330); g.closePath(); g.clip();
      MM_ovalo(g, 290, 300, 20, 26, 0.3); g.fillStyle = "#b5682c"; g.fill(); g.restore(); }
    // oreja de atrás (asoma detrás de la cabeza)
    fig(() => { g.beginPath(); g.moveTo(230, 196); g.bezierCurveTo(206, 192, 198, 222, 208, 246); g.bezierCurveTo(218, 244, 226, 226, 232, 208); g.closePath(); }, "#7c3f18");
    // cabeza
    fig(() => { g.beginPath(); g.moveTo(214, 226); g.bezierCurveTo(214, 190, 300, 186, 302, 228); g.bezierCurveTo(304, 262, 276, 274, 252, 274); g.bezierCurveTo(226, 274, 214, 258, 214, 226); g.closePath(); },
      T.radial(g, 256, 232, 60, [[0, "#fffaf0"], [1, "#ecdcbc"]], 240, 212));
    // mancha del ojo
    if (!lineas) { g.save(); g.beginPath(); g.moveTo(214, 226); g.bezierCurveTo(214, 190, 300, 186, 302, 228); g.bezierCurveTo(304, 262, 276, 274, 252, 274); g.bezierCurveTo(226, 274, 214, 258, 214, 226); g.closePath(); g.clip();
      MM_ovalo(g, 280, 214, 22, 24, 0.2); g.fillStyle = "#b5682c"; g.fill(); g.restore(); }
    // hocico
    fig(() => { g.beginPath(); g.moveTo(232, 236); g.bezierCurveTo(206, 228, 190, 240, 194, 254); g.bezierCurveTo(198, 270, 230, 274, 248, 262); g.bezierCurveTo(256, 254, 250, 240, 232, 236); g.closePath(); }, "#fffdf6");
    fig(() => MM_ovalo(g, 199, 242, 9, 7, -0.2), lineas ? "#8a6a2c" : "#1c0e08", { ancho: lineas ? 0 : 2 });
    if (!lineas) { MM_ovalo(g, 197, 240, 3, 2, -0.2); g.fillStyle = "rgba(255,255,255,.7)"; g.fill(); }
    // sonrisa tranquila
    g.save(); g.strokeStyle = borde; g.lineWidth = lineas ? 2 : 2.6; g.lineCap = "round";
    g.beginPath(); g.moveTo(203, 258); g.bezierCurveTo(214, 268, 232, 268, 242, 256); g.stroke();
    g.beginPath(); g.moveTo(242, 256); g.quadraticCurveTo(247, 254, 248, 249); g.stroke();
    // ojos entornados
    for (const [x, y] of [[241, 222], [275, 217]]) {
      if (!lineas) { MM_ovalo(g, x, y, 8.5, 10); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 2; g.stroke();
        MM_ovalo(g, x - 2.5, y + 2, 4, 5); g.fillStyle = "#1c0e08"; g.fill(); MM_ovalo(g, x - 3.6, y, 1.4, 1.6); g.fillStyle = "#fff"; g.fill();
        g.beginPath(); g.ellipse(x, y, 8.5, 10, 0, Math.PI * 1.08, Math.PI * 1.92); g.closePath(); g.fillStyle = x > 260 ? "#c98042" : "#f1e2c4"; g.fill(); }
      g.lineWidth = lineas ? 2 : 2.4; g.beginPath(); g.moveTo(x - 9, y - 2.5); g.quadraticCurveTo(x, y - 6, x + 9, y - 2.5); g.stroke();
      g.lineWidth = 2; g.beginPath(); g.moveTo(x - 9, y - 15); g.quadraticCurveTo(x, y - 19, x + 8, y - 15); g.stroke();
    }
    g.restore();
    // oreja de adelante
    fig(() => { g.beginPath(); g.moveTo(282, 198); g.bezierCurveTo(314, 192, 328, 238, 312, 272); g.bezierCurveTo(298, 272, 288, 250, 282, 226); g.bezierCurveTo(279, 214, 278, 204, 282, 198); g.closePath(); },
      T.lineal(g, 280, 195, 320, 270, [[0, "#a85c26"], [1, "#6e3414"]]));
    // sombrero de paja, ladeado
    g.save(); g.translate(262, 194); g.rotate(-0.16); g.translate(-262, -194);
    fig(() => MM_ovalo(g, 262, 196, 44, 9), T.lineal(g, 218, 190, 306, 204, [[0, "#f7dc86"], [1, "#d3a640"]]));
    fig(() => { g.beginPath(); g.moveTo(238, 195); g.lineTo(240, 170); g.quadraticCurveTo(262, 162, 284, 170); g.lineTo(286, 195); g.quadraticCurveTo(262, 202, 238, 195); g.closePath(); },
      T.lineal(g, 238, 165, 286, 198, [[0, "#fbe9a6"], [1, "#dcb04a"]]));
    fig(() => { g.beginPath(); g.moveTo(239, 184); g.quadraticCurveTo(262, 191, 285, 184); g.lineTo(286, 195); g.quadraticCurveTo(262, 202, 238, 195); g.closePath(); }, "#c8321e", { ancho: lineas ? 2 : 2 });
    g.restore();
    // mesa
    fig(() => T.poligono(g, [[150, 320], [404, 320], [424, 338], [130, 338]]), T.lineal(g, 130, 320, 424, 338, [[0, "#b8632c"], [0.5, "#d98a44"], [1, "#9a4a1e"]]));
    fig(() => T.caja(g, 130, 338, 294, 10, 2), "#7a3614");
    if (!lineas) { fig(() => T.poligono(g, [[150, 348], [164, 348], [160, 436], [152, 436]]), "#6a2e12"); fig(() => T.poligono(g, [[390, 348], [404, 348], [402, 436], [394, 436]]), "#6a2e12"); }
    // pata apoyada y pata que sostiene la taza
    fig(() => { g.beginPath(); g.moveTo(222, 298); g.bezierCurveTo(206, 300, 196, 318, 204, 326); g.bezierCurveTo(214, 334, 236, 330, 238, 318); g.bezierCurveTo(238, 308, 232, 300, 222, 298); g.closePath(); }, "#fff8ea");
    fig(() => { g.beginPath(); g.moveTo(288, 294); g.bezierCurveTo(300, 290, 322, 300, 326, 312); g.bezierCurveTo(326, 324, 306, 328, 296, 322); g.bezierCurveTo(284, 316, 280, 300, 288, 294); g.closePath(); }, "#fff8ea");
    // taza
    fig(() => { g.beginPath(); g.arc(352, 306, 9, -Math.PI / 2, Math.PI / 2); g.arc(352, 306, 4.5, Math.PI / 2, -Math.PI / 2, true); g.closePath(); }, "#f4f1ea", { ancho: 2 });
    fig(() => { g.beginPath(); g.moveTo(318, 290); g.lineTo(350, 290); g.lineTo(347, 324); g.quadraticCurveTo(334, 329, 321, 324); g.closePath(); }, T.lineal(g, 318, 290, 350, 326, [[0, "#ffffff"], [1, "#d9d4c8"]]));
    if (!lineas) { g.fillStyle = "#c8321e"; g.fillRect(320.5, 304, 28, 6); }
    fig(() => MM_ovalo(g, 334, 290, 16, 4.5), "#4a2410", { ancho: 2 });
  };

  // ---------- el cuarto ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(31);
  g.save(); T.disco(g, C, C, 225); g.clip();
  // pared con empapelado a rayas
  g.fillStyle = T.lineal(g, 0, 0, 0, 320, [[0, "#f4dc8e"], [0.6, "#f0c768"], [1, "#e8a94a"]]); g.fillRect(0, 0, 450, 320);
  for (let x = 6; x < 450; x += 26) { g.fillStyle = "rgba(196,120,40,.16)"; g.fillRect(x, 0, 11, 270); g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(x + 11, 0, 1.2, 270); }
  for (let x = 19; x < 450; x += 26) for (let y = 10; y < 270; y += 26) { T.disco(g, x + 5.5, y, 1.6); g.fillStyle = "rgba(170,90,30,.25)"; g.fill(); }
  // zócalo de madera
  g.fillStyle = T.lineal(g, 0, 264, 0, 320, [[0, "#b9642a"], [1, "#8c4218"]]); g.fillRect(0, 264, 450, 56);
  g.fillStyle = "#d98a44"; g.fillRect(0, 264, 450, 5); g.fillStyle = TINTA; g.fillRect(0, 262.5, 450, 2.5);
  for (let x = 14; x < 450; x += 62) { g.strokeStyle = "rgba(42,20,8,.55)"; g.lineWidth = 2; T.caja(g, x, 276, 50, 34, 3); g.stroke(); g.strokeStyle = "rgba(255,200,140,.25)"; T.caja(g, x + 2, 278, 50, 34, 3); g.stroke(); }
  // piso de tablas
  g.fillStyle = T.lineal(g, 0, 320, 0, 450, [[0, "#8a4a22"], [1, "#5a2a10"]]); g.fillRect(0, 320, 450, 130);
  g.fillStyle = TINTA; g.fillRect(0, 318.5, 450, 3);
  for (let i = -8; i <= 8; i++) { g.strokeStyle = "rgba(30,12,4,.55)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(C + i * 34, 320); g.lineTo(C + i * 78, 450); g.stroke(); }
  for (let i = 0; i < 70; i++) { const y = 324 + az() * 120, x = az() * 450; g.strokeStyle = `rgba(255,190,120,${az() * 0.12})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + az() * 40, y); g.stroke(); }
  // alfombra
  MM_figura(g, () => MM_ovalo(g, 258, 428, 150, 22), T.radial(g, 258, 428, 150, [[0, "#c8321e"], [0.7, "#a4241a"], [1, "#7c1a14"]]));
  g.strokeStyle = "#f4dc8e"; g.lineWidth = 2; g.setLineDash([6, 5]); MM_ovalo(g, 258, 428, 132, 15); g.stroke(); g.setLineDash([]);
  // cuadro torcido
  g.save(); g.translate(98, 132); g.rotate(-0.09);
  MM_figura(g, () => T.caja(g, -34, -24, 68, 48, 2), T.lineal(g, -34, -24, 34, 24, [[0, "#b8742c"], [1, "#7a4216"]]));
  MM_figura(g, () => T.caja(g, -27, -17, 54, 34, 1), T.lineal(g, 0, -17, 0, 17, [[0, "#9fd4e8"], [0.6, "#d8eef2"], [0.61, "#6fa84a"], [1, "#4a7c30"]]), { ancho: 2 });
  T.disco(g, 12, -6, 6); g.fillStyle = "#ffd84a"; g.fill();
  g.restore();
  // luz del fuego desde abajo y sombra arriba
  g.fillStyle = T.radial(g, C, 470, 330, [[0, "rgba(255,120,20,.55)"], [0.5, "rgba(255,110,20,.22)"], [1, "rgba(255,110,20,0)"]]); g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.lineal(g, 0, 0, 0, 150, [[0, "rgba(60,20,10,.5)"], [1, "rgba(60,20,10,0)"]]); g.fillRect(0, 0, 450, 150);
  // ventana: agujero, marco y cortinas
  g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.fillRect(V.x, V.y, V.w, V.h); g.globalCompositeOperation = "source-over";
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 5; g.strokeRect(V.x + 2.5, V.y + 2.5, V.w - 5, V.h - 5);
  MM_figura(g, () => { g.beginPath(); g.rect(V.x - 7, V.y - 7, V.w + 14, V.h + 14); g.rect(V.x, V.y, V.w, V.h); }, null, { ancho: 0 });
  g.fillStyle = T.lineal(g, V.x, V.y, V.x + V.w, V.y + V.h, [[0, "#fff6e0"], [1, "#d8b888"]]); g.beginPath(); g.rect(V.x - 7, V.y - 7, V.w + 14, V.h + 14); g.rect(V.x, V.y, V.w, V.h); g.fill("evenodd");
  g.fillRect(V.x + V.w / 2 - 2.5, V.y, 5, V.h); g.fillRect(V.x, V.y + V.h / 2 - 2.5, V.w, 5);
  g.strokeStyle = TINTA; g.lineWidth = 2.5; g.strokeRect(V.x - 7, V.y - 7, V.w + 14, V.h + 14); g.lineWidth = 1.5; g.strokeRect(V.x, V.y, V.w, V.h);
  MM_figura(g, () => T.caja(g, V.x - 14, V.y + V.h + 7, V.w + 28, 8, 2), "#d8b888", { ancho: 2.5 });
  for (const s of [-1, 1]) { const x0 = s < 0 ? V.x - 10 : V.x + V.w + 10;
    MM_figura(g, () => { g.beginPath(); g.moveTo(x0, V.y - 12); g.lineTo(x0 - s * 24, V.y - 12); g.quadraticCurveTo(x0 - s * 20, V.y + 40, x0 - s * 6, V.y + 62); g.quadraticCurveTo(x0 + s * 3, V.y + 66, x0 + s * 2, V.y + 72); g.lineTo(x0 + s * 2, V.y - 12); g.closePath(); },
      T.lineal(g, x0, V.y, x0 - s * 24, V.y, [[0, "#d8402a"], [0.5, "#f06a4a"], [1, "#b42a1c"]]), { ancho: 2.5 }); }
  MM_figura(g, () => T.caja(g, V.x - 20, V.y - 18, V.w + 40, 7, 3), "#7a4216", { ancho: 2.5 });
  MM_vineta(g, 0.45, 0.6);
  g.restore();
  imagenes.cuarto = c;

  // ---------- lo que se ve por la ventana ----------
  const cielo = (paradas, extra) => { const k = T.lienzo(V.w, V.h), q = T.g(k); q.fillStyle = T.lineal(q, 0, 0, 0, V.h, paradas); q.fillRect(0, 0, V.w, V.h); extra(q); return k; };
  const lomas = (q, a, b) => { q.fillStyle = a; q.beginPath(); q.moveTo(0, 66); q.quadraticCurveTo(26, 52, 50, 64); q.quadraticCurveTo(66, 56, 80, 62); q.lineTo(80, 84); q.lineTo(0, 84); q.fill();
    q.fillStyle = b; q.beginPath(); q.moveTo(0, 76); q.quadraticCurveTo(40, 64, 80, 74); q.lineTo(80, 84); q.lineTo(0, 84); q.fill(); };
  imagenes.cielo = cielo([[0, "#4aa8e8"], [1, "#c8ecf8"]], (q) => { T.disco(q, 58, 20, 9); q.fillStyle = "#fff2a8"; q.fill();
    q.fillStyle = "#fff"; for (const [x, y, r] of [[18, 30, 7], [27, 27, 9], [37, 31, 7]]) { T.disco(q, x, y, r); q.fill(); } lomas(q, "#6fb04a", "#4a8c34"); });
  imagenes.cielo_n = cielo([[0, "#070b26"], [1, "#27306a"]], (q) => { const r = T.azar(5); q.fillStyle = "#fff"; for (let i = 0; i < 26; i++) { q.globalAlpha = 0.4 + r() * 0.6; q.fillRect(r() * 80, r() * 60, 1.4, 1.4); } q.globalAlpha = 1;
    T.disco(q, 58, 22, 9); q.fillStyle = "#f4f0d8"; q.fill(); T.disco(q, 54, 19, 8); q.fillStyle = "#0b1030"; q.fill(); lomas(q, "#16283a", "#0e1c2a"); });
  imagenes.cielo_gris = cielo([[0, "#6a7684"], [1, "#aab4bc"]], (q) => { q.fillStyle = "rgba(240,244,248,.75)"; for (const [x, y, r] of [[10, 16, 12], [28, 12, 15], [48, 16, 13], [66, 12, 14], [20, 30, 10], [56, 30, 11]]) { T.disco(q, x, y, r); q.fill(); } lomas(q, "#5a7c52", "#44643e"); });
  imagenes.lluvia = MM_lluvia(V.w, V.h, 46, { largo: 11, caida: 2, color: "rgba(235,245,255,.9)" });
  imagenes.nieve = MM_nieve(V.w, V.h, 30);

  // ---------- la noche: el cuarto se oscurece salvo cerca del fuego ----------
  // (degradés suaves: se dibujan chicos y el reloj los estira)
  const n = T.lienzo(90, 90), gn = T.g(n); gn.scale(0.2, 0.2);
  gn.fillStyle = T.radial(gn, C, 430, 380, [[0, "rgba(20,8,40,0)"], [0.45, "rgba(16,10,50,.45)"], [1, "rgba(6,6,36,.82)"]]); gn.fillRect(0, 0, 450, 450);
  imagenes.noche = n;

  // ---------- llamas (se dibujan a media resolución: son manchas blandas) ----------
  const llama = (q, x, y, w, h, t, fase) => {
    const s = (k, f = 0) => Math.sin((t * k + fase + f) * 2 * Math.PI);
    const capas = [[1, "#d83a12", "#ff7a1a"], [0.7, "#ff8a1a", "#ffc23a"], [0.4, "#ffd23a", "#fff6c0"]];
    capas.forEach(([k, c0, c1], i) => {
      const ww = w * k, hh = h * (k + (1 - k) * 0.15) * (1 + s(1, 0.3 + i * 0.1) * 0.1), px = x + s(1, i * 0.08) * w * 0.22 * k;
      q.beginPath(); q.moveTo(x - ww / 2, y);
      q.bezierCurveTo(x - ww * 0.8, y - hh * 0.4, x - ww * 0.2 + s(1, 0.2) * ww * 0.25, y - hh * 0.6, px, y - hh);
      q.bezierCurveTo(x + ww * 0.15 + s(1, 0.55) * ww * 0.2, y - hh * 0.6, x + ww * 0.85, y - hh * 0.38, x + ww / 2, y);
      q.closePath(); q.fillStyle = T.lineal(q, 0, y, 0, y - hh, [[0, c1], [0.5, c0], [1, c0]]); q.fill();
      if (!i) { q.strokeStyle = "rgba(120,20,6,.7)"; q.lineWidth = 2.5; q.stroke(); }
    });
    // lengua suelta
    const ly = y - h * (0.9 + ((t + fase) % 1) * 0.35), la = 1 - ((t + fase) % 1);
    q.globalAlpha = la; MM_ovalo(q, x + s(1, 0.4) * w * 0.3, ly, w * 0.07, w * 0.12, s(1) * 0.4); q.fillStyle = "#ff9a2a"; q.fill(); q.globalAlpha = 1;
  };
  const cuadroDeLlamas = (ancho, alto, lista, t, chispas) => {
    const k = T.lienzo(ancho / 2, alto / 2), q = T.g(k); q.scale(0.5, 0.5);
    q.shadowColor = "rgba(255,120,20,.8)"; q.shadowBlur = 14;
    lista.forEach(([x, w, h, fase]) => llama(q, x, alto + 6, w, h, t, fase));
    q.shadowBlur = 0;
    const r = T.azar(chispas);
    for (let i = 0; i < 16; i++) { const x = r() * ancho, f = (r() + t) % 1, y = alto * (0.75 - f * 0.7); q.globalAlpha = 1 - f; T.disco(q, x + Math.sin(f * 9 + i) * 6, y, 1.6 + r() * 1.6); q.fillStyle = "#ffe07a"; q.fill(); }
    return k;
  };
  const az2 = T.azar(77);
  const fondoL = []; // más altas a los costados, bajas detrás del perro
  for (let i = 0; i < 12; i++) { const x = 14 + i * 38 + az2() * 10, lado = Math.abs(x - 245) / 225; fondoL.push([x, 52 + az2() * 24, 110 + lado * 170 + az2() * 40, az2()]); }
  const NB = 5, NF = 4;
  for (let k = 0; k < NB; k++) imagenes["fa" + k] = cuadroDeLlamas(450, 300, fondoL, k / NB, 3);
  const frenteL = [];
  for (let i = 0; i < 11; i++) { const x = 10 + i * 43 + az2() * 12; frenteL.push([x, 58 + az2() * 22, 60 + az2() * 60 + Math.abs(x - 225) * 0.2, az2()]); }
  for (let k = 0; k < NF; k++) imagenes["ff" + k] = cuadroDeLlamas(450, 150, frenteL, k / NF, 11);

  // ---------- perro ----------
  const p = T.lienzo(), gp = T.g(p);
  gp.save(); T.disco(gp, C, C, 225); gp.clip(); perro(gp, false);
  // el fuego le da color desde abajo
  gp.globalCompositeOperation = "source-atop"; gp.fillStyle = T.lineal(gp, 0, 200, 0, 440, [[0, "rgba(255,140,40,0)"], [1, "rgba(255,110,20,.38)"]]); gp.fillRect(0, 0, 450, 450);
  gp.restore();
  imagenes.perro = p;

  // vapor del café
  const vap = T.lienzo(30, 44), gv = T.g(vap);
  gv.strokeStyle = "rgba(255,255,255,.85)"; gv.lineWidth = 3; gv.lineCap = "round"; gv.filter = "blur(1px)";
  for (const x of [9, 20]) { gv.beginPath(); gv.moveTo(x, 40); gv.bezierCurveTo(x - 7, 30, x + 7, 22, x, 12); gv.bezierCurveTo(x - 4, 7, x + 2, 4, x, 2); gv.stroke(); }
  imagenes.vapor = vap;

  // resplandor que late
  const r = T.lienzo(90, 90), gr = T.g(r); gr.scale(0.2, 0.2);
  gr.fillStyle = T.radial(gr, C, 520, 420, [[0, "rgba(255,90,10,.85)"], [0.55, "rgba(255,90,10,.25)"], [1, "rgba(255,90,10,0)"]]); gr.fillRect(0, 0, 450, 450);
  imagenes.resplandor = r;

  // humo: una banda que se repite cada 450 px
  const h = T.lienzo(450, 65), gh = T.g(h), az3 = T.azar(12); gh.scale(0.5, 0.5);
  gh.filter = "blur(4px)";
  for (let i = 0; i < 46; i++) { const x = az3() * 450, y = 8 + az3() * az3() * 80, rr = 22 + az3() * 30, a = 0.1 + az3() * 0.16, gris = 40 + az3() * 50;
    for (const o of [-450, 0, 450, 900]) { T.disco(gh, x + o, y, rr); gh.fillStyle = `rgba(${gris},${gris * 0.9},${gris * 0.9},${a})`; gh.fill(); } }
  imagenes.humo = h;

  // globo de diálogo
  const b = T.lienzo(170, 86), gb = T.g(b);
  T.conSombra(gb, () => MM_figura(gb, () => { gb.beginPath(); gb.roundRect(6, 6, 148, 52, 24); }, "#fff"), { blur: 5, dx: 2, dy: 3, color: "rgba(60,20,0,.5)" });
  MM_figura(gb, () => { gb.beginPath(); gb.moveTo(112, 55); gb.lineTo(160, 78); gb.lineTo(134, 52); }, "#fff");
  gb.fillStyle = "#fff"; gb.fillRect(113, 50, 22, 6.5);
  T.texto(gb, "TODO BIEN.", 80, 34, { fuente: "bangers", tam: 30, color: TINTA, espaciado: 1.2 });
  imagenes.globo = b;

  // perro en líneas para el ambiente
  const pa = T.lienzo(), gpa = T.g(pa); perro(gpa, true);
  const recorte = T.lienzo(260, 190); T.g(recorte).drawImage(pa, -110, -160);
  imagenes.perro_amb = recorte;

  // ---------- la escena ----------
  const bat = "[BATTERY_PERCENT]";
  const nivel = (cuenta, hijos, nombre) => T.xml.grupo(nombre, hijos, { alpha: 0, extra: T.xml.transform("alpha", `${cuenta} ? 255 : 0`) });
  const enVentana = (nombre, recurso, mas = {}) => T.xml.imagen(nombre, recurso, { x: V.x, y: V.y, w: V.w, h: V.h, ...mas });
  const hora = () => `<Outline color="${TINTA}" width="3">${T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"])}</Outline>`;
  const partes = [
    enVentana("cielo", "cielo"),
    T.luz.capaNoche("cielo_noche", [enVentana("cielo_n", "cielo_n")]),
    T.clima.capa("cielo_tapado", [T.clima.NUBLADO, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA], [enVentana("cielo_gris", "cielo_gris")], 235),
    T.clima.capa("llueve", [T.clima.LLUVIA, T.clima.TORMENTA], [T.xml.cinta("lluvia", "lluvia", { x: V.x, y: V.y - V.h, w: V.w, h: V.h * 2, dy: V.h, ciclo: T.anim.ciclo(0.5) })]),
    T.clima.capa("nieva", [T.clima.NIEVE], [T.xml.cinta("nieve", "nieve", { x: V.x, y: V.y - V.h, w: V.w, h: V.h * 2, dy: V.h, ciclo: T.anim.ciclo(3) })]),
    T.xml.imagen("cuarto", "cuarto"),
    T.luz.capaNoche("noche", [T.xml.imagen("noche_img", "noche")]),
    // llamas del fondo: tres alturas según la batería, con los mismos cuadros
    nivel(`${bat} > 50`, T.xml.cuadros("fa_a", "fa", NB, 0, 200, 450, 132, 5), "fuego_bajo"),
    nivel(`(${bat} <= 50 && ${bat} > 20)`, T.xml.cuadros("fa_b", "fa", NB, 0, 102, 450, 230, 5), "fuego_medio"),
    nivel(`${bat} <= 20`, T.xml.cuadros("fa_c", "fa", NB, 0, 22, 450, 310, 5), "fuego_alto"),
    T.xml.imagen("perro", "perro"),
    ...[0, 0.5].map((f, i) => T.xml.imagen("vapor" + i, "vapor", { x: 319, y: 244, w: 30, h: 44, alpha: 0,
      extra: T.xml.transform("y", `256 - ${T.anim.ciclo(3, f)} * 22`) + T.xml.transform("alpha", `sin(${T.anim.ciclo(3, f)} * 3.14159) * 210`) })),
    // llamas de adelante
    nivel(`${bat} > 50`, T.xml.cuadros("ff_a", "ff", NF, 0, 392, 450, 70, 4), "frente_bajo"),
    nivel(`(${bat} <= 50 && ${bat} > 20)`, T.xml.cuadros("ff_b", "ff", NF, 0, 352, 450, 110, 4), "frente_medio"),
    nivel(`${bat} <= 20`, T.xml.cuadros("ff_c", "ff", NF, 0, 300, 450, 160, 4), "frente_alto"),
    T.xml.imagen("resplandor", "resplandor", { alpha: 90, extra: T.xml.transform("alpha", `95 + ${T.anim.onda(2)} * 30 + ${T.anim.onda(0.5)} * 12 + clamp(50 - ${bat}, 0, 50) * 2`) }),
    T.xml.imagen("humo", "humo", { x: -450, y: -6, w: 900, h: 130, alpha: 170,
      extra: T.xml.transform("x", `-450 + ${T.anim.ciclo(20)} * 450`) + T.xml.transform("alpha", `150 + clamp(60 - ${bat}, 0, 50) * 2.1`) }),
    T.xml.imagen("globo", "globo", { x: 44, y: 168, w: 170, h: 86, extra: T.xml.transform("y", `168 + ${T.anim.onda(4)} * 2.5`) }),
    T.xml.texto("hora", 85, 38, 280, 92, hora(), { fuente: "comic", tam: 88, color: "#FFE45C" }),
    T.xml.texto("fecha", 125, 124, 200, 26, `<Outline color="${TINTA}" width="2">${T.xml.plantilla("%s %d · %d %%", ["[DAY_OF_WEEK_S]", "[DAY]", bat], true)}</Outline>`, { fuente: "comic", tam: 21, color: "#FFF3D0", espaciado: 0.04 }),
  ];
  const ambiente = [
    T.xml.imagen("perro_amb", "perro_amb", { x: 110, y: 214, w: 260, h: 190 }),
    T.xml.texto("hora_amb", 85, 84, 280, 84, T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "comic", tam: 78, color: "#D9A63C" }),
    T.xml.texto("lema_amb", 125, 170, 200, 26, "TODO BIEN.", { fuente: "comic", tam: 20, color: "#8A6A2C", espaciado: 0.06 }),
  ];
  return {
    ficha: { nombre: "Todo bien", descripcion: "Un cuarto en llamas y un perro de sombrero que toma su café como si nada. Las llamas bailan y crecen a medida que baja la batería, el humo corre por el techo, el café humea y por la ventana se ve si afuera es de día, de noche, llueve o nieva.", estilo: "Animada", acento: "#FF8A1A" },
    tipo: "DIGITAL", comentario: "Homenaje al formato de meme, con dibujo propio. Llamas cuadro a cuadro en tres alturas según [BATTERY_PERCENT]; humo en cinta; ventana con clima y día/noche.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { comic: { archivo: "bangers.ttf", texto: "0123456789:%·. ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ" } },
  };
});
