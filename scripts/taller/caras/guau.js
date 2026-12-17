// Guau: un perro de orejas en punta que mira de reojo, rodeado de frases de colores armadas con los datos del reloj
// (pasos, batería, clima, día). Las frases aparecen, se van y flotan; los ojos siguen la muñeca; de noche, gorro de dormir.
T.cara("guau", () => {
  const C = T.C, imagenes = {};
  const TINTA = "#4a2a10";
  const OJOS = [[181, 314], [269, 314]], CAJA = { x: 150, y: 300, w: 152, h: 58 };
  // El perro se dibuja en coordenadas cómodas y se achica hacia abajo para dejar lugar a las frases.
  const K = 0.88, tr = (g) => { g.translate(225, 436); g.scale(K, K); g.translate(-225, -436); };

  // ---------- fondos ----------
  const fondo = (centro, borde, rayo, extra) => {
    const c = T.lienzo(), g = T.g(c);
    g.save(); T.disco(g, C, C, 225); g.clip();
    g.fillStyle = T.radial(g, C, 300, 330, [[0, centro], [1, borde]]); g.fillRect(0, 0, 450, 450);
    for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(C, 320); const [x0, y0] = T.pol(420, i * 22.5 - 5, C, 320), [x1, y1] = T.pol(420, i * 22.5 + 5, C, 320); g.lineTo(x0, y0); g.lineTo(x1, y1); g.closePath(); g.fillStyle = rayo; g.fill(); }
    extra(g);
    g.restore();
    return c;
  };
  const az = T.azar(14);
  imagenes.fondo = fondo("#fff4b0", "#ffb0c4", "rgba(255,255,255,.36)", (g) => {
    for (let i = 0; i < 40; i++) { const x = az() * 450, y = az() * 450, r = 2 + az() * 5; T.disco(g, x, y, r); g.fillStyle = ["rgba(255,120,170,.28)", "rgba(120,200,255,.3)", "rgba(255,220,90,.4)", "rgba(150,230,150,.3)"][i % 4]; g.fill(); }
    MM_vineta(g, 0.16, 0.7);
  });
  imagenes.fondo_n = fondo("#4a2a7a", "#170a34", "rgba(160,120,255,.09)", (g) => {
    for (let i = 0; i < 70; i++) { const x = az() * 450, y = az() * 300, r = 0.6 + az() * 1.5; T.disco(g, x, y, r); g.fillStyle = `rgba(255,250,220,${0.4 + az() * 0.6})`; g.fill(); }
    MM_vineta(g, 0.4, 0.6);
  });

  // ---------- la cabeza ----------
  const contorno = (g) => { g.beginPath(); g.moveTo(160, 248); g.bezierCurveTo(190, 230, 260, 230, 290, 248); g.bezierCurveTo(332, 264, 354, 312, 342, 352); g.bezierCurveTo(332, 398, 282, 432, 225, 432); g.bezierCurveTo(168, 432, 118, 398, 108, 352); g.bezierCurveTo(96, 312, 118, 264, 160, 248); g.closePath(); };
  const ojo = (g, [x, y], m = 0) => MM_ovalo(g, x, y, 16.5 - m, 12.5 - m, x < C ? -0.12 : 0.12);
  const cabeza = (g, lineas) => {
    const fig = (camino, relleno, o = {}) => MM_figura(g, camino, lineas ? "#000" : relleno, { borde: lineas ? "#8a6a3c" : TINTA, ancho: lineas ? 2 : 3.5, ...o });
    // orejas
    for (const s of [-1, 1]) {
      fig(() => { g.beginPath(); g.moveTo(C + s * 98, 268); g.quadraticCurveTo(C + s * 106, 210, C + s * 90, 184); g.quadraticCurveTo(C + s * 54, 204, C + s * 34, 238); g.closePath(); },
        T.lineal(g, C + s * 100, 190, C + s * 40, 260, [[0, "#d98a34"], [1, "#eeaa52"]]));
      if (!lineas) fig(() => { g.beginPath(); g.moveTo(C + s * 88, 252); g.quadraticCurveTo(C + s * 94, 216, C + s * 86, 202); g.quadraticCurveTo(C + s * 66, 216, C + s * 54, 238); g.closePath(); }, "#ffd9c2", { ancho: 0 });
    }
    fig(contorno, T.radial(g, 225, 330, 150, [[0, "#f6b860"], [0.7, "#eaa248"], [1, "#d88a30"]], 200, 280));
    if (!lineas) {
      g.save(); contorno(g); g.clip();
      // máscara crema: cachetes y hocico
      g.beginPath(); g.moveTo(104, 348); g.bezierCurveTo(136, 296, 190, 330, 206, 300); g.bezierCurveTo(214, 284, 236, 284, 244, 300); g.bezierCurveTo(260, 330, 314, 296, 346, 348); g.lineTo(346, 440); g.lineTo(104, 440); g.closePath();
      g.fillStyle = T.lineal(g, 0, 290, 0, 432, [[0, "#fffaf0"], [1, "#f6e6cc"]]); g.fill();
      // rubor y sombra del mentón
      for (const x of [140, 310]) { MM_ovalo(g, x, 362, 22, 13); g.fillStyle = "rgba(255,130,130,.32)"; g.fill(); }
      g.fillStyle = T.lineal(g, 0, 390, 0, 432, [[0, "rgba(160,100,40,0)"], [1, "rgba(160,100,40,.3)"]]); g.fillRect(100, 390, 250, 45);
      // pelitos
      g.strokeStyle = "rgba(190,110,40,.5)"; g.lineWidth = 2; g.lineCap = "round";
      for (const [x, y, a] of [[200, 250, -0.3], [225, 246, 0], [250, 250, 0.3], [130, 300, -0.9], [320, 300, 0.9]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * 9, y - Math.cos(a) * 9); g.stroke(); }
      g.restore();
      // cejas levantadas (una más que la otra)
      MM_ovalo(g, 176, 283, 12, 7, -0.35); g.fillStyle = "#fff6e0"; g.fill();
      MM_ovalo(g, 274, 277, 12, 7, 0.3); g.fill();
    }
    // ojos (sin pupilas: van aparte)
    for (const o of OJOS) fig(() => ojo(g, o), "#ffffff", { ancho: lineas ? 2 : 3 });
    // nariz y boca de costado
    fig(() => { g.beginPath(); g.moveTo(210, 346); g.quadraticCurveTo(225, 340, 240, 346); g.quadraticCurveTo(240, 362, 225, 366); g.quadraticCurveTo(210, 362, 210, 346); g.closePath(); }, "#2a1608", { ancho: lineas ? 2 : 2 });
    if (!lineas) { MM_ovalo(g, 220, 349, 5, 2.5, -0.2); g.fillStyle = "rgba(255,255,255,.6)"; g.fill(); }
    g.save(); g.strokeStyle = lineas ? "#8a6a3c" : TINTA; g.lineWidth = lineas ? 2 : 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(225, 366); g.lineTo(225, 380); g.moveTo(225, 380); g.quadraticCurveTo(212, 392, 196, 384); g.moveTo(225, 380); g.quadraticCurveTo(240, 392, 262, 380); g.stroke();
    g.restore();
    if (!lineas) for (const [x, y] of [[188, 372], [180, 380], [264, 370], [272, 378]]) { T.disco(g, x, y, 1.6); g.fillStyle = "rgba(90,50,16,.6)"; g.fill(); }
  };
  const c = T.lienzo(), g = T.g(c);
  g.save(); T.disco(g, C, C, 225); g.clip(); tr(g);
  T.conSombra(g, () => { contorno(g); g.fillStyle = "#000"; g.fill(); }, { blur: 14, dx: 0, dy: 6, color: "rgba(120,40,20,.35)" });
  cabeza(g, false); g.restore();
  imagenes.cabeza = c;

  // pupilas (se mueven con la muñeca) y la máscara que las recorta
  const recortar = (lienzo) => { const k = T.lienzo(CAJA.w, CAJA.h); T.g(k).drawImage(lienzo, -CAJA.x, -CAJA.y); return k; };
  const p = T.lienzo(), gp = T.g(p); tr(gp);
  for (const [x, y] of OJOS) { T.disco(gp, x - 6, y + 1, 9.5); gp.fillStyle = T.radial(gp, x - 6, y + 1, 9.5, [[0, "#1a0c04"], [0.75, "#2a1608"], [1, "#5a3414"]]); gp.fill();
    T.disco(gp, x - 9.5, y - 2.5, 3); gp.fillStyle = "#fff"; gp.fill(); T.disco(gp, x - 3, y + 4.5, 1.4); gp.fillStyle = "rgba(255,255,255,.7)"; gp.fill(); }
  imagenes.pupilas = recortar(p);
  const m = T.lienzo(), gm = T.g(m); tr(gm);
  cabeza(gm, false);
  gm.globalCompositeOperation = "destination-in"; gm.beginPath(); for (const [x, y] of OJOS) { gm.moveTo(x + 30, y); gm.ellipse(x, y, 30, 26, 0, 0, Math.PI * 2); } gm.fill();
  gm.globalCompositeOperation = "destination-out"; for (const o of OJOS) { ojo(gm, o, 1.5); gm.fill(); }
  imagenes.mascara = recortar(m);
  // párpados de sueño (de noche)
  const s = T.lienzo(), gs = T.g(s); tr(gs);
  for (const o of OJOS) { gs.save(); ojo(gs, o, 1); gs.clip(); gs.fillStyle = "#eaa248"; gs.fillRect(o[0] - 20, o[1] - 16, 40, 17); gs.strokeStyle = TINTA; gs.lineWidth = 3; gs.beginPath(); gs.moveTo(o[0] - 20, o[1] + 1); gs.lineTo(o[0] + 20, o[1] + 1); gs.stroke(); gs.restore(); }
  imagenes.sueno = recortar(s);
  // gorro de dormir
  const k = T.lienzo(226, 138), gk = T.g(k); gk.translate(-104, -172); tr(gk);
  T.conSombra(gk, () => MM_figura(gk, () => { gk.beginPath(); gk.moveTo(148, 252); gk.bezierCurveTo(150, 190, 220, 160, 262, 176); gk.bezierCurveTo(300, 190, 318, 226, 310, 262); gk.bezierCurveTo(300, 244, 282, 226, 258, 220); gk.bezierCurveTo(240, 232, 200, 246, 148, 252); gk.closePath(); },
    T.lineal(gk, 150, 170, 300, 260, [[0, "#5a8cf0"], [1, "#2a4cb4"]]), { borde: "#16235a" }), { blur: 6, dx: 0, dy: 4, color: "rgba(0,0,0,.4)" });
  gk.fillStyle = "#ffe066"; for (const [x, y, r] of [[190, 212, 5], [226, 190, 4], [256, 200, 5], [286, 222, 4], [214, 232, 3.5]]) { gk.beginPath(); for (let i = 0; i < 10; i++) { const [px, py] = T.pol(i % 2 ? r * 0.45 : r, i * 36, x, y); gk[i ? "lineTo" : "moveTo"](px, py); } gk.closePath(); gk.fill(); }
  MM_figura(gk, () => { gk.beginPath(); gk.moveTo(142, 258); gk.bezierCurveTo(180, 262, 232, 250, 264, 228); gk.bezierCurveTo(270, 234, 270, 242, 266, 246); gk.bezierCurveTo(232, 268, 180, 278, 142, 274); gk.bezierCurveTo(136, 270, 136, 262, 142, 258); gk.closePath(); }, "#fffaf0", { borde: "#16235a" });
  MM_figura(gk, () => T.disco(gk, 312, 270, 13), T.radial(gk, 308, 266, 14, [[0, "#ffffff"], [1, "#d8dcee"]]), { borde: "#16235a" });
  imagenes.gorro = k;

  // perro en líneas para el ambiente
  const a = T.lienzo(), ga = T.g(a); tr(ga); cabeza(ga, true);
  for (const [x, y] of OJOS) { T.disco(ga, x - 6, y + 1, 6); ga.fillStyle = "#8a6a3c"; ga.fill(); }
  const ra = T.lienzo(240, 230); T.g(ra).drawImage(a, -105, -205); imagenes.perro_amb = ra;

  imagenes.lluvia = MM_lluvia(450, 450, 150, { color: "rgba(90,150,235,.7)", largo: 18, caida: 4, grosor: 1.6 });
  imagenes.nieve = MM_nieve(450, 450, 90);

  // ---------- frases ----------
  const partes = [
    T.xml.imagen("fondo", "fondo"),
    T.luz.capaNoche("noche", [T.xml.imagen("fondo_n", "fondo_n")]),
    T.clima.capa("llueve", [T.clima.LLUVIA, T.clima.TORMENTA], [T.xml.cinta("lluvia", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
    T.clima.capa("nieva", [T.clima.NIEVE], [T.xml.cinta("nieve", "nieve", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(6) })]),
  ];
  // Frase que flota y aparece y desaparece. visible: cuenta extra (0/1) que la apaga.
  const frase = (nombre, x, y, w, tam, color, giro, contenido, periodo, fase, visible) => {
    const alfa = `clamp(170 + ${T.anim.onda(periodo, fase)} * 240, 0, 255)` + (visible ? ` * (${visible})` : "");
    return T.xml.texto(nombre, x, y, w, Math.round(tam * 1.5), `<Outline color="#FFFFFF" width="2">${contenido}</Outline>`, { fuente: "comica", tam, color, angle: giro,
      extra: T.xml.transform("alpha", alfa) + T.xml.transform("y", `${y} + ${T.anim.onda(4, fase * 1.7)} * 3`) });
  };
  const pl = T.xml.plantilla;
  partes.push(
    frase("f_pasos", 12, 116, 214, 25, "#12963A", -8, pl("mucho paso %d", ["[STEP_COUNT]"]), 12, 0.58),
    frase("f_bateria", 224, 120, 204, 24, "#1F62D8", 8, pl("muy batería %d %%", ["[BATTERY_PERCENT]"]), 15, 0.2),
    frase("f_clima", 6, 166, 192, 22, "#E8480E", 5, pl("cuánto clima %d°", ["[WEATHER.TEMPERATURE]"]), 10, 0.1, "[WEATHER.IS_AVAILABLE] ? 1 : 0"),
    frase("f_dia", 258, 168, 182, 22, "#7A2FF0", -7, pl("tan %s", ["[DAY_OF_WEEK_F]"]), 12, 0.6),
    frase("f_guau", 336, 232, 104, 30, "#E0007A", 12, "guau", 6, 0),
    frase("f_hora", 6, 232, 118, 23, "#C25E00", -12, "tan hora", 10, 0.3),
  );
  partes.push(T.clima.capa("f_lluvia", [T.clima.LLUVIA, T.clima.TORMENTA], [frase("f_mojado", 314, 292, 126, 20, "#1F62D8", 9, "muy mojado", 6, 0.5)]));
  partes.push(T.clima.capa("f_nieve", [T.clima.NIEVE], [frase("f_frio", 314, 292, 126, 21, "#1A98B8", 9, "tan frío", 6, 0.5)]));
  partes.push(T.clima.capa("f_sol", [T.clima.DESPEJADO], [frase("f_solcito", 314, 292, 126, 21, "#E8480E", 9, "mucho sol", 6, 0.5, T.luz.DIA)]));
  partes.push(
    T.xml.imagen("cabeza", "cabeza"),
    T.xml.imagen("pupilas", "pupilas", { x: CAJA.x, y: CAJA.y, w: CAJA.w, h: CAJA.h, extra: T.xml.gyro(0.13, 0.07) }),
    T.xml.imagen("mascara", "mascara", { x: CAJA.x, y: CAJA.y, w: CAJA.w, h: CAJA.h }),
    // el gorro no se funde: se lo pone a las 21 y se lo saca a las 7
    T.xml.grupo("dormido", [T.xml.imagen("sueno", "sueno", { x: CAJA.x, y: CAJA.y, w: CAJA.w, h: CAJA.h }), T.xml.imagen("gorro", "gorro", { x: 104, y: 172, w: 226, h: 138 })],
      { alpha: 0, extra: T.xml.transform("alpha", "([HOUR_0_23] >= 21 || [HOUR_0_23] < 7) ? 255 : 0") }),
    T.xml.texto("hora", 75, 28, 300, 84, `<Outline color="#5B1F8A" width="3">${pl("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"])}</Outline>`, { fuente: "comica", tam: 74, color: "#FFFFFF",
      extra: T.xml.transform("y", `28 + ${T.anim.onda(6)} * 2`) }),
  );
  const ambiente = [
    T.xml.imagen("perro_amb", "perro_amb", { x: 105, y: 205, w: 240, h: 230 }),
    T.xml.texto("hora_amb", 75, 60, 300, 84, pl("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "comica", tam: 74, color: "#C9A46A" }),
    T.xml.texto("guau_amb", 150, 142, 150, 28, "guau", { fuente: "comica", tam: 20, color: "#7A5A9A" }),
  ];
  return {
    ficha: { nombre: "Guau", descripcion: "Un perro de orejas en punta que mira de reojo, rodeado de frases de colores hechas con tus datos: mucho paso, muy batería, cuánto clima. Las frases aparecen, se van y flotan, los ojos siguen la muñeca, llueve o nieva si afuera también, y de noche se pone el gorro de dormir.", estilo: "Animada", acento: "#F0209A" },
    tipo: "DIGITAL", comentario: "Homenaje al formato de meme, con dibujo propio. Frases vivas que se funden con el segundero fino; pupilas con Gyro; noche por la hora; lluvia y nieve por el clima.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { comica: { archivo: "comicneue700.ttf", texto: "0123456789:%°. abcdefghijklmnñopqrstuvwxyzáéíóúüABCDEFGHIJKLMNÑOPQRSTUVWXYZ" } },
  };
});
