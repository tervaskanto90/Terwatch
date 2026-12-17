// Carpincho: un carpincho sentado a la orilla de la laguna, tomando mate. Respira, parpadea y sale vapor del mate.
// Según el clima se pone anteojos de sol (despejado, de día), abre el paraguas (lluvia) o se abriga con gorro y
// bufanda (nieve o menos de 10 °C). De noche duerme bajo la luna y le suben las zetas.
T.cara("carpincho", () => {
  const C = T.C, imagenes = {};
  const cieloDe = (paradas, fn) => { const c = T.lienzo(450, 250), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 250, paradas); g.fillRect(0, 0, 450, 250); if (fn) fn(g); return c; };
  const enCielo = { x: 0, y: 0, w: 450, h: 250 };
  // Un recorte del lienzo grande: se dibuja con coordenadas de pantalla y se guarda sólo la caja.
  const recorte = ([x, y, w, h], fn) => { const c = T.lienzo(w, h), g = T.g(c); g.translate(-x, -y); fn(g); return c; };

  // ---------- cielos ----------
  imagenes.cielo = cieloDe([[0, "#3f93e3"], [0.5, "#8cc8f5"], [0.9, "#dcf0fd"], [1, "#eef8ff"]]);
  imagenes.ocaso = cieloDe([[0, "#27286c"], [0.35, "#8a4a90"], [0.62, "#e56b78"], [0.82, "#ffa052"], [1, "#ffe0a0"]]);
  imagenes.noche = cieloDe([[0, "#030716"], [0.55, "#0a1536"], [1, "#1c2a58"]], (g) => CL_P.estrellas(g, 0, 0, 450, 225, 230, 51));
  imagenes.sol = CL_P.sol(130);
  imagenes.luna = CL_P.luna(104);
  imagenes.nubes = CL_P.cintaNubes(450, 130, [[70, 96, 15, { semilla: 2, alfa: 0.9 }], [240, 112, 12, { semilla: 5, alfa: 0.82 }], [390, 84, 16, { semilla: 8, alfa: 0.88 }]]);
  const gris = { luz: "#a9b1be", sombra: "#565f6e" };
  imagenes.nubarrones = CL_P.cintaNubes(450, 230, [[50, 150, 36, { ...gris, semilla: 3 }], [190, 190, 32, { ...gris, semilla: 6 }], [320, 140, 40, { ...gris, semilla: 9 }], [430, 196, 30, { ...gris, semilla: 12 }], [120, 205, 26, { ...gris, semilla: 15, alfa: 0.9 }]]);
  imagenes.velo = cieloDe([[0, "rgba(72,82,98,.8)"], [0.7, "rgba(116,126,142,.7)"], [1, "rgba(150,158,170,.62)"]]);

  // ---------- la laguna y la orilla ----------
  const p = T.lienzo(), g = T.g(p), az = T.azar(9);
  // monte de la otra orilla
  for (let x = -10; x < 460; x += 7 + az() * 9) { const r = 7 + az() * 9; g.fillStyle = T.radial(g, x, 232, r, [[0, "#5a9a52"], [1, "#2c6238"]], x - r * 0.3, 232 - r * 0.5); g.beginPath(); g.ellipse(x, 232, r * 1.25, r, 0, 0, 7); g.fill(); }
  g.fillStyle = "#3a6f3a"; g.fillRect(0, 232, 450, 8);
  // agua
  g.fillStyle = T.lineal(g, 0, 238, 0, 338, [[0, "#8fc7e6"], [0.25, "#5fa6d2"], [1, "#2f6f9f"]]); g.fillRect(0, 238, 450, 100);
  g.fillStyle = T.lineal(g, 0, 238, 0, 262, [[0, "rgba(40,90,50,.55)"], [1, "rgba(40,90,50,0)"]]); g.fillRect(0, 238, 450, 24);
  for (let i = 0; i < 90; i++) { const y = 242 + az() * 92, w = 8 + az() * 34; g.strokeStyle = az() < 0.6 ? `rgba(255,255,255,${0.08 + az() * 0.2})` : `rgba(10,50,90,${0.1 + az() * 0.16})`; g.lineWidth = 0.8 + az(); const x = az() * 450; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); }
  // camalotes
  for (const [x, y, s] of [[60, 286, 1], [90, 292, 0.7], [392, 300, 1.1], [352, 276, 0.6], [300, 262, 0.5]]) { g.fillStyle = "#3f8a45"; g.beginPath(); g.ellipse(x, y, 13 * s, 4.5 * s, 0, 0.3, 6.2); g.lineTo(x, y); g.fill(); g.fillStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.ellipse(x - 3 * s, y - 1 * s, 6 * s, 1.6 * s, 0, 0, 7); g.fill(); }
  // la orilla con pasto
  const orilla = () => { g.beginPath(); g.moveTo(0, 336); g.bezierCurveTo(90, 316, 180, 318, 260, 326); g.bezierCurveTo(330, 332, 400, 322, 450, 318); g.lineTo(450, 450); g.lineTo(0, 450); g.closePath(); };
  orilla(); g.fillStyle = T.lineal(g, 0, 316, 0, 450, [[0, "#8fbf4a"], [0.3, "#62a03a"], [1, "#33682a"]]); g.fill();
  g.save(); orilla(); g.clip();
  for (let i = 0; i < 1300; i++) { const x = az() * 450, y = 318 + az() * 132, l = 3 + az() * 8; g.strokeStyle = az() < 0.5 ? `rgba(210,240,130,${az() * 0.3})` : `rgba(20,60,20,${az() * 0.3})`; g.lineWidth = 0.7 + az(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + (az() - 0.5) * 4, y - l); g.stroke(); }
  for (let i = 0; i < 26; i++) { const x = az() * 450, y = 336 + az() * 100; g.fillStyle = ["#fff4a8", "#ffffff", "#ffb3c8"][i % 3]; for (let k = 0; k < 5; k++) { T.disco(g, x + Math.cos(k * 1.26) * 2.4, y + Math.sin(k * 1.26) * 2.4, 1.5); g.fill(); } g.fillStyle = "#f2b53a"; T.disco(g, x, y, 1.3); g.fill(); }
  g.restore();
  T.grano(p, 3, 4);
  imagenes.paisaje = p;
  imagenes.brillos = (() => { const c = T.lienzo(900, 90), k = T.g(c), r = T.azar(14);
    for (let i = 0; i < 46; i++) { const x = r() * 450, y = 6 + r() * 78, w = 6 + r() * 20; k.strokeStyle = `rgba(255,255,255,${0.18 + r() * 0.32})`; k.lineWidth = 0.9 + r() * 0.8; k.lineCap = "round"; for (const o of [0, 450]) { k.beginPath(); k.moveTo(x + o, y); k.lineTo(x + o + w, y); k.stroke(); } }
    return c; })();

  // cartel de madera donde va la temperatura (va delante de los juncos)
  imagenes.cartel = recorte([346, 244, 90, 100], (g) => {
    g.fillStyle = T.lineal(g, 386, 0, 394, 0, [[0, "#8a6238"], [1, "#573a1e"]]); g.fillRect(386, 288, 7, 52);
    T.conSombra(g, () => { g.fillStyle = "#000"; T.caja(g, 354, 250, 72, 40, 4); g.fill(); }, { blur: 5, dx: 2, dy: 3, color: "rgba(0,0,0,.4)" });
    CL_P.madera(g, () => T.caja(g, 354, 250, 72, 40, 4), [354, 250, 72, 40], { claro: "#e6c088", oscuro: "#bd8e56", semilla: 12, vetas: 22 });
    g.strokeStyle = "rgba(80,50,20,.5)"; g.lineWidth = 1; T.caja(g, 354.5, 250.5, 71, 39, 4); g.stroke();
    for (const [x, y] of [[360, 256], [420, 256]]) { g.fillStyle = "#5a5148"; T.disco(g, x, y, 1.6); g.fill(); }
  });

  // ---------- juncos que se mecen ----------
  const juncos = (semilla, n) => { const c = T.lienzo(100, 170), k = T.g(c), r = T.azar(semilla);
    for (let i = 0; i < n; i++) { const x = 14 + r() * 72, h = 80 + r() * 80, d = (r() - 0.5) * 26;
      k.strokeStyle = ["#4c8a3a", "#3a7430", "#6aa548"][i % 3]; k.lineWidth = 2 + r() * 1.6; k.lineCap = "round"; k.beginPath(); k.moveTo(x, 170); k.quadraticCurveTo(x + d * 0.2, 170 - h * 0.6, x + d, 170 - h); k.stroke();
      if (i % 2 === 0) { k.save(); k.translate(x + d, 170 - h); k.rotate(d * 0.02); k.fillStyle = T.lineal(k, -4, 0, 4, 0, [[0, "#8a5a32"], [1, "#4f2f18"]]); T.caja(k, -3.6, -2, 7.2, 24, 3.6); k.fill(); k.strokeStyle = "#6aa548"; k.lineWidth = 1.2; k.beginPath(); k.moveTo(0, -2); k.lineTo(0, -12); k.stroke(); k.restore(); }
    }
    return c; };
  imagenes.juncos_izq = juncos(5, 9); imagenes.juncos_der = juncos(11, 8);

  // ---------- el carpincho ----------
  const K = [86, 156, 276, 228];                           // caja del bicho en pantalla
  const cuerpo = (k) => { k.beginPath(); k.moveTo(212, 200); k.bezierCurveTo(268, 194, 340, 226, 348, 300); k.bezierCurveTo(353, 346, 332, 374, 300, 376); k.lineTo(192, 376); k.bezierCurveTo(172, 376, 166, 342, 170, 302); k.bezierCurveTo(171, 280, 176, 268, 184, 256); k.closePath(); };
  const cabeza = (k) => { k.beginPath(); k.moveTo(230, 196); k.bezierCurveTo(224, 178, 202, 171, 180, 173); k.bezierCurveTo(150, 175, 122, 186, 108, 199); k.bezierCurveTo(97, 210, 95, 233, 103, 245); k.bezierCurveTo(112, 256, 140, 260, 160, 258); k.bezierCurveTo(192, 257, 216, 251, 232, 237); k.bezierCurveTo(240, 225, 236, 207, 230, 196); k.closePath(); };
  const pelo = (k, trazo, [x, y, w, h], { n = 900, ang = 0.35, semilla = 5, largo = 7 } = {}) => {
    k.save(); trazo(k); k.clip(); const r = T.azar(semilla); k.lineCap = "round";
    for (let i = 0; i < n; i++) { const px = x + r() * w, py = y + r() * h, l = largo * (0.5 + r()), a = ang + (r() - 0.5) * 0.8;
      k.strokeStyle = r() < 0.5 ? `rgba(245,205,150,${r() * 0.24})` : `rgba(60,30,10,${r() * 0.24})`; k.lineWidth = 0.8 + r() * 0.9;
      k.beginPath(); k.moveTo(px, py); k.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); k.stroke(); }
    k.restore();
  };
  const pinturaCabeza = (k) => T.lineal(k, 104, 170, 226, 262, [[0, "#d7a269"], [0.5, "#b37c47"], [1, "#8a5a31"]]);
  imagenes.bicho = recorte(K, (k) => {
    // sombra en el pasto
    k.fillStyle = T.radial(k, 256, 378, 120, [[0, "rgba(10,40,10,.5)"], [1, "rgba(10,40,10,0)"]]); k.save(); k.translate(0, 378); k.scale(1, 0.12); k.translate(0, -378); T.disco(k, 256, 378, 120); k.fill(); k.restore();
    // pata de atrás (del otro lado) y pie
    k.fillStyle = "#6f4626"; T.caja(k, 258, 362, 66, 15, 7); k.fill();
    // cuerpo
    cuerpo(k); k.fillStyle = T.lineal(k, 180, 196, 340, 380, [[0, "#c98f56"], [0.45, "#a9733f"], [1, "#74481f"]]); k.fill();
    k.save(); cuerpo(k); k.clip();
    k.fillStyle = T.radial(k, 240, 330, 90, [[0, "rgba(240,200,150,.32)"], [1, "rgba(240,200,150,0)"]]); k.fillRect(150, 190, 220, 200);    // panza más clara
    k.fillStyle = T.radial(k, 196, 262, 62, [[0, "rgba(50,24,6,.5)"], [1, "rgba(50,24,6,0)"]]); k.fillRect(150, 190, 220, 200);            // sombra bajo la cabeza
    k.fillStyle = T.lineal(k, 300, 0, 356, 0, [[0, "rgba(40,18,4,0)"], [1, "rgba(40,18,4,.4)"]]); k.fillRect(150, 190, 220, 200);
    k.restore();
    pelo(k, cuerpo, [160, 190, 200, 190], { n: 1500, ang: 0.9, semilla: 3, largo: 9 });
    k.save(); cuerpo(k); k.clip(); k.strokeStyle = "rgba(255,225,180,.45)"; k.lineWidth = 3; k.filter = "blur(1px)"; k.beginPath(); k.moveTo(212, 200); k.bezierCurveTo(268, 194, 340, 226, 348, 300); k.stroke(); k.restore();
    // muslo
    k.save(); cuerpo(k); k.clip(); k.strokeStyle = "rgba(50,24,6,.35)"; k.lineWidth = 2.5; k.beginPath(); k.moveTo(262, 372); k.bezierCurveTo(250, 320, 290, 282, 330, 292); k.stroke(); k.restore();
    // pie de atrás, con dedos
    k.fillStyle = T.lineal(k, 0, 358, 0, 378, [[0, "#a9733f"], [1, "#6a4020"]]); T.caja(k, 268, 360, 62, 17, 8); k.fill();
    k.strokeStyle = "rgba(40,18,4,.5)"; k.lineWidth = 1.2; for (const x of [276, 284]) { k.beginPath(); k.moveTo(x, 366); k.lineTo(x - 2, 376); k.stroke(); }
    // patas de adelante
    const pata = (x, tono) => { k.fillStyle = tono; k.beginPath(); k.moveTo(x - 2, 300); k.bezierCurveTo(x - 1, 330, x + 2, 352, x + 1, 366); k.bezierCurveTo(x - 3, 372, x - 2, 378, x + 5, 378); k.lineTo(x + 22, 378); k.bezierCurveTo(x + 28, 378, x + 28, 370, x + 24, 366); k.bezierCurveTo(x + 24, 350, x + 27, 330, x + 28, 300); k.closePath(); k.fill();
      k.strokeStyle = "rgba(40,18,4,.45)"; k.lineWidth = 1.2; for (const d of [7, 13, 19]) { k.beginPath(); k.moveTo(x + d, 370); k.lineTo(x + d - 1, 377); k.stroke(); } };
    pata(202, T.lineal(k, 202, 0, 227, 0, [[0, "#8f5f33"], [1, "#6a4020"]]));
    pata(176, T.lineal(k, 176, 0, 201, 0, [[0, "#c08750"], [1, "#94622f"]]));
    pelo(k, (q) => T.caja(q, 176, 300, 25, 77, 8), [176, 300, 25, 77], { n: 90, ang: 1.5, semilla: 8, largo: 7 });
    // cabeza
    T.conSombra(k, () => { cabeza(k); k.fillStyle = "#000"; k.fill(); }, { blur: 9, dx: 2, dy: 5, color: "rgba(40,18,4,.45)" });
    // oreja de atrás
    k.fillStyle = "#7a4d28"; k.beginPath(); k.ellipse(202, 174, 9, 10, -0.3, 0, 7); k.fill();
    cabeza(k); k.fillStyle = pinturaCabeza(k); k.fill();
    k.save(); cabeza(k); k.clip();
    k.fillStyle = T.radial(k, 112, 224, 44, [[0, "rgba(70,40,24,.62)"], [0.6, "rgba(70,40,24,.22)"], [1, "rgba(70,40,24,0)"]]); k.fillRect(90, 170, 150, 95);          // hocico más oscuro
    k.fillStyle = T.radial(k, 178, 246, 46, [[0, "rgba(250,215,170,.4)"], [1, "rgba(250,215,170,0)"]]); k.fillRect(90, 170, 150, 95);                                  // quijada clara
    k.fillStyle = T.radial(k, 182, 226, 14, [[0, "rgba(240,120,110,.32)"], [1, "rgba(240,120,110,0)"]]); k.fillRect(160, 206, 44, 40);                                 // cachete
    k.restore();
    pelo(k, cabeza, [95, 170, 145, 92], { n: 620, ang: 0.3, semilla: 6, largo: 6 });
    k.save(); cabeza(k); k.clip(); k.strokeStyle = "rgba(255,230,190,.5)"; k.lineWidth = 3; k.filter = "blur(1px)"; k.beginPath(); k.moveTo(230, 196); k.bezierCurveTo(224, 178, 202, 171, 180, 173); k.bezierCurveTo(150, 175, 122, 186, 108, 199); k.stroke(); k.restore();
    // oreja de adelante
    k.fillStyle = T.lineal(k, 204, 166, 226, 190, [[0, "#c08750"], [1, "#7a4d28"]]); k.beginPath(); k.ellipse(216, 178, 10.5, 12, 0.35, 0, 7); k.fill();
    k.fillStyle = "#5a3418"; k.beginPath(); k.ellipse(217, 180, 5.5, 7, 0.35, 0, 7); k.fill();
    // nariz y boca
    k.fillStyle = "#3a2216"; k.beginPath(); k.ellipse(104, 214, 3.2, 5, 0.25, 0, 7); k.fill();
    k.strokeStyle = "#3a2216"; k.lineWidth = 2; k.lineCap = "round"; k.beginPath(); k.moveTo(100, 240); k.bezierCurveTo(118, 247, 140, 246, 154, 239); k.stroke();
    k.lineWidth = 1.4; k.beginPath(); k.moveTo(99, 226); k.lineTo(100, 240); k.stroke();
    for (const [x, y] of [[118, 230], [126, 226], [128, 235], [136, 231]]) { k.fillStyle = "rgba(50,26,12,.6)"; T.disco(k, x, y, 1); k.fill(); }
    // ojo tranquilo, con el párpado a media asta
    k.fillStyle = "#1c120b"; k.beginPath(); k.ellipse(176, 199, 7.4, 6.4, 0, 0, 7); k.fill();
    k.fillStyle = "#fff"; T.disco(k, 173.6, 196.6, 2); k.fill(); k.fillStyle = "rgba(255,255,255,.5)"; T.disco(k, 178.6, 201.6, 1); k.fill();
    k.fillStyle = "#b07a46"; k.beginPath(); k.ellipse(176, 193.4, 9, 4.4, 0, Math.PI, 0); k.fill();
    k.strokeStyle = "#5a3418"; k.lineWidth = 1.6; k.beginPath(); k.moveTo(167.5, 194.6); k.quadraticCurveTo(176, 191.6, 184.5, 194.6); k.stroke();
    // mate con bombilla, entre las patas
    k.strokeStyle = T.lineal(k, 118, 240, 150, 320, [[0, "#f4f6f8"], [0.5, "#9aa3ab"], [1, "#dfe4e8"]]); k.lineWidth = 3; k.beginPath(); k.moveTo(152, 322); k.lineTo(131, 250); k.stroke();
    k.strokeStyle = "#c9cfd4"; k.lineWidth = 4.4; k.beginPath(); k.moveTo(131.6, 252); k.lineTo(129, 243); k.stroke();
    T.conSombra(k, () => { k.fillStyle = "#000"; k.beginPath(); k.ellipse(150, 350, 20, 24, 0, 0, 7); k.fill(); }, { blur: 5, dx: 2, dy: 3, color: "rgba(0,0,0,.4)" });
    k.fillStyle = T.radial(k, 150, 350, 30, [[0, "#9a6238"], [0.6, "#6a3d1e"], [1, "#3f220f"]], 142, 340); k.beginPath(); k.moveTo(134, 326); k.bezierCurveTo(122, 340, 126, 374, 150, 376); k.bezierCurveTo(174, 374, 178, 340, 166, 326); k.closePath(); k.fill();
    k.fillStyle = "#4c7a2c"; k.beginPath(); k.ellipse(150, 324, 15, 4.6, 0, 0, 7); k.fill();
    for (let i = 0; i < 26; i++) { k.fillStyle = az() < 0.5 ? "#7fae45" : "#35591f"; T.disco(k, 138 + az() * 24, 322 + az() * 4, 0.9); k.fill(); }
    k.strokeStyle = T.lineal(k, 134, 0, 166, 0, [[0, "#f4f6f8"], [0.5, "#8d969e"], [1, "#e6eaed"]]); k.lineWidth = 4; k.beginPath(); k.ellipse(150, 326, 16.4, 5.2, 0, 0, Math.PI); k.stroke();
    k.lineWidth = 1.2; k.strokeStyle = "#dfe4e8"; k.beginPath(); k.ellipse(150, 324, 16.2, 5, 0, Math.PI, 0); k.stroke();
    // la mano que sostiene el mate
    k.fillStyle = T.lineal(k, 160, 336, 186, 362, [[0, "#c08750"], [1, "#8f5f33"]]); k.beginPath(); k.ellipse(172, 350, 12, 9.5, 0.3, 0, 7); k.fill();
    k.strokeStyle = "rgba(40,18,4,.5)"; k.lineWidth = 1.1; for (const d of [-3, 2]) { k.beginPath(); k.moveTo(161, 350 + d); k.lineTo(167, 351 + d); k.stroke(); }
  });
  // ojo cerrado (tapa el ojo: para parpadear y para dormir)
  imagenes.parpado = recorte([164, 188, 24, 22], (k) => {
    k.save(); k.beginPath(); k.ellipse(176, 199, 10.5, 9, 0, 0, 7); k.clip(); k.fillStyle = pinturaCabeza(k); k.fillRect(160, 185, 32, 28); k.restore();
    k.strokeStyle = "#3a2216"; k.lineWidth = 2; k.lineCap = "round"; k.beginPath(); k.moveTo(168.5, 198.5); k.quadraticCurveTo(176, 204, 183.5, 198.5); k.stroke();
  });
  // anteojos de sol
  imagenes.anteojos = recorte([138, 180, 90, 38], (k) => {
    k.strokeStyle = "#16161c"; k.lineWidth = 3; k.lineCap = "round"; k.beginPath(); k.moveTo(196, 194); k.lineTo(222, 187); k.stroke();
    k.beginPath(); k.moveTo(156, 194); k.lineTo(146, 192); k.stroke();
    T.conSombra(k, () => { k.fillStyle = "#000"; T.caja(k, 154, 185, 44, 28, [9, 9, 13, 13]); k.fill(); }, { blur: 3, dx: 1, dy: 2, color: "rgba(0,0,0,.4)" });
    k.fillStyle = T.lineal(k, 154, 185, 198, 213, [[0, "#3c3f52"], [0.5, "#14151c"], [1, "#2a2c3a"]]); T.caja(k, 154, 185, 44, 28, [9, 9, 13, 13]); k.fill();
    k.save(); T.caja(k, 154, 185, 44, 28, [9, 9, 13, 13]); k.clip(); k.fillStyle = "rgba(255,255,255,.3)"; T.poligono(k, [[160, 183], [170, 183], [160, 215], [150, 215]]); k.fill(); k.fillStyle = "rgba(255,255,255,.14)"; T.poligono(k, [[176, 183], [181, 183], [171, 215], [166, 215]]); k.fill(); k.restore();
    k.strokeStyle = "#0c0c10"; k.lineWidth = 2; T.caja(k, 154, 185, 44, 28, [9, 9, 13, 13]); k.stroke();
  });
  // gorro y bufanda
  const tejido = (k, trazo, caja, c0, c1) => { k.save(); trazo(); k.clip(); k.fillStyle = T.lineal(k, caja[0], caja[1], caja[0] + caja[2], caja[1] + caja[3], [[0, c0], [1, c1]]); k.fillRect(...caja); for (let x = caja[0] - caja[3]; x < caja[0] + caja[2]; x += 4) { k.strokeStyle = "rgba(0,0,0,.12)"; k.lineWidth = 1.2; k.beginPath(); k.moveTo(x, caja[1]); k.lineTo(x + caja[3] * 0.4, caja[1] + caja[3]); k.stroke(); } k.restore(); };
  imagenes.abrigo = recorte(K, (k) => {
    // bufanda
    const vuelta = () => { k.beginPath(); k.moveTo(238, 204); k.bezierCurveTo(246, 232, 222, 262, 182, 274); k.lineTo(170, 256); k.bezierCurveTo(204, 246, 222, 226, 218, 200); k.closePath(); };
    const punta = () => { T.caja(k, 196, 258, 24, 62, 3); };
    T.conSombra(k, () => { k.fillStyle = "#000"; punta(); k.fill(); vuelta(); k.fill(); }, { blur: 5, dx: 2, dy: 3, color: "rgba(0,0,0,.4)" });
    tejido(k, punta, [196, 258, 24, 62], "#e2463e", "#a82a2a"); k.fillStyle = "#f6ead2"; k.fillRect(196, 296, 24, 6); k.fillRect(196, 306, 24, 3);
    for (let x = 197; x < 220; x += 4) { k.strokeStyle = "#c93a34"; k.lineWidth = 2; k.beginPath(); k.moveTo(x + 1, 320); k.lineTo(x + 1, 327); k.stroke(); }
    tejido(k, vuelta, [166, 196, 84, 82], "#ee5a4e", "#b02e2c");
    k.save(); vuelta(); k.clip(); k.strokeStyle = "#f6ead2"; k.lineWidth = 5; k.beginPath(); k.moveTo(229, 202); k.bezierCurveTo(236, 230, 214, 256, 176, 266); k.stroke(); k.restore();
    // gorro con pompón
    const gorro = () => { k.beginPath(); k.moveTo(150, 180); k.bezierCurveTo(152, 146, 226, 138, 238, 200); k.bezierCurveTo(214, 182, 180, 176, 150, 180); k.closePath(); };
    const vincha = () => { k.beginPath(); k.moveTo(146, 172); k.bezierCurveTo(180, 164, 220, 172, 243, 196); k.lineTo(239, 210); k.bezierCurveTo(214, 190, 180, 182, 148, 188); k.closePath(); };
    T.conSombra(k, () => { k.fillStyle = "#000"; gorro(); k.fill(); }, { blur: 4, dx: 1, dy: 3, color: "rgba(0,0,0,.4)" });
    tejido(k, gorro, [146, 140, 96, 64], "#f0b93a", "#c8861c");
    tejido(k, vincha, [144, 162, 102, 50], "#fbf1dc", "#d9c7a4");
    k.fillStyle = T.radial(k, 197, 146, 12, [[0, "#ffffff"], [1, "#d9c7a4"]], 194, 142); T.disco(k, 197, 146, 11); k.fill();
    for (let i = 0; i < 40; i++) { const a = az() * 7, r = 7 + az() * 5; k.strokeStyle = "rgba(160,130,90,.35)"; k.lineWidth = 0.8; k.beginPath(); k.moveTo(197 + Math.cos(a) * r * 0.5, 146 + Math.sin(a) * r * 0.5); k.lineTo(197 + Math.cos(a) * r, 146 + Math.sin(a) * r); k.stroke(); }
  });
  // paraguas (va detrás del carpincho)
  imagenes.paraguas = recorte([84, 112, 282, 150], (k) => {
    k.strokeStyle = T.lineal(k, 222, 0, 228, 0, [[0, "#d9dee2"], [1, "#6a737b"]]); k.lineWidth = 4; k.beginPath(); k.moveTo(225, 128); k.lineTo(225, 262); k.stroke();
    const cx = 225, cy = 184, rx = 132, ry = 58;
    const copa = () => { k.beginPath(); k.moveTo(cx - rx, cy); k.bezierCurveTo(cx - rx, cy - ry * 1.32, cx + rx, cy - ry * 1.32, cx + rx, cy); for (let i = 5; i >= 0; i--) { const x0 = cx - rx + (2 * rx * (i + 1)) / 6, x1 = cx - rx + (2 * rx * i) / 6; k.quadraticCurveTo((x0 + x1) / 2, cy - 15, x1, cy); } k.closePath(); };
    T.conSombra(k, () => { k.fillStyle = "#000"; copa(); k.fill(); }, { blur: 8, dx: 0, dy: 6, color: "rgba(0,0,0,.35)" });
    k.fillStyle = "#e2493f"; copa(); k.fill();
    k.save(); copa(); k.clip();
    for (let i = 0; i < 6; i++) { const x0 = cx - rx + (2 * rx * i) / 6, x1 = x0 + (2 * rx) / 6; k.fillStyle = i % 2 ? "#f7ecd4" : "#e2493f"; k.beginPath(); k.moveTo(cx, cy - ry * 1.05); k.quadraticCurveTo((cx + x0) / 2 - (cx - x0) * 0.25, cy - ry * 0.9, x0, cy + 4); k.lineTo(x1, cy + 4); k.quadraticCurveTo((cx + x1) / 2 - (cx - x1) * 0.25, cy - ry * 0.9, cx, cy - ry * 1.05); k.closePath(); k.fill(); }
    k.fillStyle = T.lineal(k, cx - rx, cy - ry, cx + rx, cy, [[0, "rgba(255,255,255,.28)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.3)"]]); k.fillRect(cx - rx, cy - ry * 1.4, rx * 2, ry * 1.5);
    k.fillStyle = T.lineal(k, 0, cy - 22, 0, cy, [[0, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.22)"]]); k.fillRect(cx - rx, cy - 22, rx * 2, 24);
    k.restore();
    k.fillStyle = "#8d969e"; T.caja(k, cx - 2.5, cy - ry * 1.05 - 11, 5, 14, 2.5); k.fill();
  });
  // vapor del mate y zetas del sueño
  imagenes.vapor = (() => { const c = T.lienzo(26, 44), k = T.g(c); k.strokeStyle = "rgba(255,255,255,.75)"; k.lineWidth = 3.4; k.lineCap = "round"; k.filter = "blur(1.6px)"; k.beginPath(); k.moveTo(13, 40); k.bezierCurveTo(2, 30, 24, 22, 12, 6); k.stroke(); return c; })();
  [16, 22, 30].forEach((tam, i) => { const c = T.lienzo(34, 34), k = T.g(c); T.texto(k, "z", 17, 16, { fuente: "fredoka600", tam, color: "#EAF0FF" }); imagenes["zeta" + i] = c; });

  // ---------- pasto de adelante ----------
  imagenes.pasto = (() => { const c = T.lienzo(480, 70), k = T.g(c), r = T.azar(8);
    for (let i = 0; i < 150; i++) { const x = r() * 480, h = 56 * (0.4 + r() * 0.6), w = 1.8 + r() * 2.6, d = (r() - 0.5) * 20; k.fillStyle = ["#2a5a22", "#356b28", "#1f4a1b", "#467f30"][Math.floor(r() * 4)];
      k.beginPath(); k.moveTo(x - w, 70); k.quadraticCurveTo(x - w * 0.4 + d * 0.3, 70 - h * 0.6, x + d, 70 - h); k.quadraticCurveTo(x + w * 0.6 + d * 0.3, 70 - h * 0.6, x + w, 70); k.closePath(); k.fill(); }
    return c; })();

  // ---------- clima ----------
  imagenes.lluvia = CL_P.lluvia(450, 450, 210, { semilla: 4, largo: 22, incl: 4, alfa: 0.55 });
  imagenes.nieve_lejos = CL_P.nieve(490, 450, 170, { semilla: 6, rmin: 0.7, rmax: 1.5, alfa: 0.85 });
  imagenes.nieve_cerca = CL_P.nieve(490, 450, 70, { semilla: 9, rmin: 1.7, rmax: 3.2, alfa: 0.95 });
  const nb = T.lienzo(450, 450), gnb = T.g(nb); gnb.fillStyle = T.lineal(gnb, 0, 0, 0, 450, [[0, "rgba(214,220,226,.3)"], [0.5, "rgba(228,232,236,.7)"], [1, "rgba(214,220,226,.5)"]]); gnb.fillRect(0, 0, 450, 450);
  imagenes.niebla = nb;

  // ---------- ambiente: el contorno del carpincho dormido ----------
  const a = T.lienzo(), ga = T.g(a), linea = "rgba(214,170,120,.62)";
  ga.strokeStyle = linea; ga.lineWidth = 3; cuerpo(ga); ga.stroke(); ga.fillStyle = "#000"; cuerpo(ga); ga.fill();
  ga.strokeStyle = linea; cabeza(ga); ga.stroke(); ga.beginPath(); ga.ellipse(216, 178, 10.5, 12, 0.35, 0, 7); ga.stroke(); ga.fillStyle = "#000"; cabeza(ga); ga.fill();
  ga.lineWidth = 1.5; ga.lineCap = "round"; ga.beginPath(); ga.moveTo(168.5, 198.5); ga.quadraticCurveTo(176, 204, 183.5, 198.5); ga.stroke();
  ga.beginPath(); ga.moveTo(100, 240); ga.bezierCurveTo(118, 247, 140, 246, 154, 239); ga.stroke();
  ga.beginPath(); ga.ellipse(104, 214, 2.6, 4.2, 0.25, 0, 7); ga.stroke();
  ga.fillStyle = "#000"; ga.beginPath(); ga.ellipse(150, 350, 22, 27, 0, 0, 7); ga.fill();
  ga.beginPath(); ga.moveTo(134, 326); ga.bezierCurveTo(122, 340, 126, 374, 150, 376); ga.bezierCurveTo(174, 374, 178, 340, 166, 326); ga.closePath(); ga.stroke(); ga.beginPath(); ga.moveTo(152, 322); ga.lineTo(131, 250); ga.stroke();
  ga.beginPath(); ga.moveTo(60, 377); ga.lineTo(390, 377); ga.strokeStyle = "rgba(214,170,120,.3)"; ga.stroke();
  imagenes.amb = a;

  // ---------- escena ----------
  const lluvioso = [T.clima.LLUVIA, T.clima.TORMENTA];
  const abrigado = `(${T.clima.es(T.clima.NIEVE)} || ${CL_P.frio(10)})`;
  const dormido = `clamp((0.5 - ${T.luz.DIA}) * 20, 0, 1)`;
  const parpadeo = `clamp(${dormido} + clamp((${T.anim.ciclo(5)} - 0.95) * 1000, 0, 1), 0, 1) * 255`;
  const sube = (nombre, recurso, x, y, w, h, periodo, fase, dx, dy, alfa) => T.xml.imagen(nombre, recurso, { x, y, w, h, alpha: 0,
    extra: T.xml.transform("x", `${x} + (${T.anim.ciclo(periodo, fase)}) * ${dx}`) + T.xml.transform("y", `${y} + (${T.anim.ciclo(periodo, fase)}) * ${dy}`) + T.xml.transform("alpha", `sin((${T.anim.ciclo(periodo, fase)}) * 3.14159) * ${alfa}`) });
  const velo = (nombre, color, alfa) => `<PartDraw name="${nombre}" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="${color}"/></Rectangle>${T.xml.transform("alpha", alfa)}</PartDraw>`;
  const enK = { x: K[0], y: K[1], w: K[2], h: K[3] };
  const partes = [
    T.xml.imagen("cielo", "cielo", enCielo),
    T.xml.imagen("ocaso", "ocaso", { ...enCielo, alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo()) }),
    T.xml.imagen("noche", "noche", { ...enCielo, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    CL_P.astro("sol", "sol", 130, { x0: 40, x1: 410, base: 236, alto: 92, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }),
    CL_P.astro("luna", "luna", 104, { x0: 40, x1: 410, base: 236, alto: 92, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    T.xml.grupo("nubes_g", [T.xml.cinta("nubes", "nubes", { x: -450, y: 40, w: 900, h: 130, dx: 450, ciclo: T.anim.cicloLento(3) })], { extra: T.xml.transform("alpha", `235 - (1 - ${T.luz.DIA}) * 150`) }),
    T.clima.capa("cubierto", CL_P.MAL_TIEMPO, [
      T.xml.imagen("velo", "velo", enCielo),
      T.xml.cinta("nubarrones", "nubarrones", { x: -450, y: 0, w: 900, h: 230, dx: 450, ciclo: T.anim.ciclo(60) }),
    ]),
    `<PartDraw name="relampago" x="0" y="0" width="450" height="250" alpha="0"><Rectangle x="0" y="0" width="450" height="250"><Fill color="#F2F6FF"/></Rectangle>${T.xml.transform("alpha", CL_P.relampago(225))}</PartDraw>`,
    T.xml.imagen("paisaje", "paisaje"),
    T.xml.cinta("brillos", "brillos", { x: -450, y: 244, w: 900, h: 90, dx: 450, ciclo: T.anim.ciclo(30) }),
    T.xml.imagen("juncos_izq", "juncos_izq", { x: 6, y: 190, w: 100, h: 170, pivotX: 0.5, pivotY: 1, extra: T.xml.transform("angle", `${T.anim.onda(6)} * 2.4`) }),
    T.xml.imagen("juncos_der", "juncos_der", { x: 356, y: 180, w: 100, h: 170, pivotX: 0.5, pivotY: 1, extra: T.xml.transform("angle", `${T.anim.onda(5, 0.3)} * 2.8`) }),
    T.xml.imagen("cartel", "cartel", { x: 346, y: 244, w: 90, h: 100 }),
    ...CL_P.rotulo("temp", 354, 253, 72, 34, CL_P.TEMP(), { fuente: "letra", tam: 25, color: "#5A3418", alfaSombra: 0, si: CL_P.HAY_CLIMA }),
    T.clima.capa("lluvia", lluvioso, [T.xml.cinta("lluvia_img", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
    T.clima.capa("nieve_atras", [T.clima.NIEVE], [T.xml.cinta("nieve_lejos", "nieve_lejos", { x: -20, y: -450, w: 490, h: 900, dy: 450, ciclo: T.anim.ciclo(15) })]),
    T.xml.grupo("carpincho", [
      T.clima.capa("con_paraguas", lluvioso, [T.xml.imagen("paraguas", "paraguas", { x: 84, y: 112, w: 282, h: 150 })]),
      T.xml.imagen("bicho", "bicho", enK),
      T.xml.imagen("parpado", "parpado", { x: 164, y: 188, w: 24, h: 22, alpha: 0, extra: T.xml.transform("alpha", parpadeo) }),
      T.xml.imagen("anteojos", "anteojos", { x: 138, y: 180, w: 90, h: 38, alpha: 0, extra: T.xml.transform("alpha", `${T.clima.es(T.clima.DESPEJADO)} ? (1 - ${dormido}) * ${T.luz.DIA} * 255 : 0`) }),
      T.xml.imagen("abrigo", "abrigo", { ...enK, alpha: 0, extra: T.xml.transform("alpha", `${abrigado} ? 255 : 0`) }),
    ], { pivotX: 0.5, pivotY: 0.836, extra: T.xml.transform("scaleY", `1 + ${T.anim.onda(4)} * 0.012`) + T.xml.transform("scaleX", `1 - ${T.anim.onda(4)} * 0.006`) }),
    sube("vapor0", "vapor", 136, 280, 26, 44, 3, 0, 5, -30, 200),
    sube("vapor1", "vapor", 142, 284, 26, 44, 3, 0.5, -6, -34, 170),
    T.xml.imagen("pasto", "pasto", { x: -15, y: 384, w: 480, h: 70, extra: T.xml.transform("x", `-15 + ${T.anim.onda(5)} * 5`) }),
    velo("tibio", "#FF7A3C", `${T.luz.CREPUSCULO} * 34`),
    velo("oscuro", "#050E2A", T.luz.noche(118)),
    T.clima.capa("niebla", [T.clima.NIEBLA], [T.xml.imagen("niebla_img", "niebla")]),
    T.clima.capa("nieve_adelante", [T.clima.NIEVE], [T.xml.imagen("nieve_cerca", "nieve_cerca", { x: -20, y: -450, w: 490, h: 900, extra: T.xml.transform("y", `-450 + (${T.anim.ciclo(6)}) * 450`) + T.xml.transform("x", `-20 + ${T.anim.onda(6)} * 14`) })]),
    T.xml.grupo("zetas", [0, 1, 2].map((i) => sube("zeta" + i, "zeta" + i, 226 + i * 4, 150, 34, 34, 6, i / 3, 44, -46, 235)), { alpha: 0, extra: T.xml.transform("alpha", `${dormido} * 255`) }),
    ...CL_P.hora("hora", 85, 30, 280, 84, { fuente: "letra", tam: 78, color: "#FFFFFF", alfaSombra: 105, dy: 3 }),
  ];
  const ambiente = [
    T.xml.imagen("amb", "amb"),
    T.xml.texto("hora_amb", 85, 30, 280, 84, T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 78, color: "#D9C9B0" }),
  ];
  return {
    ficha: { nombre: "Carpincho", descripcion: "Un carpincho tomando mate a la orilla de la laguna: respira, parpadea y sale vapor del mate. Con sol se pone anteojos, si llueve abre el paraguas y con frío o nieve se abriga con gorro y bufanda. De noche duerme bajo la luna.", estilo: "Animada", acento: "#C98F56" },
    tipo: "DIGITAL", comentario: "Carpincho que se viste según [WEATHER.CONDITION] y [WEATHER.TEMPERATURE], duerme de noche (T.luz) y respira con [SECOND_MILLISECOND].",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "fredoka600.ttf", texto: "0123456789:°-" } },
  };
});
