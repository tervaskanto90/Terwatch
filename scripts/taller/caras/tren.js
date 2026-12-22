// Tren: la ventanilla de un tren que cruza el campo. Afuera pasan sierras, arboledas, alambrados y postes, cada uno a
// su velocidad; el cielo es el de la hora y, si llueve de verdad, las gotas corren por el vidrio.
T.cara("tren", () => {
  const imagenes = {}, X = T.xml, V = { x: 40, y: 78, w: 370, h: 222 }, W = 450;
  const cielo = (p) => { const c = T.lienzo(8, 130), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 130, p); g.fillRect(0, 0, 8, 130); return c; };
  imagenes.dia = cielo([[0, "#3f93cf"], [0.6, "#a5d6ee"], [1, "#eaf5ee"]]);
  imagenes.ocaso = cielo([[0, "#33265c"], [0.35, "#8d3f78"], [0.65, "#ee6a5f"], [0.85, "#ffab5e"], [1, "#ffe0a0"]]);
  const no = T.lienzo(450, 260), gn = T.g(no); gn.fillStyle = T.lineal(gn, 0, 0, 0, 260, [[0, "#040a1d"], [0.7, "#10274a"], [1, "#23456a"]]); gn.fillRect(0, 0, 450, 260); CL_P.estrellas(gn, 0, 50, 450, 160, 170, 8); imagenes.noche = no;
  imagenes.sol = CL_P.sol(110); imagenes.luna = CL_P.luna(96);
  imagenes.nubes = CL_P.cintaNubes(W, 110, [[60, 50, 22, { semilla: 2, alfa: 0.9 }], [210, 75, 16, { semilla: 5, alfa: 0.85 }], [350, 42, 26, { semilla: 8, alfa: 0.9 }]]);
  const gris = { luz: "#98a1ad", sombra: "#59616e" };
  imagenes.nubarrones = CL_P.cintaNubes(W, 150, [[30, 60, 44, { ...gris, semilla: 3 }], [150, 80, 38, { ...gris, semilla: 6 }], [260, 50, 46, { ...gris, semilla: 9 }], [380, 85, 40, { ...gris, semilla: 12 }]]);
  // ---------- capas de paisaje: 900 de ancho, dos veces lo mismo ----------
  const doble = (H, fn) => { const u = T.lienzo(W * 3, H), k = T.g(u); for (const o of [0, W, 2 * W]) { k.save(); k.translate(o, 0); fn(k); k.restore(); } const c = T.lienzo(W * 2, H); T.g(c).drawImage(u, -W, 0); return c; };
  const perfil = (k, H, base, armon, arriba, abajo) => { k.beginPath(); k.moveTo(-2, H); for (let x = -2; x <= W + 2; x += 2) k.lineTo(x, base - armon.reduce((s, [n, a, f]) => s + a * Math.sin((x / W) * 6.28318 * n + f), 0)); k.lineTo(W + 2, H); k.closePath(); k.fillStyle = T.lineal(k, 0, base - 40, 0, H, [[0, arriba], [1, abajo]]); k.fill(); };
  imagenes.sierras = doble(110, (k) => { perfil(k, 110, 48, [[1, 14, 0.4], [3, 10, 1.7], [7, 4, 0.2]], "#8fb0c4", "#a9c3c4"); perfil(k, 110, 70, [[2, 12, 2.4], [5, 6, 0.9]], "#6d95a0", "#8fb09a"); });
  imagenes.lomas = doble(120, (k) => {
    perfil(k, 120, 38, [[1, 9, 3], [2, 7, 1]], "#9dbb62", "#6f9544"); const az = T.azar(5);
    const y = (x) => 38 - 9 * Math.sin((x / W) * 6.28318 + 3) - 7 * Math.sin((x / W) * 12.56637 + 1);
    for (let i = 0; i < 9; i++) { k.strokeStyle = `rgba(70,100,40,${0.1 + az() * 0.12})`; k.lineWidth = 1.2; k.beginPath(); for (let x = 0; x <= W; x += 6) k[x ? "lineTo" : "moveTo"](x, y(x) + 10 + i * 8); k.stroke(); }
    const arbol = (x, s) => { const yy = y(x) + 4; k.fillStyle = "#4a3526"; k.fillRect(x - s * 0.07, yy - s * 0.5, s * 0.14, s * 0.6); for (let i = 0; i < 26; i++) { const a = az() * 6.28, d = az() ** 0.5 * s * 0.42, px = x + Math.cos(a) * d, py = yy - s * 0.78 + Math.sin(a) * d * 0.8; k.fillStyle = ["#3f6b33", "#558441", "#2f5529", "#6f9c4e"][Math.floor(az() * 4)]; T.disco(k, px, py, s * (0.1 + az() * 0.1)); k.fill(); } };
    for (const [x, s] of [[34, 26], [54, 34], [76, 24], [205, 38], [330, 22], [350, 30], [372, 26]]) arbol(x, s);
    // casa de campo y tanque
    const yy = y(268); k.fillStyle = "#f3ead6"; k.fillRect(254, yy - 14, 34, 18); T.poligono(k, [[250, yy - 13], [260, yy - 25], [282, yy - 25], [292, yy - 13]]); k.fillStyle = "#b8482f"; k.fill(); k.fillStyle = "#4b5a66"; k.fillRect(260, yy - 9, 5, 6); k.fillRect(277, yy - 9, 5, 6); k.fillStyle = "#6b4a30"; k.fillRect(268, yy - 9, 6, 13);
    // vacas
    for (const [x, d] of [[126, 26], [144, 34], [168, 24]]) { const q = y(x) + d; k.fillStyle = "#2e2622"; T.caja(k, x - 7, q - 7, 14, 7, 2.4); k.fill(); k.fillRect(x - 6, q - 1, 1.8, 5); k.fillRect(x + 4, q - 1, 1.8, 5); T.caja(k, x + 5, q - 8, 5.5, 4.4, 1.6); k.fill(); k.fillStyle = "#f3efe6"; T.disco(k, x - 1, q - 4.4, 2.2); k.fill(); }
  });
  imagenes.pasto = doble(90, (k) => {
    perfil(k, 90, 22, [[1, 4, 1], [3, 2, 0]], "#7da048", "#40662a"); const az = T.azar(12);
    for (let i = 0; i < 520; i++) { const x = az() * W, y = 20 + az() * 66, l = 5 + az() * 10; k.strokeStyle = ["rgba(190,205,110,.6)", "rgba(50,80,28,.6)", "rgba(120,160,70,.6)"][i % 3]; k.lineWidth = 1 + az(); k.beginPath(); k.moveTo(x - l, y); k.lineTo(x + l, y - 1); k.stroke(); }
  });
  // luces de la casa, sólo de noche
  imagenes.luces = doble(120, (k) => { const yy = 38 - 9 * Math.sin((268 / W) * 6.28318 + 3) - 7 * Math.sin((268 / W) * 12.56637 + 1); for (const x of [262.5, 279.5]) { k.fillStyle = T.radial(k, x, yy - 6, 20, [[0, "rgba(255,200,100,.7)"], [1, "rgba(255,190,90,0)"]]); k.fillRect(x - 20, yy - 26, 40, 40); } k.fillStyle = "#ffe09a"; k.fillRect(260, yy - 9, 5, 6); k.fillRect(277, yy - 9, 5, 6); });
  // postes y cables de adelante (pasan rápido, apenas movidos)
  const po = T.lienzo(W * 2, 240), kp = T.g(po); for (const o of [0, W]) { kp.fillStyle = "rgba(60,42,30,.28)"; kp.fillRect(o + 196, 0, 26, 240); kp.fillStyle = "rgba(48,33,24,.9)"; kp.fillRect(o + 203, 0, 11, 240); kp.fillStyle = "rgba(255,220,180,.28)"; kp.fillRect(o + 204, 0, 2.5, 240); kp.fillStyle = "rgba(48,33,24,.85)"; kp.fillRect(o + 176, 26, 66, 7); for (const x of [180, 208, 236]) { kp.fillStyle = "#d8e6e6"; T.caja(kp, o + x - 3, 17, 6, 9, 2); kp.fill(); } }
  kp.strokeStyle = "rgba(30,28,34,.75)"; kp.lineWidth = 1.3; for (const o of [-W, 0, W]) for (const [x, y] of [[180, 17], [208, 17], [236, 17]]) { kp.beginPath(); kp.moveTo(o + x, y); kp.quadraticCurveTo(o + x + W / 2, y + 44, o + x + W, y); kp.stroke(); }
  imagenes.postes = po;
  // ---------- vidrio: gotas quietas y gotas que corren en diagonal ----------
  const gota = (k, x, y, r, est = 1) => { k.save(); k.translate(x, y); k.scale(1, est); k.fillStyle = T.radial(k, 0, 0, r, [[0, "rgba(255,255,255,.12)"], [0.6, "rgba(190,215,235,.3)"], [1, "rgba(30,50,75,.5)"]], r * 0.2, r * 0.3); T.disco(k, 0, 0, r); k.fill(); k.strokeStyle = "rgba(255,255,255,.75)"; k.lineWidth = Math.max(0.6, r * 0.2); k.beginPath(); k.arc(0, 0, r * 0.72, 0.3, 1.5); k.stroke(); k.fillStyle = "rgba(255,255,255,.95)"; T.disco(k, -r * 0.34, -r * 0.4, r * 0.2); k.fill(); k.restore(); };
  const gq = T.lienzo(V.w, V.h), kq = T.g(gq), ag = T.azar(77); for (let i = 0; i < 210; i++) gota(kq, ag() * V.w, ag() * V.h, 0.9 + ag() ** 3 * 5, 1 + ag() * 0.3); imagenes.gotas = gq;
  // rastros: se repiten cada (−370, 222)
  const gr = T.lienzo(V.w * 2, V.h * 2), kr = T.g(gr); for (let i = 0; i < 26; i++) { const x = ag() * V.w, y = ag() * V.h, l = 26 + ag() * 60, r = 1.8 + ag() * 2.4; for (const a of [-1, 0, 1, 2]) for (const b of [-1, 0, 1, 2]) { const px = x + a * V.w, py = y + b * V.h; kr.strokeStyle = T.lineal(kr, px + l, py - l * 0.6, px, py, [[0, "rgba(225,240,255,0)"], [1, "rgba(225,240,255,.55)"]]); kr.lineWidth = r * 1.1; kr.lineCap = "round"; kr.beginPath(); kr.moveTo(px + l, py - l * 0.6); kr.quadraticCurveTo(px + l * 0.5, py - l * 0.22, px, py); kr.stroke(); gota(kr, px, py, r); } }
  imagenes.rastros = gr;
  imagenes.nieve = CL_P.nieve(450, 260, 120, { semilla: 3, rmax: 2.6 });
  // ---------- interior del vagón ----------
  const vagon = () => {
    const c = T.lienzo(), g = T.g(c);
    CL_P.madera(g, () => g.rect(0, 0, 450, 450) || g.beginPath() || g.rect(0, 0, 450, 450), [0, 0, 450, 450], { claro: "#9a5b30", oscuro: "#4e2712", semilla: 4, vetas: 230 });
    g.strokeStyle = "rgba(30,10,2,.55)"; g.lineWidth = 2; for (const y of [58, 330]) { g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); g.strokeStyle = "rgba(255,210,160,.25)"; g.beginPath(); g.moveTo(0, y + 2); g.lineTo(450, y + 2); g.stroke(); g.strokeStyle = "rgba(30,10,2,.55)"; }
    // marco de bronce
    const m = (d, r) => T.caja(g, V.x - d, V.y - d, V.w + 2 * d, V.h + 2 * d, r);
    T.conSombra(g, () => { m(13, 38); g.fillStyle = "#000"; g.fill(); }, { blur: 12, dx: 3, dy: 6, color: "rgba(0,0,0,.75)" });
    m(13, 38); g.fillStyle = T.lineal(g, 30, 60, 420, 320, [[0, "#fff0bd"], [0.2, "#d9ab52"], [0.5, "#8c6220"], [0.75, "#eac977"], [1, "#6d4a14"]]); g.fill(); m(9, 34); g.strokeStyle = "rgba(255,245,205,.7)"; g.lineWidth = 1.4; g.stroke(); m(3, 29); g.fillStyle = "#231308"; g.fill();
    for (const [x, y] of [[V.x + 8, V.y - 7], [V.x + V.w - 8, V.y - 7], [V.x + 8, V.y + V.h + 7], [V.x + V.w - 8, V.y + V.h + 7]]) { T.disco(g, x, y, 3.4); g.fillStyle = T.radial(g, x, y, 3.6, [[0, "#fff6d0"], [0.7, "#a87a2c"], [1, "#4a300a"]], x - 1, y - 1); g.fill(); }
    // chapa de abajo para la hora
    T.conSombra(g, () => { T.caja(g, 117, 332, 216, 82, 14); g.fillStyle = "#000"; g.fill(); }, { blur: 8, dx: 2, dy: 5 });
    T.caja(g, 117, 332, 216, 82, 14); g.fillStyle = T.lineal(g, 117, 332, 333, 414, [[0, "#ffe9ae"], [0.3, "#cf9d45"], [0.6, "#8c6220"], [1, "#e0ba66"]]); g.fill(); T.caja(g, 121, 336, 208, 74, 11); g.fillStyle = T.lineal(g, 0, 336, 0, 410, [[0, "#14301f"], [1, "#1f4a30"]]); g.fill(); T.caja(g, 125.5, 340.5, 199, 65, 8); g.strokeStyle = "rgba(232,196,110,.65)"; g.lineWidth = 1.1; g.stroke();
    // hueco de la ventanilla
    g.save(); g.globalCompositeOperation = "destination-out"; m(0, 26); g.fill(); g.restore();
    g.save(); g.beginPath(); g.roundRect(V.x, V.y, V.w, V.h, 26); g.clip(); g.shadowColor = "rgba(0,0,0,.85)"; g.shadowBlur = 14; g.shadowOffsetX = 4; g.shadowOffsetY = 6; g.lineWidth = 6; g.strokeStyle = "#1a0d05"; T.caja(g, V.x - 3, V.y - 3, V.w + 6, V.h + 6, 28); g.stroke(); g.restore();
    g.save(); m(0, 26); g.clip(); T.poligono(g, [[70, 60], [150, 60], [60, 310], [-20, 310]]); g.fillStyle = "rgba(255,255,255,.09)"; g.fill(); T.poligono(g, [[168, 60], [184, 60], [94, 310], [78, 310]]); g.fill(); g.restore();
    return CL_P.redondo(c);
  };
  imagenes.vagon = vagon();
  const vn = T.g(T.lienzo()); vn.drawImage(CL_P.silueta(imagenes.vagon, "#0a0614", 0.52), 0, 0); vn.save(); vn.globalCompositeOperation = "source-atop"; for (const [x, y] of [[225, 372], [225, 30]]) { vn.fillStyle = T.radial(vn, x, y, 190, [[0, "rgba(255,190,100,.42)"], [1, "rgba(255,170,80,0)"]]); vn.fillRect(0, 0, 450, 450); } vn.restore(); imagenes.vagon_noche = CL_P.mitad(vn.canvas);
  const tinte = (p) => { const c = T.lienzo(4, 60), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 60, p); g.fillRect(0, 0, 4, 60); return c; };
  imagenes.campo_noche = tinte([[0, "rgba(6,14,40,0)"], [0.28, "rgba(6,14,40,.3)"], [0.5, "rgba(5,12,34,.66)"], [1, "rgba(3,8,24,.84)"]]); imagenes.campo_ocaso = tinte([[0, "rgba(255,120,80,0)"], [0.3, "rgba(255,120,80,.28)"], [1, "rgba(70,20,60,.5)"]]);
  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#a07a3c"; ga.lineWidth = 1.6; T.caja(ga, V.x, V.y, V.w, V.h, 26); ga.stroke(); T.caja(ga, 121, 336, 208, 74, 11); ga.stroke();
  ga.save(); T.caja(ga, V.x, V.y, V.w, V.h, 26); ga.clip(); const ln = (b, ar, col) => { ga.strokeStyle = col; ga.lineWidth = 1.2; ga.beginPath(); for (let x = 0; x <= W; x += 3) ga[x ? "lineTo" : "moveTo"](x, b - ar.reduce((s, [n, q, f]) => s + q * Math.sin((x / W) * 6.28318 * n + f), 0)); ga.stroke(); };
  ln(214, [[1, 14, 0.4], [3, 10, 1.7], [7, 4, 0.2]], "#56707c"); ln(244, [[1, 9, 3], [2, 7, 1]], "#5f7a42"); ln(272, [[1, 4, 1]], "#4a6a34"); ga.restore(); imagenes.amb = a;

  const mal = [2, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA], llueve = [T.clima.LLUVIA, T.clima.TORMENTA];
  const pasa = (n, y, h, p) => X.cinta(n, n, { x: -W, y, w: 2 * W, h, dx: W, ciclo: T.anim.ciclo(p) });
  const enC = { x: 0, y: 60, w: 450, h: 260 }, traq = `${T.anim.onda(1)} * 0.8 + ${T.anim.onda(3, 0.2)} * 0.8`;
  const afuera = [
    X.imagen("dia", "dia", enC), X.imagen("ocaso", "ocaso", { ...enC, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }), X.imagen("noche", "noche", { ...enC, alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    CL_P.astro("sol", "sol", 110, { x0: 50, x1: 400, base: 236, alto: 118, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }),
    CL_P.astro("luna", "luna", 96, { x0: 50, x1: 400, base: 236, alto: 118, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    X.grupo("nubes_g", [X.cinta("nubes", "nubes", { x: -W, y: 82, w: 2 * W, h: 110, dx: W, ciclo: T.anim.ciclo(60) })], { extra: X.transform("alpha", `230 - (1 - ${T.luz.DIA}) * 185`) }),
    T.clima.capa("cubierto", mal, [`<PartDraw name="gris" x="0" y="60" width="450" height="260"><Rectangle x="0" y="0" width="450" height="260"><Fill color="#C07D8896"/></Rectangle></PartDraw>`, X.cinta("nubarrones", "nubarrones", { x: -W, y: 60, w: 2 * W, h: 150, dx: W, ciclo: T.anim.ciclo(60) })]),
    X.grupo("cubre_noche", [T.clima.capa("cubre_n", mal, [`<PartDraw name="negro" x="0" y="60" width="450" height="260"><Rectangle x="0" y="0" width="450" height="260"><Fill color="#B8060B1A"/></Rectangle></PartDraw>`])], { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    `<PartDraw name="rayo" x="0" y="60" width="450" height="260" alpha="0"><Rectangle x="0" y="0" width="450" height="260"><Fill color="#EAF1FF"/></Rectangle>${X.transform("alpha", CL_P.relampago(210))}</PartDraw>`,
    pasa("sierras", 168, 110, 60), pasa("lomas", 206, 120, 15), pasa("pasto", 250, 90, 5),
    X.imagen("campo_ocaso", "campo_ocaso", { x: 0, y: 170, w: 450, h: 150, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }), X.imagen("campo_noche", "campo_noche", { x: 0, y: 150, w: 450, h: 170, alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    X.grupo("luces_g", [pasa("luces", 206, 120, 15)], { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    pasa("postes", 72, 240, 3),
    T.clima.capa("nieve_g", [T.clima.NIEVE], [X.imagen("nieve", "nieve", { x: 0, y: -200, w: 450, h: 520, extra: X.transform("y", `-200 + (${T.anim.ciclo(5)}) * 260`) })]),
    T.clima.capa("lluvia_g", llueve, [X.imagen("gotas", "gotas", V), X.imagen("rastros", "rastros", { x: V.x, y: V.y - V.h, w: V.w * 2, h: V.h * 2, extra: X.transform("x", `${V.x} - (${T.anim.ciclo(4)}) * ${V.w}`) + X.transform("y", `${V.y - V.h} + (${T.anim.ciclo(4)}) * ${V.h}`) })]),
  ];
  const cartel = (color) => X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  return {
    ficha: { nombre: "Tren", descripcion: "Viajás del lado de la ventanilla: pasan sierras, campos, vacas y postes, con el cielo de la hora que es. Si llueve afuera de verdad, las gotas corren por el vidrio; de noche se prende la luz del vagón.", estilo: "Animada", acento: "#D9AB52" },
    tipo: "DIGITAL", comentario: "Paisaje en cintas con paralaje, clima en el vidrio y vagón de noche.", imagenes,
    xml: X.soloActiva([X.grupo("afuera", afuera, { extra: X.transform("y", traq) }), X.imagen("vagon", "vagon"), X.imagen("vagon_noche", "vagon_noche", { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
      ...CL_P.hora("hora", 117, 337, 216, 72, { fuente: "letra", tam: 70, color: "#FFE3A0", alfaSombra: 160, dy: 2 }),
      X.texto("fecha", 125, 24, 200, 26, X.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), { fuente: "SYNC_TO_DEVICE", tam: 16, color: "#FFE3A0" }),
    ]) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("hora_amb", 117, 337, 216, 72, cartel(), { fuente: "letra", tam: 70, color: "#D9B566" })]),
    fuentes: { letra: { archivo: "bebas.ttf", texto: "0123456789:" } },
  };
});
