// Pecera: una pecera redonda vista de frente. Nadan los peces (cada uno a su ritmo, uno a contramano), suben las
// burbujas, se mecen las plantas y bajan rayos de luz. El nivel del agua es la batería (con un patito que flota en la
// superficie), el cofre se abre con los pasos del día y de noche queda la luz azul de la lámpara con los peces brillando.
T.cara("pecera", () => {
  const C = T.C, imagenes = {};
  const lienzo = (w, h, fn) => { const c = T.lienzo(w, h); fn(T.g(c)); return c; };

  // ---------- agua ----------
  imagenes.fondo = CL_P.mitad(lienzo(450, 450, (g) => {
    const az = T.azar(3);
    g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#58d3de"], [0.3, "#249fcb"], [0.7, "#0f62a0"], [1, "#0a3f74"]]); g.fillRect(0, 0, 450, 450);
    g.fillStyle = T.radial(g, 225, 60, 330, [[0, "rgba(190,255,250,.38)"], [0.5, "rgba(120,220,240,.1)"], [1, "rgba(0,20,60,.35)"]]); g.fillRect(0, 0, 450, 450);
    // piedras lejanas, desenfocadas
    g.filter = "blur(4px)";
    for (const [x, y, rx, ry] of [[70, 372, 70, 44], [170, 392, 60, 30], [390, 368, 80, 50], [300, 398, 70, 28]]) { g.fillStyle = "rgba(8,50,90,.55)"; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
    g.filter = "none";
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(220,250,255,${az() * 0.22})`; T.disco(g, az() * 450, az() * 450, 0.5 + az() * 1.1); g.fill(); }
  }));
  const rayos = (semilla) => CL_P.mitad(lienzo(450, 450, (g) => {
    const az = T.azar(semilla); g.filter = "blur(5px)";
    for (let i = 0; i < 6; i++) { const x = 30 + az() * 380, w = 16 + az() * 34, a = 0.1 + az() * 0.14;
      g.fillStyle = T.lineal(g, 0, 0, 0, 400, [[0, `rgba(215,255,250,${a})`], [0.7, `rgba(215,255,250,${a * 0.35})`], [1, "rgba(215,255,250,0)"]]);
      T.poligono(g, [[x, -10], [x + w, -10], [x + w - 80, 410], [x - 80 - w * 0.6, 410]]); g.fill(); }
  }));
  imagenes.rayos_a = rayos(7); imagenes.rayos_b = rayos(19);

  // ---------- peces ----------
  // pez dorado (mira a la derecha), con la cola en tres posiciones
  const dorado = (cola) => lienzo(116, 64, (g) => {
    const bx = 70, by = 32;
    // cola de velo
    g.save(); g.translate(42, by); g.rotate(cola);
    g.fillStyle = T.lineal(g, -40, 0, 4, 0, [[0, "rgba(255,150,60,.55)"], [0.6, "rgba(255,120,30,.9)"], [1, "#ff7a1c"]]);
    g.beginPath(); g.moveTo(4, -3); g.bezierCurveTo(-12, -10, -30, -30, -40, -24); g.bezierCurveTo(-34, -12, -30, -4, -26, 0); g.bezierCurveTo(-30, 6, -34, 14, -40, 26); g.bezierCurveTo(-28, 30, -12, 12, 4, 4); g.closePath(); g.fill();
    g.strokeStyle = "rgba(255,225,170,.5)"; g.lineWidth = 0.8; for (const a of [-0.55, -0.3, -0.08, 0.14, 0.38, 0.6]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(-34 * Math.cos(a), 34 * Math.sin(a)); g.stroke(); }
    g.restore();
    // aletas de arriba y de abajo
    g.fillStyle = "rgba(255,140,40,.85)"; g.beginPath(); g.moveTo(54, by - 13); g.bezierCurveTo(60, by - 30, 80, by - 28, 84, by - 12); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,150,50,.75)"; g.beginPath(); g.moveTo(60, by + 12); g.bezierCurveTo(58, by + 26, 70, by + 26, 74, by + 13); g.closePath(); g.fill();
    // cuerpo
    const cuerpo = () => { g.beginPath(); g.moveTo(40, by); g.bezierCurveTo(48, by - 20, 84, by - 22, 104, by - 4); g.bezierCurveTo(108, by, 108, by + 4, 104, by + 6); g.bezierCurveTo(86, by + 22, 50, by + 18, 40, by); g.closePath(); };
    cuerpo(); g.fillStyle = T.lineal(g, 0, by - 18, 0, by + 18, [[0, "#ff8a1e"], [0.45, "#ffa838"], [1, "#ffe2a0"]]); g.fill();
    g.save(); cuerpo(); g.clip();
    for (let x = 48; x < 92; x += 6) for (let y = by - 16, k = 0; y < by + 18; y += 6, k++) { g.strokeStyle = "rgba(200,80,10,.3)"; g.lineWidth = 0.8; g.beginPath(); g.arc(x + (k % 2) * 3, y, 3.4, -1.2, 1.2); g.stroke(); }
    g.fillStyle = T.radial(g, 76, by - 10, 22, [[0, "rgba(255,255,255,.45)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(40, 0, 70, 64);
    g.restore();
    // aleta del costado, ojo y boca
    g.fillStyle = "rgba(255,200,120,.8)"; g.beginPath(); g.moveTo(80, by + 4); g.bezierCurveTo(70, by + 6, 66, by + 14, 72, by + 16); g.bezierCurveTo(78, by + 14, 82, by + 10, 80, by + 4); g.fill();
    g.fillStyle = "#fff"; T.disco(g, 94, by - 4, 4.6); g.fill(); g.fillStyle = "#1a1410"; T.disco(g, 95, by - 4, 2.7); g.fill(); g.fillStyle = "#fff"; T.disco(g, 94.2, by - 5, 1); g.fill();
    g.strokeStyle = "rgba(150,50,10,.7)"; g.lineWidth = 1; g.beginPath(); g.arc(103, by + 3, 2.4, 1.8, 3.6); g.stroke();
  });
  [-0.3, 0, 0.3, 0].forEach((a, i) => { imagenes["dorado" + i] = dorado(a); });
  imagenes.dorado_brillo = lienzo(170, 110, (g) => { g.fillStyle = T.radial(g, 85, 55, 80, [[0, "rgba(255,170,70,.5)"], [0.5, "rgba(255,150,60,.16)"], [1, "rgba(255,150,60,0)"]]); g.save(); g.translate(0, 55); g.scale(1, 0.62); g.translate(0, -55); T.disco(g, 85, 55, 80); g.fill(); g.restore(); });
  // pez ángel rayado (mira a la izquierda)
  imagenes.angel = lienzo(96, 110, (g) => {
    const cx = 42, cy = 55;
    g.fillStyle = "rgba(255,225,120,.85)"; g.beginPath(); g.moveTo(cx + 2, cy - 22); g.bezierCurveTo(cx + 16, cy - 56, cx + 40, cy - 52, cx + 48, cy - 50); g.bezierCurveTo(cx + 34, cy - 40, cx + 28, cy - 22, cx + 24, cy - 12); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(cx + 2, cy + 22); g.bezierCurveTo(cx + 16, cy + 56, cx + 40, cy + 52, cx + 48, cy + 50); g.bezierCurveTo(cx + 34, cy + 40, cx + 28, cy + 22, cx + 24, cy + 12); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,215,90,.9)"; T.poligono(g, [[cx + 26, cy], [cx + 48, cy - 15], [cx + 44, cy], [cx + 48, cy + 15]]); g.fill();
    const cuerpo = () => { g.beginPath(); g.moveTo(cx - 34, cy + 1); g.bezierCurveTo(cx - 20, cy - 26, cx + 10, cy - 30, cx + 30, cy); g.bezierCurveTo(cx + 10, cy + 30, cx - 20, cy + 26, cx - 34, cy + 1); g.closePath(); };
    cuerpo(); g.fillStyle = T.lineal(g, 0, cy - 28, 0, cy + 28, [[0, "#f1f4f6"], [0.6, "#ffffff"], [1, "#d6dde4"]]); g.fill();
    g.save(); cuerpo(); g.clip();
    for (const [x, w] of [[cx - 22, 7], [cx - 6, 9], [cx + 12, 8]]) { g.fillStyle = "#20222b"; g.beginPath(); g.moveTo(x, cy - 34); g.quadraticCurveTo(x - 5, cy, x, cy + 34); g.lineTo(x + w, cy + 34); g.quadraticCurveTo(x + w - 5, cy, x + w, cy - 34); g.closePath(); g.fill(); }
    g.fillStyle = T.radial(g, cx - 8, cy - 12, 26, [[0, "rgba(255,240,150,.5)"], [1, "rgba(255,240,150,0)"]]); g.fillRect(0, 0, 96, 110);
    g.restore();
    g.fillStyle = "#fff"; T.disco(g, cx - 24, cy - 4, 4); g.fill(); g.fillStyle = "#16161c"; T.disco(g, cx - 24.6, cy - 4, 2.3); g.fill(); g.fillStyle = "#fff"; T.disco(g, cx - 25.2, cy - 4.8, 0.8); g.fill();
    g.strokeStyle = "rgba(255,225,120,.9)"; g.lineWidth = 1.6; g.lineCap = "round"; g.beginPath(); g.moveTo(cx - 12, cy + 20); g.quadraticCurveTo(cx - 20, cy + 40, cx - 10, cy + 52); g.stroke();
  });
  // cardumen de peces chicos con una raya de neón (miran a la derecha)
  const cardumen = (brillo) => lienzo(150, 70, (g) => {
    for (const [x, y, s] of [[24, 20, 1], [62, 12, 0.9], [58, 42, 1.05], [100, 28, 1], [118, 54, 0.85], [22, 54, 0.8]]) {
      g.save(); g.translate(x, y); g.scale(s, s);
      if (brillo) { g.fillStyle = T.radial(g, 4, 0, 22, [[0, "rgba(80,220,255,.55)"], [1, "rgba(80,220,255,0)"]]); T.disco(g, 4, 0, 22); g.fill(); g.restore(); continue; }
      g.fillStyle = "#e2442e"; T.poligono(g, [[-8, 0], [-16, -6], [-14, 0], [-16, 6]]); g.fill();
      g.fillStyle = T.lineal(g, 0, -6, 0, 6, [[0, "#4b6a8a"], [0.5, "#d9e6f0"], [1, "#f4f8fb"]]); g.beginPath(); g.ellipse(2, 0, 13, 5.6, 0, 0, 7); g.fill();
      g.strokeStyle = "#35e6ff"; g.lineWidth = 1.8; g.lineCap = "round"; g.beginPath(); g.moveTo(-8, -0.6); g.lineTo(10, -1.2); g.stroke();
      g.fillStyle = "#101418"; T.disco(g, 10.5, -1.4, 1.3); g.fill();
      g.restore();
    }
  });
  imagenes.cardumen = cardumen(false); imagenes.cardumen_brillo = cardumen(true);
  // peces lejanos (siluetas, miran a la izquierda)
  imagenes.lejanos = lienzo(220, 90, (g) => { g.filter = "blur(1.2px)";
    for (const [x, y, s] of [[30, 30, 1], [80, 60, 0.8], [120, 22, 0.7], [170, 50, 1.1], [200, 76, 0.6]]) { g.fillStyle = "rgba(8,60,110,.5)"; g.beginPath(); g.ellipse(x, y, 13 * s, 5 * s, 0, 0, 7); g.fill(); T.poligono(g, [[x + 10 * s, y], [x + 20 * s, y - 6 * s], [x + 20 * s, y + 6 * s]]); g.fill(); } });

  // ---------- plantas ----------
  const planta = (semilla, n, alto, tonos) => lienzo(90, 220, (g) => {
    const az = T.azar(semilla);
    for (let i = 0; i < n; i++) { const x = 20 + az() * 50, h = alto * (0.55 + az() * 0.45), w = 4 + az() * 4, d = (az() - 0.5) * 34, [c0, c1] = tonos[i % tonos.length];
      g.fillStyle = T.lineal(g, 0, 220 - h, 0, 220, [[0, c0], [1, c1]]);
      g.beginPath(); g.moveTo(x - w, 220); g.bezierCurveTo(x - w - d, 220 - h * 0.4, x + d, 220 - h * 0.7, x + d * 0.5, 220 - h); g.bezierCurveTo(x + d + w, 220 - h * 0.7, x + w - d, 220 - h * 0.4, x + w, 220); g.closePath(); g.fill();
      g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x, 220); g.bezierCurveTo(x - d, 220 - h * 0.4, x + d, 220 - h * 0.7, x + d * 0.5, 220 - h); g.stroke(); }
  });
  imagenes.planta_a = planta(4, 7, 200, [["#63d07a", "#17703f"], ["#3fae5f", "#0f5a34"]]);
  imagenes.planta_b = planta(9, 6, 150, [["#ff8f7a", "#a82f3e"], ["#ff6f7f", "#8a2240"]]);
  imagenes.planta_c = planta(14, 6, 110, [["#8fe08a", "#1f8048"], ["#5cc070", "#146238"]]);

  // ---------- arena, piedras y cofre ----------
  const CF = { x: 270, y: 348, w: 64, h: 36 };               // el cofre
  imagenes.arena = CL_P.redondo(lienzo(450, 450, (g) => {
    const az = T.azar(12);
    const duna = () => { g.beginPath(); g.moveTo(0, 384); g.bezierCurveTo(80, 362, 160, 384, 230, 376); g.bezierCurveTo(300, 368, 380, 380, 450, 366); g.lineTo(450, 450); g.lineTo(0, 450); g.closePath(); };
    duna(); g.fillStyle = T.lineal(g, 0, 362, 0, 450, [[0, "#f1dba0"], [0.4, "#d9bb78"], [1, "#a8894e"]]); g.fill();
    g.save(); duna(); g.clip();
    for (let i = 0; i < 1600; i++) { g.fillStyle = az() < 0.5 ? `rgba(255,245,210,${az() * 0.5})` : `rgba(110,80,40,${az() * 0.4})`; T.disco(g, az() * 450, 364 + az() * 86, 0.5 + az() * 0.9); g.fill(); }
    g.restore();
    const piedra = (x, y, rx, ry, c0, c1) => { g.fillStyle = "rgba(60,40,10,.3)"; g.beginPath(); g.ellipse(x + 3, y + ry * 0.75, rx, ry * 0.4, 0, 0, 7); g.fill(); g.fillStyle = T.radial(g, x, y, rx * 1.2, [[0, c0], [1, c1]], x - rx * 0.4, y - ry * 0.5); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    piedra(96, 388, 30, 20, "#b9c2cc", "#5d6874"); piedra(134, 398, 18, 11, "#cfd6dc", "#74808c"); piedra(72, 404, 13, 8, "#e0b9a0", "#9a6a50");
    piedra(372, 384, 22, 15, "#aab6c2", "#55606c"); piedra(232, 416, 12, 7, "#d6dde2", "#7c8894"); piedra(198, 404, 8, 5, "#e8c9a8", "#a47a58");
    // estrella de mar
    g.save(); g.translate(170, 420); g.rotate(0.3); g.fillStyle = T.radial(g, 0, 0, 14, [[0, "#ff9a6a"], [1, "#e2532e"]]); g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 5 : 14, a = (i * Math.PI) / 5; g[i ? "lineTo" : "moveTo"](Math.sin(a) * r, -Math.cos(a) * r); } g.closePath(); g.fill(); g.restore();
    // cofre (cuerpo): madera con flejes, y el tesoro adentro
    const { x, y, w, h } = CF;
    g.fillStyle = "rgba(60,40,10,.35)"; g.beginPath(); g.ellipse(x + w / 2 + 4, y + h + 2, w * 0.62, 7, 0, 0, 7); g.fill();
    g.fillStyle = "#3a2210"; g.fillRect(x + 2, y - 4, w - 4, 10);
    for (let i = 0; i < 16; i++) { const px = x + 6 + az() * (w - 12), py = y - 3 + az() * 5; g.fillStyle = T.radial(g, px, py, 4, [[0, "#fff3a8"], [0.6, "#f2c230"], [1, "#b8860b"]], px - 1, py - 1); T.disco(g, px, py, 3.4); g.fill(); }
    CL_P.madera(g, () => T.caja(g, x, y, w, h, [0, 0, 4, 4]), [x, y, w, h], { claro: "#9a6236", oscuro: "#5c3518", semilla: 5, vetas: 26 });
    for (const fx of [x + 8, x + w - 14]) { g.fillStyle = T.lineal(g, fx, 0, fx + 6, 0, [[0, "#f2d684"], [0.5, "#b88d2c"], [1, "#7a5a14"]]); g.fillRect(fx, y, 6, h); }
    g.fillStyle = "#e8c860"; T.caja(g, x + w / 2 - 5, y + 2, 10, 11, 2); g.fill(); g.fillStyle = "#3a2210"; T.disco(g, x + w / 2, y + 7, 1.8); g.fill();
    g.strokeStyle = "rgba(30,14,4,.6)"; g.lineWidth = 1; T.caja(g, x + 0.5, y + 0.5, w - 1, h - 1, [0, 0, 4, 4]); g.stroke();
  }));
  // tapa del cofre: gira desde la bisagra (abajo a la izquierda de la imagen)
  imagenes.tapa = lienzo(140, 140, (g) => {            // la bisagra queda en el centro (70, 70)
    const w = CF.w + 4, h = 20; g.translate(70, 70 - h);
    const forma = () => { g.beginPath(); g.moveTo(0, h); g.lineTo(0, 9); g.quadraticCurveTo(w / 2, -9, w, 9); g.lineTo(w, h); g.closePath(); };
    T.conSombra(g, () => { g.fillStyle = "#000"; forma(); g.fill(); }, { blur: 3, dx: 1, dy: 2, color: "rgba(0,0,0,.4)" });
    CL_P.madera(g, forma, [0, -4, w, h + 4], { claro: "#b0743e", oscuro: "#6a3e1c", semilla: 8, vetas: 18 });
    g.save(); forma(); g.clip(); for (const fx of [10, w - 16]) { g.fillStyle = T.lineal(g, fx, 0, fx + 6, 0, [[0, "#f2d684"], [0.5, "#b88d2c"], [1, "#7a5a14"]]); g.fillRect(fx, -6, 6, h + 8); } g.restore();
    g.strokeStyle = "rgba(30,14,4,.6)"; g.lineWidth = 1; forma(); g.stroke();
  });
  imagenes.tesoro = lienzo(120, 90, (g) => { g.fillStyle = T.radial(g, 60, 60, 56, [[0, "rgba(255,225,110,.75)"], [0.5, "rgba(255,210,90,.25)"], [1, "rgba(255,210,90,0)"]]); g.fillRect(0, 0, 120, 90); });

  // ---------- burbujas ----------
  const burbujas = (semilla, n, rmax) => lienzo(80, 900, (g) => { const az = T.azar(semilla);
    for (let i = 0; i < n; i++) { const x = 14 + az() * 52, y = az() * 450, r = 1.6 + az() * rmax;
      for (const o of [-450, 0, 450, 900]) { g.strokeStyle = "rgba(235,252,255,.75)"; g.lineWidth = 1; T.disco(g, x, y + o, r); g.stroke(); g.fillStyle = "rgba(255,255,255,.14)"; g.fill(); g.fillStyle = "rgba(255,255,255,.85)"; T.disco(g, x - r * 0.35, y + o - r * 0.35, r * 0.28); g.fill(); } } });
  imagenes.burbujas_a = burbujas(5, 9, 4.5); imagenes.burbujas_b = burbujas(8, 12, 3);

  // ---------- de noche: agua a oscuras y la luz azul de la lámpara ----------
  imagenes.noche = CL_P.mitad(lienzo(450, 450, (g) => {
    g.fillStyle = "rgba(2,8,30,.78)"; g.fillRect(0, 0, 450, 450);
    g.globalCompositeOperation = "destination-out"; g.fillStyle = T.radial(g, 225, 40, 300, [[0, "rgba(0,0,0,.55)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, 450, 450);
    g.globalCompositeOperation = "source-over"; g.fillStyle = T.radial(g, 225, 30, 330, [[0, "rgba(70,140,255,.42)"], [0.6, "rgba(40,90,220,.12)"], [1, "rgba(40,90,220,0)"]]); g.fillRect(0, 0, 450, 450);
  }));

  // ---------- por encima del agua: el aire, con la superficie en su borde de abajo ----------
  const AH = 280;
  imagenes.aire = lienzo(490, AH, (g) => {
    const borde = (dy) => { g.beginPath(); g.moveTo(0, 0); g.lineTo(490, 0); g.lineTo(490, AH - 8 + dy); for (let x = 490; x >= 0; x -= 5) g.lineTo(x, AH - 8 + dy + Math.sin(x / 11.2) * 2.4 + Math.sin(x / 4.7) * 0.8); g.closePath(); };
    borde(0); g.fillStyle = T.lineal(g, 0, 0, 0, AH, [[0, "#0d141c"], [0.7, "#1a2a36"], [1, "#27414f"]]); g.fill();
    g.save(); borde(0); g.clip(); g.fillStyle = T.lineal(g, 0, AH - 40, 0, AH, [[0, "rgba(160,235,245,0)"], [1, "rgba(160,235,245,.32)"]]); g.fillRect(0, AH - 40, 490, 40); g.restore();
    g.strokeStyle = "rgba(235,255,255,.9)"; g.lineWidth = 1.6; g.beginPath(); for (let x = 0; x <= 490; x += 5) g[x ? "lineTo" : "moveTo"](x, AH - 8 + Math.sin(x / 11.2) * 2.4 + Math.sin(x / 4.7) * 0.8); g.stroke();
  });
  imagenes.pato = lienzo(44, 40, (g) => {
    T.conSombra(g, () => { g.fillStyle = "#000"; g.beginPath(); g.ellipse(22, 26, 17, 10, 0, 0, 7); g.fill(); }, { blur: 3, dx: 0, dy: 2, color: "rgba(0,0,0,.4)" });
    g.fillStyle = T.radial(g, 22, 24, 20, [[0, "#fff27a"], [0.7, "#ffd21f"], [1, "#e0a800"]], 16, 18); g.beginPath(); g.ellipse(22, 26, 17, 10, 0, 0, 7); g.fill(); T.poligono(g, [[36, 22], [42, 14], [39, 26]]); g.fill();
    g.fillStyle = T.radial(g, 15, 12, 10, [[0, "#fff27a"], [0.7, "#ffd21f"], [1, "#e8b400"]], 12, 9); T.disco(g, 15, 12, 9); g.fill();
    g.fillStyle = "#ff8a1e"; g.beginPath(); g.ellipse(6, 14, 5, 2.6, 0, 0, 7); g.fill(); g.fillStyle = "#1a1410"; T.disco(g, 12.5, 10, 1.5); g.fill(); g.fillStyle = "#fff"; T.disco(g, 12, 9.5, 0.5); g.fill();
    g.strokeStyle = "rgba(200,140,0,.6)"; g.lineWidth = 1.2; g.beginPath(); g.arc(26, 25, 7, 0.2, 2.2); g.stroke();
  });

  // ---------- el vidrio de la pecera ----------
  imagenes.vidrio = CL_P.redondo(lienzo(450, 450, (g) => {
    g.fillStyle = T.radial(g, C, C, 225, [[0, "rgba(0,10,30,0)"], [0.78, "rgba(0,10,30,0)"], [0.93, "rgba(0,10,30,.28)"], [1, "rgba(0,10,30,.72)"]]); g.fillRect(0, 0, 450, 450);
    g.strokeStyle = "rgba(210,245,255,.5)"; g.lineWidth = 2; T.disco(g, C, C, 222); g.stroke();
    g.filter = "blur(6px)"; g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.arc(C, C, 190, Math.PI * 1.06, Math.PI * 1.4); g.stroke();
    g.strokeStyle = "rgba(255,255,255,.13)"; g.lineWidth = 10; g.beginPath(); g.arc(C, C, 198, Math.PI * 0.1, Math.PI * 0.34); g.stroke();
    g.filter = "blur(1.5px)"; g.save(); g.translate(92, 112); g.rotate(-0.78); g.fillStyle = "rgba(255,255,255,.46)"; T.caja(g, -17, -10, 34, 20, 6); g.fill(); g.fillStyle = "rgba(255,255,255,.28)"; T.caja(g, -17, 15, 34, 8, 4); g.fill(); g.restore();
  }));

  // ---------- ambiente ----------
  imagenes.amb = lienzo(450, 450, (g) => {
    g.strokeStyle = "rgba(140,215,235,.6)"; g.lineWidth = 1.5; g.lineCap = "round";
    const bx = 250, by = 318;
    g.beginPath(); g.moveTo(bx - 30, by); g.bezierCurveTo(bx - 22, by - 20, bx + 14, by - 22, bx + 34, by - 4); g.bezierCurveTo(bx + 38, by, bx + 38, by + 4, bx + 34, by + 6); g.bezierCurveTo(bx + 16, by + 22, bx - 20, by + 18, bx - 30, by); g.closePath(); g.stroke();
    g.beginPath(); g.moveTo(bx - 28, by); g.bezierCurveTo(bx - 44, by - 10, bx - 60, by - 30, bx - 68, by - 24); g.bezierCurveTo(bx - 60, by - 8, bx - 58, by, bx - 54, by); g.bezierCurveTo(bx - 58, by + 6, bx - 62, by + 14, bx - 68, by + 26); g.bezierCurveTo(bx - 56, by + 30, bx - 40, by + 12, bx - 28, by); g.stroke();
    T.disco(g, bx + 24, by - 4, 2.6); g.stroke();
    for (const [x, y, r] of [[318, 268, 4], [330, 240, 3], [322, 214, 2.2], [140, 300, 3.4], [150, 272, 2.4]]) { T.disco(g, x, y, r); g.stroke(); }
  });

  // ---------- escena ----------
  const S = "(58 + (100 - [BATTERY_PERCENT]) * 1.2)";            // altura de la superficie del agua
  const nada = (nombre, hijos, w, h, x0, x1, periodo, fase, y, bamboleo, periodoY = 6) => T.xml.grupo(nombre, hijos, { x: x0, y: 0, width: w, height: h,
    extra: T.xml.transform("x", `${x0} + (${T.anim.ciclo(periodo, fase)}) * ${x1 - x0}`) + T.xml.transform("y", `${y} + ${T.anim.onda(periodoY, fase)} * ${bamboleo}`) });
  const deNoche = (nombre, recurso, w, h, x = 0, y = 0) => T.xml.imagen(nombre, recurso, { x, y, w, h, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) });
  const mecer = (nombre, x, y, periodo, fase, grados) => T.xml.imagen(nombre, nombre, { x, y, w: 90, h: 220, pivotX: 0.5, pivotY: 1, extra: T.xml.transform("angle", `${T.anim.onda(periodo, fase)} * ${grados}`) });
  const sube = (nombre, x, periodo, fase, vaiven) => T.xml.imagen(nombre, nombre, { x, y: 0, w: 80, h: 900, extra: T.xml.transform("y", `0 - (${T.anim.ciclo(periodo, fase)}) * 450`) + T.xml.transform("x", `${x} + ${T.anim.onda(3, fase)} * ${vaiven}`) });
  const partes = [
    T.xml.imagen("fondo", "fondo"),
    T.xml.imagen("rayos_a", "rayos_a", { extra: T.xml.transform("alpha", `${T.luz.DIA} * (150 + ${T.anim.onda(10)} * 90)`) + T.xml.transform("x", `${T.anim.onda(20)} * 12`) }),
    T.xml.imagen("rayos_b", "rayos_b", { extra: T.xml.transform("alpha", `${T.luz.DIA} * (150 - ${T.anim.onda(10)} * 90)`) + T.xml.transform("x", `0 - ${T.anim.onda(20, 0.25)} * 12`) }),
    nada("lejanos_g", [T.xml.imagen("lejanos", "lejanos", { w: 220, h: 90 })], 220, 90, 460, -230, 60, 0.4, `${S} + 70`, 6, 12),
    mecer("planta_b", 318, 176, 6, 0.2, 3.2),
    mecer("planta_a", 36, 180, 5, 0, 2.6),
    T.xml.imagen("arena", "arena"),
    T.xml.imagen("tesoro", "tesoro", { x: CF.x - 28, y: CF.y - 62, w: 120, h: 90, alpha: 0, extra: T.xml.transform("alpha", `clamp([STEP_PERCENT], 0, 100) * (2 + ${T.anim.onda(3)} * 0.4)`) }),
    T.xml.imagen("tapa", "tapa", { x: CF.x - 2 - 70, y: CF.y + 2 - 70, w: 140, h: 140, extra: T.xml.transform("angle", "0 - clamp([STEP_PERCENT], 0, 100) * 0.62") }),
    mecer("planta_c", 132, 196, 4, 0.5, 3.6),
    deNoche("noche", "noche", 450, 450),
    sube("burbujas_a", 292, 10, 0, 4),
    sube("burbujas_b", 76, 15, 0.3, 5),
    nada("cardumen_g", [deNoche("cardumen_brillo", "cardumen_brillo", 150, 70), T.xml.imagen("cardumen", "cardumen", { w: 150, h: 70 })], 150, 70, -170, 470, 12, 0.5, `${S} + 26`, 8, 4),
    nada("angel_g", [T.xml.imagen("angel", "angel", { w: 96, h: 110 })], 96, 110, 470, -120, 30, 0.1, 238, 12, 10),
    nada("dorado_g", [deNoche("dorado_brillo", "dorado_brillo", 170, 110), ...T.xml.cuadros("dorado", "dorado", 4, 27, 23, 116, 64, 4)], 170, 110, -180, 460, 20, 0.62, 245, 10, 5),
    T.xml.imagen("aire", "aire", { x: -20, y: -214, w: 490, h: AH, extra: T.xml.transform("y", `${S} - ${AH - 8}`) + T.xml.transform("x", `-20 + ${T.anim.onda(4)} * 7`) }),
    T.xml.imagen("pato", "pato", { x: 300, y: 30, w: 44, h: 40, pivotX: 0.5, pivotY: 0.7, extra: T.xml.transform("y", `${S} - 31 + ${T.anim.onda(3)} * 2`) + T.xml.transform("x", `292 + ${T.anim.onda(30)} * 44`) + T.xml.transform("angle", `${T.anim.onda(3, 0.25)} * 5`) }),
    T.xml.imagen("vidrio", "vidrio", { extra: T.xml.gyro(0.2) }),
    ...CL_P.hora("hora", 65, 148, 320, 100, { fuente: "letra", tam: 96, color: "#FFFFFF", sombra: "#052A5A", alfaSombra: 150, dy: 4 }),
    ...CL_P.rotulo("pasos", 232, 392, 140, 20, T.xml.plantilla("PASOS %d%%", ["[STEP_PERCENT]"]), { fuente: "letra", tam: 14, color: "#FFF3D0", sombra: "#3A2408", alfaSombra: 170, dy: 1 }),
  ];
  const ambiente = [
    T.xml.imagen("amb", "amb"),
    T.xml.texto("hora_amb", 65, 148, 320, 100, T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 96, color: "#A9DCEA" }),
  ];
  return {
    ficha: { nombre: "Pecera", descripcion: "Una pecera redonda: los peces cruzan cada uno a su ritmo (uno a contramano), suben burbujas, se mecen las plantas y bajan rayos de luz. El agua baja con la batería (con su patito flotando), el cofre se abre con tus pasos y de noche queda la lámpara azul con los peces brillando.", estilo: "Animada", acento: "#35C8E0" },
    tipo: "DIGITAL", comentario: "Pecera: peces y burbujas con [SECOND_MILLISECOND], nivel del agua con [BATTERY_PERCENT], cofre con [STEP_PERCENT], noche con T.luz.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "fredoka600.ttf", texto: "0123456789:%PASO " } },
  };
});
