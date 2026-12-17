// Ventana: una ventana de madera con arco; afuera el cielo cambia con la hora (sol y luna cruzan en arco) y con el
// clima de verdad (nubes, lluvia en el vidrio, nieve, niebla, relámpagos). En el alféizar, un gato que mueve la cola.
T.cara("ventana", () => {
  const C = T.C, imagenes = {};
  const B = { x: 70, y: 20, w: 310, h: 290 };            // caja de lo que se ve por el vidrio
  const V = { izq: 84, der: 366, arco: 175, abajo: 296, r: 141 };
  const vidrio = (g, m = 0) => { g.beginPath(); g.moveTo(V.izq - m, V.abajo + m); g.lineTo(V.izq - m, V.arco); g.arc(C, V.arco, V.r + m, Math.PI, 0); g.lineTo(V.der + m, V.abajo + m); g.closePath(); };
  const afuera = (fn) => { const c = T.lienzo(B.w, B.h), g = T.g(c); g.translate(-B.x, -B.y); fn(g); return c; };
  const enB = { x: B.x, y: B.y, w: B.w, h: B.h };

  // ---------- cielos ----------
  imagenes.cielo = afuera((g) => { g.fillStyle = T.lineal(g, 0, 20, 0, 300, [[0, "#2f7fd9"], [0.55, "#86c3f4"], [0.8, "#d3ecff"], [1, "#eef8ff"]]); g.fillRect(B.x, B.y, B.w, B.h); });
  imagenes.ocaso = afuera((g) => { g.fillStyle = T.lineal(g, 0, 20, 0, 300, [[0, "#2a2a6e"], [0.35, "#8a4a8c"], [0.6, "#e0667a"], [0.78, "#ff9d52"], [0.9, "#ffd585"], [1, "#ffe9b0"]]); g.fillRect(B.x, B.y, B.w, B.h); });
  imagenes.noche = afuera((g) => {
    g.fillStyle = T.lineal(g, 0, 20, 0, 300, [[0, "#040818"], [0.5, "#0b1638"], [0.85, "#1b2a58"], [1, "#2a3a6a"]]); g.fillRect(B.x, B.y, B.w, B.h);
    g.save(); g.translate(240, 110); g.rotate(-0.5); g.fillStyle = T.lineal(g, 0, -40, 0, 40, [[0, "rgba(150,170,255,0)"], [0.5, "rgba(150,170,255,.10)"], [1, "rgba(150,170,255,0)"]]); g.fillRect(-220, -40, 440, 80); g.restore();
    CL_P.estrellas(g, B.x, B.y, B.w, 215, 150, 21);
  });
  imagenes.sol = CL_P.sol(120);
  imagenes.luna = CL_P.luna(96);
  imagenes.nubes = CL_P.cintaNubes(B.w, 150, [[40, 52, 17, { semilla: 2, alfa: 0.92 }], [150, 96, 11, { semilla: 5, alfa: 0.8 }], [252, 40, 14, { semilla: 8, alfa: 0.88 }]]);
  const gris = { luz: "#aab2bf", sombra: "#5d6675" };
  imagenes.nubarrones = CL_P.cintaNubes(B.w, 190, [[30, 50, 34, { ...gris, semilla: 3 }], [130, 92, 30, { ...gris, semilla: 6, alfa: 0.95 }], [215, 44, 38, { ...gris, semilla: 9 }], [290, 104, 28, { ...gris, semilla: 12, alfa: 0.95 }], [85, 136, 24, { ...gris, semilla: 15, alfa: 0.9 }]]);
  imagenes.velo = afuera((g) => { g.fillStyle = T.lineal(g, 0, 20, 0, 300, [[0, "rgba(78,88,104,.74)"], [0.7, "rgba(120,130,146,.66)"], [1, "rgba(150,158,170,.58)"]]); g.fillRect(B.x, B.y, B.w, B.h); });
  imagenes.niebla = afuera((g) => { g.fillStyle = T.lineal(g, 0, 20, 0, 300, [[0, "rgba(214,220,226,.55)"], [0.6, "rgba(226,230,234,.82)"], [1, "rgba(236,238,240,.92)"]]); g.fillRect(B.x, B.y, B.w, B.h); });

  // ---------- paisaje ----------
  const colina = (g, y0, amp, largo, fase, relleno) => {
    g.beginPath(); g.moveTo(B.x, 320);
    for (let x = B.x; x <= B.x + B.w; x += 4) g.lineTo(x, y0 - amp * Math.sin((x / largo) + fase) - amp * 0.4 * Math.sin((x / largo) * 2.3 + fase * 2));
    g.lineTo(B.x + B.w, 320); g.closePath(); g.fillStyle = relleno; g.fill();
  };
  const arbol = (g, x, y, s, tono) => {
    g.fillStyle = "#4a3421"; g.fillRect(x - s * 0.08, y - s * 0.5, s * 0.16, s * 0.55);
    for (const [dx, dy, r] of [[0, -1.05, 0.55], [-0.38, -0.75, 0.42], [0.38, -0.78, 0.44], [0, -0.62, 0.5]]) {
      g.fillStyle = T.radial(g, x + dx * s, y + dy * s, r * s, [[0, tono[0]], [1, tono[1]]], x + dx * s - r * s * 0.4, y + dy * s - r * s * 0.5); T.disco(g, x + dx * s, y + dy * s, r * s); g.fill();
    }
  };
  const paisaje = afuera((g) => {
    const az = T.azar(31);
    colina(g, 236, 9, 52, 0.6, T.lineal(g, 0, 220, 0, 260, [[0, "#86aacb"], [1, "#a8c6dc"]]));
    colina(g, 247, 7, 38, 2.1, T.lineal(g, 0, 236, 0, 275, [[0, "#6fae6a"], [1, "#4f9254"]]));
    for (let i = 0; i < 9; i++) arbol(g, 96 + i * 31 + az() * 12, 247 + az() * 5, 7 + az() * 4, ["#4f9a52", "#2f6b3c"]);
    // casita con techo a dos aguas
    g.fillStyle = "#f3ead8"; g.fillRect(250, 238, 30, 19); g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(268, 238, 12, 19);
    T.poligono(g, [[246, 239], [265, 224], [284, 239]]); g.fillStyle = "#b5482e"; g.fill();
    g.fillStyle = "#7a5a3a"; g.fillRect(270, 245, 6, 12); g.fillStyle = "#6fa8d6"; g.fillRect(255, 243, 8, 7); g.fillStyle = "#7a2f1e"; g.fillRect(273, 224, 5, 9);
    colina(g, 268, 6, 60, 4.0, T.lineal(g, 0, 258, 0, 300, [[0, "#57a04e"], [1, "#2f7438"]]));
    // camino
    g.fillStyle = "rgba(226,204,160,.85)"; g.beginPath(); g.moveTo(262, 258); g.quadraticCurveTo(236, 276, 196, 300); g.lineTo(228, 300); g.quadraticCurveTo(254, 278, 268, 258); g.closePath(); g.fill();
    arbol(g, 122, 286, 24, ["#3f8f45", "#1f5a2e"]); arbol(g, 330, 290, 19, ["#479648", "#236030"]);
    // cerco de arbustos con flores, bien adelante
    for (let x = B.x - 6; x < B.x + B.w + 10; x += 13) { const r = 11 + az() * 5; g.fillStyle = T.radial(g, x, 300, r, [[0, "#3c8a40"], [1, "#1c4f27"]], x - 3, 294); T.disco(g, x, 300, r); g.fill(); }
    for (let i = 0; i < 46; i++) { g.fillStyle = ["#ffd24a", "#ff7a8a", "#ffffff", "#ffa64d"][i % 4]; T.disco(g, B.x + az() * B.w, 286 + az() * 12, 1.1 + az() * 0.9); g.fill(); }
  });
  imagenes.paisaje = paisaje;
  imagenes.paisaje_ocaso = CL_P.silueta(paisaje, "#3b1f3d", 0.5);
  const pn = CL_P.silueta(paisaje, "#050b1c", 0.82), gp = T.g(pn);
  gp.translate(-B.x, -B.y);
  gp.fillStyle = T.radial(gp, 259, 246, 16, [[0, "rgba(255,200,110,.75)"], [1, "rgba(255,200,110,0)"]]); gp.fillRect(240, 230, 40, 34);
  gp.fillStyle = "#ffd78a"; gp.fillRect(255, 243, 8, 7);
  imagenes.paisaje_noche = pn;

  // ---------- lluvia, gotas en el vidrio y nieve ----------
  imagenes.lluvia = CL_P.lluvia(B.w, B.h, 150, { semilla: 4, largo: 20, incl: 4, alfa: 0.6 });
  imagenes.gotas = afuera((g) => {
    const az = T.azar(8);
    for (let i = 0; i < 60; i++) {
      const x = B.x + az() * B.w, y = B.y + az() * B.h, r = 1.4 + az() * 2.6, cola = az() < 0.35 ? 10 + az() * 34 : 0;
      if (cola) { g.strokeStyle = "rgba(225,238,255,.16)"; g.lineWidth = r * 0.9; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y - cola); g.lineTo(x + (az() - 0.5) * 3, y); g.stroke(); }
      g.fillStyle = T.radial(g, x, y, r, [[0, "rgba(255,255,255,.75)"], [0.45, "rgba(200,222,250,.3)"], [1, "rgba(30,50,90,.28)"]], x - r * 0.35, y - r * 0.4); g.beginPath(); g.ellipse(x, y, r * 0.85, r, 0, 0, 7); g.fill();
    }
  });
  imagenes.nieve_lejos = CL_P.nieve(B.w + 40, B.h, 120, { semilla: 6, rmin: 0.6, rmax: 1.3, alfa: 0.8 });
  imagenes.nieve_cerca = CL_P.nieve(B.w + 40, B.h, 60, { semilla: 9, rmin: 1.4, rmax: 2.8, alfa: 0.95 });

  // ---------- pared, marco y alféizar (con el hueco del vidrio transparente) ----------
  const m = T.lienzo(), g = T.g(m), az = T.azar(17);
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#35584f"], [1, "#1c332e"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (let x = 9; x < 450; x += 18) { g.fillStyle = "rgba(255,255,255,.035)"; g.fillRect(x, 0, 9, 450); }
  for (let y = 12, f = 0; y < 450; y += 22, f++) for (let x = (f % 2) * 18; x < 450; x += 36) {
    g.fillStyle = "rgba(240,220,170,.10)"; g.beginPath(); g.moveTo(x, y - 5); g.quadraticCurveTo(x + 4, y, x, y + 5); g.quadraticCurveTo(x - 4, y, x, y - 5); g.fill();
  }
  // la luz que entra por la ventana y cae sobre la pared
  g.fillStyle = T.radial(g, C, 180, 250, [[0, "rgba(255,246,220,.22)"], [0.7, "rgba(255,246,220,.05)"], [1, "rgba(0,0,0,.25)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // marco de madera
  T.conSombra(g, () => { vidrio(g, 15); g.fillStyle = "#000"; g.fill(); }, { blur: 12, dx: 3, dy: 5, color: "rgba(0,0,0,.6)" });
  CL_P.madera(g, () => vidrio(g, 15), [60, 14, 330, 300], { claro: "#c08a55", oscuro: "#7b4f2b", vertical: true, semilla: 5, vetas: 130 });
  g.save(); vidrio(g, 15); g.clip(); g.strokeStyle = "rgba(255,230,190,.5)"; g.lineWidth = 2; vidrio(g, 14); g.stroke(); g.restore();
  g.strokeStyle = "rgba(40,20,8,.75)"; g.lineWidth = 2.4; vidrio(g, 1); g.stroke();
  g.strokeStyle = "rgba(255,225,180,.35)"; g.lineWidth = 1; vidrio(g, 4); g.stroke();
  // el hueco
  g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; vidrio(g, 0); g.fill(); g.restore();
  // parteluces
  const palo = (x, y, w, h, vertical) => {
    T.conSombra(g, () => { g.fillStyle = "#000"; g.fillRect(x, y, w, h); }, { blur: 3, dx: 1.5, dy: 2, color: "rgba(0,0,0,.45)" });
    CL_P.madera(g, () => T.caja(g, x, y, w, h), [x, y, w, h], { claro: "#c6915b", oscuro: "#8a5a31", vertical, semilla: x + y, vetas: 16 });
    g.fillStyle = "rgba(255,235,200,.35)"; if (vertical) g.fillRect(x, y, 1, h); else g.fillRect(x, y, w, 1);
    g.fillStyle = "rgba(30,14,4,.45)"; if (vertical) g.fillRect(x + w - 1, y, 1, h); else g.fillRect(x, y + h - 1, w, 1);
  };
  g.save(); vidrio(g, 0); g.clip(); palo(221.5, 30, 7, 270, true); palo(80, 171.5, 290, 7, false);
  // brillo del vidrio
  g.fillStyle = T.lineal(g, 90, 40, 330, 300, [[0, "rgba(255,255,255,.13)"], [0.22, "rgba(255,255,255,.04)"], [0.23, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,0)"], [0.51, "rgba(255,255,255,.07)"], [0.62, "rgba(255,255,255,0)"]]); vidrio(g, 0); g.fill();
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 5; vidrio(g, 0); g.stroke();
  g.restore();
  // alféizar
  T.conSombra(g, () => { g.fillStyle = "#000"; g.fillRect(58, 298, 334, 22); }, { blur: 10, dx: 0, dy: 7, color: "rgba(0,0,0,.6)" });
  CL_P.madera(g, () => T.caja(g, 56, 295, 338, 16, 3), [56, 295, 338, 16], { claro: "#d6a66c", oscuro: "#a9743f", semilla: 3, vetas: 26 });
  CL_P.madera(g, () => T.caja(g, 60, 310, 330, 11, [0, 0, 3, 3]), [60, 310, 330, 11], { claro: "#8f5f33", oscuro: "#603b1d", semilla: 4, vetas: 14 });
  g.fillStyle = "rgba(255,240,210,.55)"; g.fillRect(58, 295.5, 334, 1);
  T.grano(m, 3, 9);
  imagenes.marco = CL_P.redondo(m);

  // ---------- el gato, de espaldas, mirando afuera ----------
  const gato = T.lienzo(92, 112), gg = T.g(gato);   // va en (284, 188)
  gg.translate(-284, -188);
  const silueta = (k, dx = 0, dy = 0) => {
    k.save(); k.translate(dx, dy);
    k.beginPath(); k.moveTo(301, 298); k.bezierCurveTo(290, 268, 304, 238, 320, 228); k.lineTo(340, 228); k.bezierCurveTo(356, 238, 370, 268, 359, 298); k.closePath(); k.fill();
    k.beginPath(); k.ellipse(330, 214, 23, 19.5, 0, 0, 7); k.fill();
    T.poligono(k, [[309, 210], [311, 186], [327, 198]]); k.fill(); T.poligono(k, [[333, 198], [349, 186], [351, 210]]); k.fill();
    k.restore();
  };
  T.conSombra(gg, () => { gg.fillStyle = "#000"; silueta(gg); }, { blur: 7, dx: 2, dy: 2, color: "rgba(0,0,0,.55)" });
  gg.fillStyle = "rgba(185,215,255,.75)"; silueta(gg);                 // el filo de luz que viene de afuera
  gg.fillStyle = T.lineal(gg, 296, 186, 364, 298, [[0, "#3a3640"], [0.45, "#1f1c23"], [1, "#0f0e12"]]); silueta(gg, 1.3, 1.5);
  gg.save(); gg.globalCompositeOperation = "source-atop";
  gg.fillStyle = T.radial(gg, 322, 240, 44, [[0, "rgba(255,255,255,.09)"], [1, "rgba(255,255,255,0)"]]); gg.fillRect(284, 188, 92, 112);
  for (const [y, w] of [[246, 20], [256, 24], [266, 26], [276, 26]]) { gg.strokeStyle = "rgba(0,0,0,.16)"; gg.lineWidth = 2.2; gg.lineCap = "round"; gg.beginPath(); gg.moveTo(331 - w, y + 3); gg.quadraticCurveTo(331, y - 4, 331 + w, y + 3); gg.stroke(); }
  gg.restore();
  gg.fillStyle = "rgba(255,255,255,.07)"; T.poligono(gg, [[313, 205], [314, 193], [322, 200]]); gg.fill(); T.poligono(gg, [[339, 200], [347, 193], [348, 205]]); gg.fill();
  imagenes.gato = gato;
  const cola = T.lienzo(44, 96), gc = T.g(cola);     // gira desde arriba al medio (22, 8)
  gc.lineCap = "round";
  const trazoCola = (ancho, color) => { gc.strokeStyle = color; gc.lineWidth = ancho; gc.beginPath(); gc.moveTo(22, 8); gc.bezierCurveTo(24, 40, 16, 58, 22, 72); gc.bezierCurveTo(26, 82, 34, 82, 34, 74); gc.stroke(); };
  T.conSombra(gc, () => trazoCola(9, "#000"), { blur: 5, dx: 2, dy: 2, color: "rgba(0,0,0,.5)" });
  trazoCola(9, "#1c1a20"); trazoCola(3, "rgba(120,125,140,.25)");
  imagenes.cola = cola;

  // ---------- la casa de noche: pared a oscuras con la luz tibia de un velador ----------
  const inn = CL_P.silueta(m, "#060a14", 0.62), gi = T.g(inn);
  gi.save(); gi.globalCompositeOperation = "source-atop";
  gi.fillStyle = T.radial(gi, 120, 400, 240, [[0, "rgba(255,170,80,.42)"], [0.5, "rgba(255,150,70,.12)"], [1, "rgba(255,150,70,0)"]]); gi.fillRect(0, 0, 450, 450);
  gi.restore();
  imagenes.interior_noche = inn;

  // ---------- ambiente: sólo el contorno de la ventana y del gato ----------
  const a = T.lienzo(), ga = T.g(a);
  ga.strokeStyle = "rgba(214,178,128,.5)"; ga.lineWidth = 1.6; vidrio(ga, 6); ga.stroke();
  ga.strokeStyle = "rgba(214,178,128,.3)"; ga.lineWidth = 1; ga.beginPath(); ga.moveTo(C, 34); ga.lineTo(C, 296); ga.moveTo(84, 175); ga.lineTo(366, 175); ga.stroke();
  ga.strokeStyle = "rgba(214,178,128,.5)"; ga.lineWidth = 1.6; ga.beginPath(); ga.moveTo(58, 304); ga.lineTo(392, 304); ga.stroke();
  ga.drawImage(CL_P.silueta(gato, "#000"), 284, 188);
  ga.globalAlpha = 0.2; ga.drawImage(CL_P.silueta(gato, "#d6b280"), 284, 188); ga.globalAlpha = 1;
  imagenes.amb = a;

  // ---------- escena ----------
  const mal = CL_P.MAL_TIEMPO;
  const partes = [
    T.xml.imagen("cielo", "cielo", enB),
    T.xml.imagen("ocaso", "ocaso", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo()) }),
    T.xml.imagen("noche", "noche", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    CL_P.astro("sol", "sol", 120, { x0: 100, x1: 350, base: 246, alto: 186, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }),
    CL_P.astro("luna", "luna", 96, { x0: 100, x1: 350, base: 246, alto: 176, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    T.xml.grupo("nubes_g", [T.xml.cinta("nubes", "nubes", { x: B.x - B.w, y: B.y + 8, w: B.w * 2, h: 150, dx: B.w, ciclo: T.anim.cicloLento(2) })], { extra: T.xml.transform("alpha", `235 - (1 - ${T.luz.DIA}) * 150`) }),
    T.clima.capa("cubierto", mal, [
      T.xml.imagen("velo", "velo", enB),
      T.xml.cinta("nubarrones", "nubarrones", { x: B.x - B.w, y: B.y, w: B.w * 2, h: 190, dx: B.w, ciclo: T.anim.ciclo(60) }),
    ]),
    T.xml.imagen("paisaje", "paisaje", enB),
    T.xml.imagen("paisaje_ocaso", "paisaje_ocaso", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo()) }),
    T.xml.imagen("paisaje_noche", "paisaje_noche", { ...enB, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    T.clima.capa("gris_abajo", mal, [T.xml.imagen("velo2", "velo", { ...enB, alpha: 170 })]),
    T.clima.capa("niebla", [T.clima.NIEBLA], [T.xml.imagen("niebla_img", "niebla", enB)]),
    T.clima.capa("lluvia", [T.clima.LLUVIA, T.clima.TORMENTA], [
      T.xml.cinta("lluvia_img", "lluvia", { x: B.x, y: B.y - B.h, w: B.w, h: B.h * 2, dy: B.h, ciclo: T.anim.ciclo(1) }),
      T.xml.imagen("gotas", "gotas", enB),
    ]),
    T.clima.capa("nieve", [T.clima.NIEVE], [
      T.xml.cinta("nieve_lejos", "nieve_lejos", { x: B.x - 20, y: B.y - B.h, w: B.w + 40, h: B.h * 2, dy: B.h, ciclo: T.anim.ciclo(12) }),
      T.xml.imagen("nieve_cerca", "nieve_cerca", { x: B.x - 20, y: B.y - B.h, w: B.w + 40, h: B.h * 2, extra: T.xml.transform("y", `${B.y - B.h} + (${T.anim.ciclo(6)}) * ${B.h}`) + T.xml.transform("x", `${B.x - 20} + ${T.anim.onda(6)} * 12`) }),
    ]),
    `<PartDraw ${T.xml.attrs({ name: "relampago", ...{ x: B.x, y: B.y, width: B.w, height: B.h }, alpha: 0 })}><Rectangle x="0" y="0" width="${B.w}" height="${B.h}"><Fill color="#F4F7FF"/></Rectangle>${T.xml.transform("alpha", CL_P.relampago(215))}</PartDraw>`,
    T.xml.imagen("marco", "marco"),
    T.xml.imagen("cola", "cola", { x: 326, y: 286, w: 44, h: 96, pivotX: 0.5, pivotY: 0.083, extra: T.xml.transform("angle", `${T.anim.onda(4)} * 11 + ${T.anim.onda(10, 0.2)} * 4`) }),
    T.xml.imagen("gato", "gato", { x: 284, y: 188, w: 92, h: 112 }),
    T.xml.imagen("interior_noche", "interior_noche", { alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    ...CL_P.hora("hora", 95, 324, 260, 76, { fuente: "letra", tam: 72, color: "#F5E9CB", alfaSombra: 140 }),
    ...CL_P.rotulo("clima", 95, 401, 260, 20, CL_P.TEMP_Y_ESTADO(), { fuente: "SYNC_TO_DEVICE", tam: 14, color: "#E9D6A8", si: CL_P.HAY_CLIMA }),
  ];
  const ambiente = [
    T.xml.imagen("amb", "amb"),
    T.xml.texto("hora_amb", 95, 324, 260, 76, T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 72, color: "#C9B78E" }),
  ];
  return {
    ficha: { nombre: "Ventana", descripcion: "Una ventana de madera con un gato en el alféizar que mueve la cola. Afuera el cielo cambia con la hora (el sol y la luna cruzan de lado a lado) y con el clima de tu zona: nubes, lluvia en el vidrio, nieve, niebla y relámpagos.", estilo: "Animada", acento: "#F5C76B" },
    tipo: "DIGITAL", comentario: "Ventana con clima real: cielos por hora (T.luz), capas por clima (T.clima), nubes y lluvia en cinta, cola del gato con seno.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "playfair600.ttf", texto: "0123456789:" } },
  };
});
