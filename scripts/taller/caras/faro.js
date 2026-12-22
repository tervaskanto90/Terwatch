// Faro: un faro a rayas en una isla del sur. De noche barre el mar con su haz; el oleaje crece con la tormenta y el
// viento. Cielo por hora, luna, lluvia, nieve, niebla (el haz se ve también en la niebla) y relámpagos.
T.cara("faro", () => {
  const imagenes = {}, X = T.xml, H = 300, F = { x: 316, y: 158 };
  const cielo = (paradas, fn) => { const c = T.lienzo(225, 160), g = T.g(c); g.scale(0.5, 0.5); g.fillStyle = T.lineal(g, 0, 0, 0, 320, paradas); g.fillRect(0, 0, 450, 320); if (fn) fn(g); return c; };
  const enC = { x: 0, y: 0, w: 450, h: 320 };
  imagenes.dia = cielo([[0, "#2c7fb8"], [0.5, "#79bfe0"], [0.9, "#d8eef2"], [1, "#eef7f4"]]);
  imagenes.ocaso = cielo([[0, "#2a2350"], [0.35, "#7a3b74"], [0.62, "#d9566a"], [0.82, "#ff9a5c"], [1, "#ffd98c"]]);
  const no = T.lienzo(450, 320), gn = T.g(no); gn.fillStyle = T.lineal(gn, 0, 0, 0, 320, [[0, "#030817"], [0.6, "#0a1c3a"], [1, "#1b3a5c"]]); gn.fillRect(0, 0, 450, 320); CL_P.estrellas(gn, 0, 0, 450, 270, 260, 17); imagenes.noche = no;
  imagenes.sol = CL_P.sol(130); imagenes.luna = CL_P.luna(110);
  imagenes.nubes = CL_P.cintaNubes(450, 170, [[70, 60, 24, { semilla: 3, alfa: 0.85 }], [250, 120, 17, { semilla: 7, alfa: 0.8 }], [380, 40, 20, { semilla: 9, alfa: 0.82 }]]);
  const gris = { luz: "#8d96a3", sombra: "#3f4754" };
  imagenes.nubarrones = CL_P.cintaNubes(450, 220, [[40, 60, 46, { ...gris, semilla: 3 }], [150, 110, 40, { ...gris, semilla: 6 }], [270, 50, 50, { ...gris, semilla: 9 }], [390, 110, 42, { ...gris, semilla: 12 }], [90, 170, 32, { ...gris, semilla: 15, alfa: 0.9 }], [320, 180, 30, { ...gris, semilla: 18, alfa: 0.88 }]]);
  imagenes.velo = cielo([[0, "rgba(50,58,72,.85)"], [1, "rgba(120,130,142,.7)"]]);

  // ---------- isla y faro ----------
  const t = T.lienzo(), g = T.g(t), az = T.azar(21);
  // islotes lejanos
  g.fillStyle = "rgba(70,96,118,.75)"; g.beginPath(); g.moveTo(-5, H + 4); g.quadraticCurveTo(30, H - 24, 78, H - 9); g.quadraticCurveTo(110, H - 18, 150, H + 4); g.fill();
  // roca
  const roca = [[190, 372], [206, 340], [226, 326], [240, 304], [262, 296], [280, 284], [356, 284], [378, 298], [402, 308], [424, 330], [455, 344], [455, 400], [190, 400]];
  T.poligono(g, roca); g.fillStyle = T.lineal(g, 220, 280, 380, 400, [[0, "#8c8378"], [0.45, "#554e49"], [1, "#211f22"]]); g.fill();
  g.save(); T.poligono(g, roca); g.clip();
  for (let i = 0; i < 130; i++) { const x = 190 + az() * 265, y = 284 + az() * 110, s = 6 + az() * 20; T.poligono(g, [[x, y], [x + s, y + s * 0.3], [x + s * 0.7, y + s * 0.9], [x - s * 0.3, y + s * 0.6]]); g.fillStyle = az() < 0.5 ? `rgba(225,212,190,${az() * 0.2})` : `rgba(10,10,16,${az() * 0.35})`; g.fill(); }
  g.fillStyle = "#6f8a4a"; g.beginPath(); g.moveTo(262, 297); g.quadraticCurveTo(300, 278, 366, 285); g.quadraticCurveTo(386, 296, 392, 304); g.quadraticCurveTo(330, 290, 262, 300); g.fill();
  for (let i = 0; i < 160; i++) { const x = 266 + az() * 118; g.strokeStyle = az() < 0.5 ? "rgba(170,195,110,.7)" : "rgba(60,84,36,.7)"; g.lineWidth = 0.8; const y = 287 + Math.abs(x - 322) * 0.13 + az() * 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (az() - 0.5) * 3, y - 3 - az() * 3); g.stroke(); }
  g.restore();
  // casita
  g.fillStyle = T.lineal(g, 344, 0, 384, 0, [[0, "#fbf6ea"], [1, "#b9b2a4"]]); g.fillRect(346, 264, 38, 27); T.poligono(g, [[341, 266], [352, 249], [379, 249], [389, 266]]); g.fillStyle = T.lineal(g, 341, 249, 389, 266, [[0, "#c9462f"], [1, "#7c2418"]]); g.fill();
  g.fillStyle = "#33404c"; g.fillRect(353, 272, 7, 8); g.fillRect(369, 272, 7, 8);
  // torre a rayas
  const an = (y) => 17 + (y - 178) * 0.085, torre = () => T.poligono(g, [[F.x - an(178), 178], [F.x + an(178), 178], [F.x + an(292), 292], [F.x - an(292), 292]]);
  g.save(); torre(); g.clip();
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#f6f1e6" : "#c8352c"; g.beginPath(); g.moveTo(280, 178 + i * 19); g.quadraticCurveTo(F.x, 184 + i * 19, 352, 178 + i * 19); g.lineTo(352, 200 + i * 19); g.quadraticCurveTo(F.x, 206 + i * 19, 280, 200 + i * 19); g.fill(); }
  g.fillStyle = "#c8352c"; g.fillRect(280, 170, 80, 10);
  g.fillStyle = T.lineal(g, F.x - 27, 0, F.x + 27, 0, [[0, "rgba(255,255,255,.18)"], [0.3, "rgba(255,255,255,.12)"], [0.6, "rgba(20,10,30,.22)"], [1, "rgba(20,10,30,.62)"]]); g.fillRect(280, 170, 80, 130); g.restore();
  g.fillStyle = "#2b333d"; for (const y of [206, 244]) { T.caja(g, F.x - 7, y, 6, 10, 3); g.fill(); } T.caja(g, F.x - 7, 272, 11, 20, 5); g.fillStyle = "#3b2a22"; g.fill();
  // balcón, linterna y cúpula
  g.fillStyle = T.lineal(g, F.x - 26, 0, F.x + 26, 0, [[0, "#59636f"], [1, "#1c222a"]]); g.fillRect(F.x - 25, 173, 50, 6);
  g.strokeStyle = "#39424d"; g.lineWidth = 1.3; for (let x = -23; x <= 23; x += 5.75) { g.beginPath(); g.moveTo(F.x + x, 173); g.lineTo(F.x + x, 162); g.stroke(); } g.beginPath(); g.moveTo(F.x - 24, 162); g.lineTo(F.x + 24, 162); g.stroke();
  g.fillStyle = T.lineal(g, F.x - 13, 0, F.x + 13, 0, [[0, "#cfe6ea"], [0.5, "#8fb0ba"], [1, "#4b636e"]]); g.fillRect(F.x - 13, 145, 26, 28);
  g.strokeStyle = "#232a33"; g.lineWidth = 1.8; for (const x of [-13, -4.5, 4.5, 13]) { g.beginPath(); g.moveTo(F.x + x, 145); g.lineTo(F.x + x, 173); g.stroke(); }
  g.fillStyle = T.lineal(g, F.x - 17, 0, F.x + 17, 0, [[0, "#d9493b"], [0.4, "#b02c24"], [1, "#5a1210"]]); g.beginPath(); g.moveTo(F.x - 17, 146); g.quadraticCurveTo(F.x - 13, 128, F.x, 125); g.quadraticCurveTo(F.x + 13, 128, F.x + 17, 146); g.closePath(); g.fill(); g.fillStyle = "#2b333d"; T.disco(g, F.x, 123.5, 3); g.fill(); g.fillRect(F.x - 0.7, 110, 1.4, 14);
  imagenes.isla = t;
  imagenes.isla_ocaso = CL_P.mitad(CL_P.silueta(t, "#4a1c38", 0.3));
  const tn = CL_P.silueta(t, "#050d22", 0.68), gt = T.g(tn);
  for (const x of [353, 369]) { gt.fillStyle = T.radial(gt, x + 3.5, 276, 16, [[0, "rgba(255,190,90,.75)"], [1, "rgba(255,190,90,0)"]]); gt.fillRect(x - 14, 258, 36, 36); gt.fillStyle = "#ffd88a"; gt.fillRect(x, 272, 7, 8); }
  gt.fillStyle = "#ffd88a"; T.caja(gt, F.x - 7, 206, 6, 10, 3); gt.fill();
  imagenes.isla_noche = tn;

  // ---------- la luz ----------
  const haz = T.lienzo(230, 75), gh = T.g(haz); // la mitad de su tamaño: el reloj lo estira
  gh.filter = "blur(2px)"; T.poligono(gh, [[4, 35.5], [4, 39.5], [236, 72], [236, 3]]); gh.fillStyle = T.lineal(gh, 0, 0, 230, 0, [[0, "rgba(255,246,205,.95)"], [0.3, "rgba(255,240,180,.5)"], [1, "rgba(255,236,170,0)"]]); gh.fill(); gh.filter = "none";
  imagenes.haz = haz;
  const hi = T.lienzo(230, 75), gi = T.g(hi); gi.translate(230, 0); gi.scale(-1, 1); gi.drawImage(haz, 0, 0); imagenes.haz_izq = hi;
  const br = T.lienzo(70, 70), gb = T.g(br); gb.fillStyle = T.radial(gb, 35, 35, 35, [[0, "rgba(255,255,240,1)"], [0.14, "rgba(255,246,200,.95)"], [0.4, "rgba(255,225,140,.35)"], [1, "rgba(255,215,120,0)"]]); gb.fillRect(0, 0, 70, 70); imagenes.brillo = br;

  // ---------- mar: tres olas que corren, se repiten cada 150 ----------
  const ola = (alto, amp, arriba, abajo, espuma, semilla) => {
    const c = T.lienzo(600, alto), k = T.g(c), r = T.azar(semilla), P = 150, y = (x) => { const f = (((x % P) + P) % P) / P; return 5 + amp * (1 - Math.pow(Math.abs(Math.sin(Math.PI * f)), 0.7)) ; };
    k.beginPath(); k.moveTo(0, alto); for (let x = 0; x <= 600; x += 2) k.lineTo(x, amp + 8 - y(x)); k.lineTo(600, alto); k.closePath(); k.fillStyle = T.lineal(k, 0, 0, 0, alto, [[0, arriba], [1, abajo]]); k.fill();
    k.save(); k.clip(); const lista = Array.from({ length: 26 }, () => [r() * P, 10 + r() * (alto - 10), 8 + r() * 26, r()]);
    for (let q = -1; q < 5; q++) for (const [x, yy, w, a] of lista) { k.strokeStyle = `rgba(${espuma},${0.08 + a * 0.22})`; k.lineWidth = 1 + a; k.beginPath(); k.moveTo(q * P + x, yy + 3); k.quadraticCurveTo(q * P + x + w / 2, yy - 3, q * P + x + w, yy + 3); k.stroke(); }
    k.restore();
    k.strokeStyle = `rgba(${espuma},${amp < 6 ? 0.45 : 0.9})`; k.lineWidth = amp < 6 ? 1.6 : 2.6; k.beginPath(); for (let x = 0; x <= 600; x += 2) k[x ? "lineTo" : "moveTo"](x, amp + 9 - y(x)); k.stroke();
    return c;
  };
  imagenes.ola1 = ola(70, 5, "#3f8fae", "#2b7398", "225,245,250", 3);
  imagenes.ola2 = ola(80, 9, "#2a7698", "#1b5679", "225,245,250", 5);
  imagenes.ola3 = ola(110, 14, "#1c5a7c", "#0a2c47", "235,250,252", 8);
  const mn = T.lienzo(4, 80), gm = T.g(mn); gm.fillStyle = T.lineal(gm, 0, 0, 0, 80, [[0, "rgba(4,12,32,.45)"], [0.2, "rgba(4,12,32,.68)"], [1, "rgba(2,6,20,.8)"]]); gm.fillRect(0, 0, 4, 80); imagenes.mar_noche = mn;
  const mo = T.lienzo(4, 80), go = T.g(mo); go.fillStyle = T.lineal(go, 0, 0, 0, 80, [[0, "rgba(255,150,90,.55)"], [0.5, "rgba(150,50,90,.35)"], [1, "rgba(40,15,50,.5)"]]); go.fillRect(0, 0, 4, 80); imagenes.mar_ocaso = mo;
  // rompiente contra la roca
  const es = T.lienzo(150, 80), ge = T.g(es), re = T.azar(4); for (let i = 0; i < 260; i++) { const a = -Math.PI * (0.15 + re() * 0.7), d = re() * 62, x = 75 + Math.cos(a) * d * 1.1, y = 76 + Math.sin(a) * d; ge.fillStyle = `rgba(245,252,255,${(1 - d / 66) * 0.8})`; T.disco(ge, x, y, 0.8 + re() * 3.4 * (1 - d / 80)); ge.fill(); }
  imagenes.espuma = es;
  imagenes.lluvia = CL_P.lluvia(450, 450, 210, { semilla: 4, largo: 26, incl: 9, alfa: 0.5 });
  imagenes.nieve = CL_P.nieve(480, 450, 150, { semilla: 6, rmin: 0.8, rmax: 2.8 });
  const nb = T.lienzo(4, 225), gnb = T.g(nb); gnb.fillStyle = T.lineal(gnb, 0, 0, 0, 225, [[0, "rgba(200,208,214,.25)"], [0.6, "rgba(214,221,226,.78)"], [1, "rgba(190,200,208,.5)"]]); gnb.fillRect(0, 0, 4, 225); imagenes.niebla = nb;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "rgba(150,180,205,.65)"; ga.lineWidth = 1.4; ga.lineJoin = "round";
  T.poligono(ga, [[F.x - an(178), 178], [F.x + an(178), 178], [F.x + an(292), 292], [F.x - an(292), 292]]); ga.stroke(); for (let i = 1; i < 6; i++) { const y = 178 + i * 19; ga.beginPath(); ga.moveTo(F.x - an(y), y); ga.lineTo(F.x + an(y), y); ga.stroke(); }
  ga.strokeRect(F.x - 13, 145, 26, 28); ga.beginPath(); ga.moveTo(F.x - 17, 146); ga.quadraticCurveTo(F.x, 108, F.x + 17, 146); ga.stroke();
  ga.beginPath(); roca.slice(0, 11).forEach(([x, y], i) => ga[i ? "lineTo" : "moveTo"](x, y)); ga.stroke();
  for (const [y, q] of [[326, 0], [352, 60], [380, 20]]) { ga.strokeStyle = "rgba(80,130,165,.55)"; ga.beginPath(); for (let x = 0; x < 450; x += 3) ga[x ? "lineTo" : "moveTo"](x, y - 7 * (1 - Math.pow(Math.abs(Math.sin(Math.PI * (x + q) / 150)), 0.7))); ga.stroke(); }
  ga.fillStyle = "#ffe08a"; T.disco(ga, F.x, 159, 4.5); ga.fill();
  imagenes.amb = a;

  const bravo = T.clima.es(T.clima.VIENTO, T.clima.TORMENTA, T.clima.LLUVIA), NO = `(1 - ${T.luz.DIA})`;
  const prendido = `clamp(${NO} + (${T.clima.es(T.clima.NIEBLA, T.clima.TORMENTA)} ? 0.5 : 0), 0, 1)`;
  // El haz da la vuelta cada 6 s: se acorta y se alarga con el coseno, de un lado y del otro.
  const vuelta = `cos((${T.anim.ciclo(6)}) * 6.283185)`;
  const olaX = (n, h, y, p, amp) => X.imagen(n, n, { x: -150, y, w: 600, h, extra: X.transform("x", `-150 + (${T.anim.ciclo(p)}) * 150`) + X.transform("y", `${y} + ${T.anim.onda(4, p / 10)} * (${bravo} ? ${amp * 2.6} : ${amp})`) });
  const partes = [
    X.imagen("dia", "dia", enC),
    X.imagen("ocaso", "ocaso", { ...enC, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }),
    X.imagen("noche", "noche", { ...enC, alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    CL_P.astro("sol", "sol", 130, { x0: 30, x1: 420, base: H, alto: 252, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }),
    CL_P.astro("luna", "luna", 110, { x0: 30, x1: 420, base: H, alto: 252, cuenta: T.luz.LUNA, alfa: T.luz.noche() }),
    X.grupo("nubes_g", [X.cinta("nubes", "nubes", { x: -450, y: 100, w: 900, h: 170, dx: 450, ciclo: T.anim.cicloLento(3) })], { extra: X.transform("alpha", `220 - ${NO} * 170`) }),
    T.clima.capa("cubierto", CL_P.MAL_TIEMPO, [X.imagen("velo", "velo", enC), X.cinta("nubarrones", "nubarrones", { x: -450, y: 0, w: 900, h: 220, dx: 450, ciclo: T.anim.ciclo(60) })]),
    X.grupo("cielo_noche_velo", [T.clima.capa("oscuro", CL_P.MAL_TIEMPO, [`<PartDraw name="oscuro_r" x="0" y="0" width="450" height="320"><Rectangle x="0" y="0" width="450" height="320"><Fill color="#B0050B1C"/></Rectangle></PartDraw>`])], { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    `<PartDraw name="relampago" x="0" y="0" width="450" height="320" alpha="0"><Rectangle x="0" y="0" width="450" height="320"><Fill color="#EAF1FF"/></Rectangle>${X.transform("alpha", CL_P.relampago(215))}</PartDraw>`,
    olaX("ola1", 70, H - 4, 12, 1),
    X.imagen("isla", "isla"),
    X.imagen("isla_ocaso", "isla_ocaso", { alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }),
    X.imagen("isla_noche", "isla_noche", { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    X.imagen("espuma", "espuma", { x: 172, y: 300, w: 150, h: 80, alpha: 0, pivotX: 0.5, pivotY: 1, extra: X.transform("alpha", `clamp(${T.anim.onda(4)}, 0, 1) * (${bravo} ? 255 : 130)`) + X.transform("scaleY", `0.35 + clamp(${T.anim.onda(4)}, 0, 1) * (${bravo} ? 0.95 : 0.35)`) }),
    olaX("ola2", 80, 330, 10, 2), olaX("ola3", 110, 356, 6, 3),
    X.imagen("mar_ocaso", "mar_ocaso", { x: 0, y: H - 4, w: 450, h: 154, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }),
    X.imagen("mar_noche", "mar_noche", { x: 0, y: H - 4, w: 450, h: 154, alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    T.clima.capa("niebla_g", [T.clima.NIEBLA], [X.imagen("niebla", "niebla")]),
    X.grupo("luz", [
      X.imagen("haz", "haz", { x: F.x, y: F.y - 75, w: 460, h: 150, pivotX: 0, pivotY: 0.5, extra: X.transform("scaleX", `clamp(${vuelta}, 0.02, 1)`) + X.transform("alpha", `clamp(${vuelta} * 4, 0, 1) * 255`) }),
      X.imagen("haz_izq", "haz_izq", { x: F.x - 460, y: F.y - 75, w: 460, h: 150, pivotX: 1, pivotY: 0.5, extra: X.transform("scaleX", `clamp(0 - ${vuelta}, 0.02, 1)`) + X.transform("alpha", `clamp(${vuelta} * -4, 0, 1) * 255`) }),
      X.imagen("brillo", "brillo", { x: F.x - 50, y: F.y - 50, w: 100, h: 100 }),
    ], { alpha: 0, extra: X.transform("alpha", `${prendido} * 255`) }),
    T.clima.capa("lluvia_g", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
    T.clima.capa("nieve_g", [T.clima.NIEVE], [X.imagen("nieve", "nieve", { x: -15, y: -450, w: 480, h: 900, extra: X.transform("y", `-450 + (${T.anim.ciclo(10)}) * 450`) + X.transform("x", `-15 + ${T.anim.onda(5)} * 12`) })]),
    ...CL_P.hora("hora", 40, 62, 250, 100, { fuente: "letra", tam: 82, alfaSombra: 150, dy: 3 }),
    ...CL_P.rotulo("clima", 40, 152, 250, 24, CL_P.TEMP_Y_ESTADO(), { fuente: "SYNC_TO_DEVICE", tam: 16, alfaSombra: 210, si: CL_P.HAY_CLIMA }),
  ];
  return {
    ficha: { nombre: "Faro", descripcion: "Un faro a rayas en una isla del sur. De noche y con niebla se prende y barre el mar; las olas rompen contra la roca y crecen con lluvia, viento o tormenta. El sol y la luna cruzan según la hora.", estilo: "Animada", acento: "#E2574A" },
    tipo: "DIGITAL", comentario: "Haz con scaleX por coseno, olas en cinta que crecen con el clima, cielo por hora.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("hora_amb", 40, 62, 250, 100, X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 82, color: "#C6D3DE" })]),
    fuentes: { letra: { archivo: "jost400.ttf", texto: "0123456789:" } },
  };
});
