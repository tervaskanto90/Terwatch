// Parrilla: una parrilla redonda vista desde arriba. Las brasas laten debajo de los fierros (más pasos, más brasas),
// el humo se va de costado y la hora está marcada a fuego en una tabla de madera: de noche las cifras quedan al rojo.
// Si llueve o nieva, las gotas chisporrotean sobre la parrilla.
T.cara("parrilla", () => {
  const C = T.C, imagenes = {};
  const lienzo = (w, h, fn) => { const c = T.lienzo(w, h); fn(T.g(c)); return c; };
  const R = 204;                                             // hasta dónde llega la parrilla (después viene el aro)

  // ---------- el lecho de brasas ----------
  imagenes.brasas = CL_P.redondo(lienzo(450, 450, (g) => {
    const az = T.azar(5);
    g.fillStyle = T.radial(g, C, C, 230, [[0, "#ff8a1e"], [0.5, "#e2470c"], [0.85, "#8a1c04"], [1, "#3a0a02"]]); g.fillRect(0, 0, 450, 450);
    for (let i = 0; i < 60; i++) { const x = az() * 450, y = az() * 450, r = 10 + az() * 26; g.fillStyle = T.radial(g, x, y, r, [[0, "rgba(255,225,120,.55)"], [1, "rgba(255,200,80,0)"]]); T.disco(g, x, y, r); g.fill(); }
    // carbones: bultos oscuros con ceniza arriba; entre ellos se ve el fuego
    for (let i = 0; i < 330; i++) {
      const x = az() * 450, y = az() * 450, r = 9 + az() * 13, n = 6 + Math.floor(az() * 3), giro = az() * 7;
      const forma = (k) => { g.beginPath(); for (let j = 0; j < n; j++) { const a = giro + (j / n) * Math.PI * 2, rr = r * k * (0.72 + ((j * 7 + i) % 5) * 0.07); g[j ? "lineTo" : "moveTo"](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); };
      forma(1); g.fillStyle = T.radial(g, x, y, r, [[0, "#3b3532"], [0.7, "#1c1716"], [1, "#0c0908"]], x - r * 0.3, y - r * 0.35); g.fill();
      g.strokeStyle = `rgba(255,${110 + az() * 90},30,${0.25 + az() * 0.4})`; g.lineWidth = 1; forma(1); g.stroke();
      if (az() < 0.55) { forma(0.55); g.fillStyle = `rgba(${150 + az() * 60},${145 + az() * 55},${140 + az() * 50},${0.12 + az() * 0.2})`; g.fill(); }
    }
    g.fillStyle = T.radial(g, C, C, 225, [[0, "rgba(0,0,0,0)"], [0.7, "rgba(0,0,0,.1)"], [1, "rgba(0,0,0,.55)"]]); g.fillRect(0, 0, 450, 450);
  }));
  // resplandores que laten (a media resolución: son manchas suaves)
  const resplandor = (semilla, n, tono) => CL_P.mitad(lienzo(450, 450, (g) => { const az = T.azar(semilla);
    for (let i = 0; i < n; i++) { const a = az() * 7, d = Math.sqrt(az()) * 190, x = C + Math.cos(a) * d, y = C + Math.sin(a) * d, r = 26 + az() * 44;
      g.fillStyle = T.radial(g, x, y, r, [[0, `rgba(${tono},.78)`], [0.35, `rgba(${tono},.36)`], [1, `rgba(${tono},0)`]]); T.disco(g, x, y, r); g.fill(); } }));
  imagenes.fuego_a = resplandor(3, 13, "255,170,50"); imagenes.fuego_b = resplandor(11, 13, "255,120,30"); imagenes.fuego_c = resplandor(23, 16, "255,205,90");

  // ---------- fierros, comida y aro ----------
  imagenes.parrilla = CL_P.redondo(lienzo(450, 450, (g) => {
    const az = T.azar(9);
    // fierros redondos, con dos travesaños
    g.save(); T.disco(g, C, C, R); g.clip();
    for (const x of [130, 320]) { g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(x + 2, 0, 8, 450); g.fillStyle = T.lineal(g, x, 0, x + 7, 0, [[0, "#5c6064"], [0.35, "#9aa0a6"], [1, "#1c1e20"]]); g.fillRect(x, 0, 7, 450); }
    for (let y = 12; y < 450; y += 15) {
      g.fillStyle = "rgba(0,0,0,.42)"; g.fillRect(0, y + 3, 450, 6);
      g.fillStyle = T.lineal(g, 0, y, 0, y + 6, [[0, "#6a6e72"], [0.3, "#b8bec4"], [0.55, "#565a5e"], [1, "#141516"]]); g.fillRect(0, y, 450, 6);
      for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(0,0,0,${0.15 + az() * 0.3})`; g.fillRect(az() * 450, y, 6 + az() * 30, 6); }       // tizne
      g.fillStyle = "rgba(255,140,40,.2)"; g.fillRect(0, y + 5, 450, 1);                                                             // el fuego los ilumina de abajo
    }
    g.restore();

    const sombra = (fn, blur = 7, dy = 5) => T.conSombra(g, () => { g.fillStyle = "#000"; fn(); g.fill(); }, { blur, dx: 2, dy, color: "rgba(0,0,0,.62)" });
    const marcas = (trazo, x0, y0, x1, y1, paso = 15, ang = 0) => { g.save(); trazo(); g.clip(); g.translate((x0 + x1) / 2, (y0 + y1) / 2); g.rotate(ang); g.strokeStyle = "rgba(20,8,2,.55)"; g.lineWidth = 3.4; for (let y = -200; y < 200; y += paso) { g.beginPath(); g.moveTo(-200, y); g.lineTo(200, y); g.stroke(); } g.restore(); };
    const brillo = (trazo, x, y, r, a = 0.4) => { g.save(); trazo(); g.clip(); g.fillStyle = T.radial(g, x, y, r, [[0, `rgba(255,235,200,${a})`], [1, "rgba(255,235,200,0)"]]); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };

    // dos chorizos (arriba a la izquierda)
    const chorizo = (x0, y0, x1, y1, cx, cy) => {
      const camino = () => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); };
      g.lineCap = "round";
      T.conSombra(g, () => { camino(); g.strokeStyle = "#000"; g.lineWidth = 25; g.stroke(); }, { blur: 7, dx: 2, dy: 5, color: "rgba(0,0,0,.62)" });
      camino(); g.strokeStyle = "#4a1a0e"; g.lineWidth = 26; g.stroke();
      camino(); g.strokeStyle = T.lineal(g, x0, y0 - 14, x1, y1 + 14, [[0, "#c8553a"], [0.5, "#a23a22"], [1, "#6f2414"]]); g.lineWidth = 23; g.stroke();
      g.save(); g.translate(-2.5, -4); camino(); g.strokeStyle = "rgba(255,190,150,.4)"; g.lineWidth = 5; g.filter = "blur(1.6px)"; g.stroke(); g.restore();
      // marcas de la parrilla y pintitas de grasa
      for (let t = 0.12; t < 0.95; t += 0.15) { const u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1; g.strokeStyle = "rgba(30,10,4,.6)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 9, y + 2); g.lineTo(x + 9, y - 2); g.stroke(); }
      for (let i = 0; i < 26; i++) { const t = az(), u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1 + (az() - 0.5) * 16, y = u * u * y0 + 2 * u * t * cy + t * t * y1 + (az() - 0.5) * 16; g.fillStyle = `rgba(255,225,200,${0.2 + az() * 0.3})`; T.disco(g, x, y, 0.7 + az()); g.fill(); }
      for (const [x, y] of [[x0, y0], [x1, y1]]) { g.fillStyle = "#3a140a"; T.disco(g, x + (x < cx ? -12 : 12), y + (y < cy ? -3 : 3), 3.4); g.fill(); }
    };
    chorizo(72, 150, 150, 84, 100, 104); chorizo(108, 176, 184, 110, 136, 132);

    // tira de asado (arriba a la derecha)
    g.save(); g.translate(318, 124); g.rotate(0.62);
    const tira = () => T.caja(g, -66, -19, 132, 38, 8);
    sombra(tira);
    tira(); g.fillStyle = T.lineal(g, 0, -19, 0, 19, [[0, "#9a4a2a"], [0.5, "#7a3418"], [1, "#4f1f0c"]]); g.fill();
    g.fillStyle = "#e9cf9a"; T.caja(g, -66, -19, 132, 7, [8, 8, 0, 0]); g.fill(); g.fillStyle = "rgba(190,120,40,.5)"; T.caja(g, -66, -14, 132, 3, 0); g.fill();
    for (let x = -52; x < 60; x += 26) { g.fillStyle = "rgba(40,14,4,.5)"; g.beginPath(); g.ellipse(x + 1, 3.5, 8.5, 9.5, 0, 0, 7); g.fill(); g.fillStyle = T.radial(g, x, 2, 9, [[0, "#fff6e2"], [0.6, "#eadab6"], [1, "#b99a6a"]], x - 2, 0); g.beginPath(); g.ellipse(x, 2, 7.5, 8.5, 0, 0, 7); g.fill(); g.fillStyle = "rgba(170,70,60,.5)"; g.beginPath(); g.ellipse(x, 2, 3, 3.6, 0, 0, 7); g.fill(); }
    marcas(tira, -66, -19, 66, 19, 14, -0.62);
    brillo(tira, -30, -10, 50, 0.3);
    g.restore();

    // provoleta en su sartencita de hierro (abajo a la derecha)
    const px = 332, py = 322;
    g.save(); g.translate(px, py); g.rotate(0.75); sombra(() => T.caja(g, 30, -7, 50, 14, 6), 6, 4); T.caja(g, 30, -7, 50, 14, 6); g.fillStyle = T.lineal(g, 0, -7, 0, 7, [[0, "#4a4c50"], [1, "#151617"]]); g.fill(); g.fillStyle = "#0a0a0b"; T.disco(g, 72, 0, 3); g.fill(); g.restore();
    sombra(() => T.disco(g, px, py, 46));
    T.disco(g, px, py, 46); g.fillStyle = T.radial(g, px, py, 46, [[0, "#2a2b2d"], [0.8, "#1a1b1c"], [0.9, "#4c4f53"], [1, "#101112"]]); g.fill();
    const queso = () => T.disco(g, px, py, 37);
    queso(); g.fillStyle = T.radial(g, px, py, 38, [[0, "#ffe38a"], [0.6, "#f6c85a"], [1, "#d99a2c"]], px - 8, py - 10); g.fill();
    g.save(); queso(); g.clip();
    for (let i = 0; i < 16; i++) { const a = az() * 7, d = az() * 32, r = 4 + az() * 9; g.fillStyle = `rgba(${170 + az() * 40},${90 + az() * 40},20,${0.3 + az() * 0.35})`; g.beginPath(); g.ellipse(px + Math.cos(a) * d, py + Math.sin(a) * d, r, r * 0.7, az() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 46; i++) { const a = az() * 7, d = az() * 34; g.fillStyle = az() < 0.7 ? "rgba(60,110,40,.85)" : "rgba(200,40,20,.85)"; g.fillRect(px + Math.cos(a) * d, py + Math.sin(a) * d, 1.6 + az() * 1.6, 1 + az()); }
    g.strokeStyle = "rgba(120,60,10,.5)"; g.lineWidth = 3; T.disco(g, px, py, 36); g.stroke();
    g.restore(); brillo(queso, px - 12, py - 14, 26, 0.5);

    // morrón con huevo (abajo a la izquierda)
    g.save(); g.translate(120, 322); g.rotate(-0.6);
    const morron = () => { g.beginPath(); g.moveTo(-44, -6); g.bezierCurveTo(-46, -34, -10, -36, 6, -30); g.bezierCurveTo(30, -38, 50, -22, 46, 2); g.bezierCurveTo(48, 26, 20, 36, 2, 30); g.bezierCurveTo(-20, 38, -46, 24, -44, -6); g.closePath(); };
    sombra(morron);
    morron(); g.fillStyle = T.radial(g, 0, 0, 52, [[0, "#f04a32"], [0.7, "#d3261a"], [1, "#8a120c"]], -12, -14); g.fill();
    g.strokeStyle = "rgba(60,8,4,.55)"; g.lineWidth = 2.4; morron(); g.stroke();
    g.fillStyle = T.lineal(g, -58, 0, -40, 0, [[0, "#3f7a2a"], [1, "#6aa83c"]]); T.caja(g, -58, -8, 18, 12, 5); g.fill();
    g.fillStyle = "#fffdf6"; g.beginPath(); g.moveTo(-30, -2); g.bezierCurveTo(-32, -24, -4, -26, 6, -20); g.bezierCurveTo(26, -26, 38, -10, 34, 4); g.bezierCurveTo(36, 20, 14, 26, 2, 20); g.bezierCurveTo(-16, 26, -32, 16, -30, -2); g.fill();
    g.strokeStyle = "rgba(200,150,80,.6)"; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = T.radial(g, 2, -2, 13, [[0, "#ffd24a"], [0.7, "#ffb01a"], [1, "#e08a00"]], -2, -6); T.disco(g, 2, -2, 12); g.fill(); g.fillStyle = "rgba(255,255,255,.75)"; g.beginPath(); g.ellipse(-2, -7, 4, 2.2, -0.5, 0, 7); g.fill();
    brillo(morron, -20, -22, 22, 0.45);
    g.restore();

    // bife con sus marcas (abajo)
    g.save(); g.translate(226, 380); g.rotate(0.06);
    const bife = () => { g.beginPath(); g.moveTo(-54, 0); g.bezierCurveTo(-56, -24, -20, -28, 4, -24); g.bezierCurveTo(34, -28, 58, -16, 54, 4); g.bezierCurveTo(52, 22, 22, 26, -4, 24); g.bezierCurveTo(-30, 26, -52, 20, -54, 0); g.closePath(); };
    sombra(bife);
    bife(); g.fillStyle = "#ead9a8"; g.fill();
    g.save(); g.scale(0.9, 0.84); g.translate(4, 2); bife(); g.fillStyle = T.lineal(g, 0, -26, 0, 26, [[0, "#9a4a2c"], [0.5, "#7c351a"], [1, "#55220e"]]); g.fill(); g.restore();
    marcas(bife, -54, -26, 54, 26, 13, 0.7); marcas(bife, -54, -26, 54, 26, 13, -0.7);
    brillo(bife, -18, -10, 40, 0.3);
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + az() * 0.4})`; T.disco(g, -40 + az() * 80, -16 + az() * 32, 0.6 + az() * 0.7); g.fill(); }   // sal gruesa
    g.restore();

    // el aro de chapa enlozada
    T.aro(g, C, C, R, 226); g.fillStyle = "#101113"; g.fill("evenodd");
    g.save(); T.aro(g, C, C, R, 226); g.clip("evenodd");
    g.fillStyle = T.conico(g, C, C, -45, [[0, "rgba(255,255,255,.5)"], [0.07, "rgba(255,255,255,.08)"], [0.25, "rgba(0,0,0,.2)"], [0.45, "rgba(255,255,255,.06)"], [0.52, "rgba(255,255,255,.26)"], [0.6, "rgba(255,255,255,.04)"], [0.8, "rgba(0,0,0,.3)"], [0.93, "rgba(255,255,255,.1)"], [1, "rgba(255,255,255,.5)"]]); g.fillRect(0, 0, 450, 450);
    g.restore();
    g.strokeStyle = "rgba(255,150,50,.55)"; g.lineWidth = 2; T.disco(g, C, C, R + 1); g.stroke();
    g.strokeStyle = "rgba(0,0,0,.8)"; g.lineWidth = 1.5; T.disco(g, C, C, R + 3.5); g.stroke();
  }));

  // ---------- la tabla de madera con la hora a fuego ----------
  const TB = 88;
  imagenes.tabla = lienzo(200, 200, (g) => {
    const c = 100;
    T.conSombra(g, () => { g.fillStyle = "#000"; T.disco(g, c, c, TB); g.fill(); }, { blur: 9, dx: 2, dy: 6, color: "rgba(0,0,0,.7)" });
    CL_P.madera(g, () => T.disco(g, c, c, TB), [c - TB, c - TB, TB * 2, TB * 2], { claro: "#e6c28a", oscuro: "#c0935a", semilla: 31, vetas: 110 });
    g.save(); T.disco(g, c, c, TB); g.clip();
    g.fillStyle = T.radial(g, c, c, TB, [[0, "rgba(255,240,210,.22)"], [0.8, "rgba(255,240,210,0)"], [1, "rgba(60,30,8,.4)"]], c - 26, c - 30); g.fillRect(0, 0, 200, 200);
    const az = T.azar(4); for (let i = 0; i < 16; i++) { const x = 30 + az() * 140, y = 30 + az() * 140, l = 14 + az() * 40, a = az() * 3; g.strokeStyle = "rgba(90,55,20,.22)"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }   // marcas de cuchillo
    g.restore();
    // canaleta para el jugo
    g.strokeStyle = "rgba(80,45,14,.5)"; g.lineWidth = 4; T.disco(g, c, c, TB - 9); g.stroke(); g.strokeStyle = "rgba(255,235,200,.4)"; g.lineWidth = 1; T.disco(g, c, c, TB - 6.5); g.stroke();
    g.strokeStyle = "rgba(70,38,10,.7)"; g.lineWidth = 1.4; T.disco(g, c, c, TB - 0.7); g.stroke();
    T.texto(g, "BRASAS", c, c + 39, { fuente: "bebas", tam: 11, color: "rgba(74,36,10,.85)", espaciado: 2.4 });
  });

  // ---------- humo, chisporroteo y noche ----------
  imagenes.humo = lienzo(150, 150, (g) => { const az = T.azar(6); g.filter = "blur(9px)"; for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(235,235,240,${0.2 + az() * 0.16})`; T.disco(g, 40 + az() * 70, 40 + az() * 70, 16 + az() * 22); g.fill(); } });
  for (let k = 0; k < 3; k++) imagenes["chispa" + k] = lienzo(450, 450, (g) => { const az = T.azar(40 + k);
    for (let i = 0; i < 16; i++) { const a = az() * 7, d = Math.sqrt(az()) * 195, x = C + Math.cos(a) * d, y = C + Math.sin(a) * d, r = 3 + az() * 5;
      g.fillStyle = T.radial(g, x, y, r * 2, [[0, "rgba(255,255,255,.85)"], [0.4, "rgba(240,245,255,.35)"], [1, "rgba(240,245,255,0)"]]); T.disco(g, x, y, r * 2); g.fill();
      g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 0.9; for (let j = 0; j < 5; j++) { const b = az() * 7; g.beginPath(); g.moveTo(x + Math.cos(b) * r, y + Math.sin(b) * r); g.lineTo(x + Math.cos(b) * r * 2.2, y + Math.sin(b) * r * 2.2); g.stroke(); } } });
  imagenes.gotas = CL_P.lluvia(450, 450, 150, { semilla: 4, largo: 9, incl: 1.5, alfa: 0.5, grosor: 1.3 });
  imagenes.copos = CL_P.nieve(450, 450, 110, { semilla: 7, rmin: 1, rmax: 2.6, alfa: 0.9 });
  imagenes.noche = CL_P.mitad(lienzo(450, 450, (g) => { g.fillStyle = T.radial(g, C, C, 230, [[0, "rgba(6,4,10,.5)"], [0.6, "rgba(6,4,10,.62)"], [1, "rgba(4,2,8,.8)"]]); g.fillRect(0, 0, 450, 450); }));
  imagenes.calor = CL_P.mitad(lienzo(450, 450, (g) => { g.fillStyle = T.radial(g, C, C, 225, [[0, "rgba(255,120,30,0)"], [0.42, "rgba(255,120,30,0)"], [0.7, "rgba(255,110,30,.3)"], [1, "rgba(255,90,20,.12)"]]); g.fillRect(0, 0, 450, 450); }));

  // ---------- ambiente: la tabla y unos fierros apenas marcados ----------
  imagenes.amb = lienzo(450, 450, (g) => {
    g.save(); T.aro(g, C, C, TB + 8, R - 4); g.clip("evenodd"); g.strokeStyle = "rgba(200,110,50,.2)"; g.lineWidth = 1.2; for (let y = 30; y < 450; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); } g.restore();
    g.strokeStyle = "rgba(220,120,50,.6)"; g.lineWidth = 1.6; T.disco(g, C, C, TB); g.stroke(); g.strokeStyle = "rgba(220,120,50,.35)"; g.lineWidth = 1.2; T.disco(g, C, C, R); g.stroke();
  });

  // ---------- escena ----------
  const late = (nombre, expr) => T.xml.imagen(nombre, nombre, { extra: T.xml.transform("alpha", expr) });
  const mojado = [T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE];
  const deriva = (nombre, x, y, periodo, fase, dx, dy, alfa) => T.xml.imagen(nombre, "humo", { x, y, w: 150, h: 150, alpha: 0,
    extra: T.xml.transform("x", `${x} + (${T.anim.ciclo(periodo, fase)}) * ${dx}`) + T.xml.transform("y", `${y} + (${T.anim.ciclo(periodo, fase)}) * ${dy}`) + T.xml.transform("alpha", `sin((${T.anim.ciclo(periodo, fase)}) * 3.14159) * ${alfa}`) });
  const velo = (nombre, color, alfa) => `<PartDraw name="${nombre}" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="${color}"/></Rectangle>${T.xml.transform("alpha", alfa)}</PartDraw>`;
  const hora = () => T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const pasos = () => T.xml.plantilla("%d%%", ["[STEP_PERCENT]"]);
  const partes = [
    T.xml.imagen("brasas", "brasas"),
    late("fuego_a", `150 + ${T.anim.onda(4)} * 90`),
    late("fuego_b", `150 + ${T.anim.onda(5, 0.3)} * 90`),
    late("fuego_c", `clamp([STEP_PERCENT], 0, 100) * 2 + 30 + ${T.anim.onda(6, 0.6)} * 25`),
    T.xml.imagen("parrilla", "parrilla"),
    T.xml.imagen("calor", "calor", { alpha: 0, extra: T.xml.transform("alpha", `(1 - ${T.luz.DIA}) * (200 + ${T.anim.onda(4)} * 50)`) }),
    T.xml.imagen("noche", "noche", { alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    T.clima.capa("nublado", CL_P.MAL_TIEMPO, [velo("gris", "#1C2630", "70").replace('alpha="0"', 'alpha="70"')]),
    T.clima.capa("llueve", [T.clima.LLUVIA, T.clima.TORMENTA], [T.xml.cinta("gotas", "gotas", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
    T.clima.capa("nieva", [T.clima.NIEVE], [T.xml.cinta("copos", "copos", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(6) })]),
    T.clima.capa("chisporrotea", mojado, T.xml.cuadros("chispa", "chispa", 3, 0, 0, 450, 450, 6)),
    velo("relampago", "#F2F6FF", CL_P.relampago(150)),
    deriva("humo0", 40, 190, 12, 0, 190, -150, 150),
    deriva("humo1", 150, 250, 12, 0.33, 170, -170, 130),
    deriva("humo2", 230, 170, 12, 0.66, 150, -130, 140),
    T.xml.imagen("tabla", "tabla", { x: C - 100, y: C - 100, w: 200, h: 200 }),
    T.xml.texto("hora_s", 145, 179, 160, 76, hora(), { fuente: "letra", tam: 74, color: "#8A4A18", alpha: 150, espaciado: 0.02 }),
    T.xml.texto("hora", 145, 177, 160, 76, hora(), { fuente: "letra", tam: 74, color: "#2A1206", espaciado: 0.02 }),
    T.xml.texto("hora_roja", 145, 177, 160, 76, hora(), { fuente: "letra", tam: 74, color: "#FF7A1C", espaciado: 0.02, alpha: 0, extra: T.xml.transform("alpha", `(1 - ${T.luz.DIA}) * (215 + ${T.anim.onda(4)} * 40)`) }),
    T.xml.texto("pasos", 175, 272, 100, 20, pasos(), { fuente: "letra", tam: 18, color: "#4A240A", espaciado: 0.06 }),
    T.xml.texto("pasos_rojo", 175, 272, 100, 20, pasos(), { fuente: "letra", tam: 18, color: "#FF8A2C", espaciado: 0.06, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche(235)) }),
    ...CL_P.rotulo("temp", 175, 156, 100, 20, CL_P.TEMP(), { fuente: "letra", tam: 18, color: "#4A240A", alfaSombra: 0, si: CL_P.HAY_CLIMA, espaciado: 0.06 }),
  ];
  const ambiente = [
    T.xml.imagen("amb", "amb"),
    T.xml.texto("hora_amb", 145, 177, 160, 76, hora(), { fuente: "letra", tam: 74, color: "#E0752A", espaciado: 0.02 }),
  ];
  return {
    ficha: { nombre: "Parrilla", descripcion: "Una parrilla vista desde arriba: laten las brasas bajo los fierros (más pasos, más brasas), el humo se va de costado y la hora está marcada a fuego en la tabla. De noche las cifras quedan al rojo vivo, y si llueve o nieva las gotas chisporrotean.", estilo: "Animada", acento: "#FF7A1C" },
    tipo: "DIGITAL", comentario: "Parrilla: brasas que laten con [SECOND_MILLISECOND] y [STEP_PERCENT], hora al rojo de noche (T.luz), chisporroteo por clima (T.clima).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "bebas.ttf", texto: "0123456789:%°-" } },
  };
});
