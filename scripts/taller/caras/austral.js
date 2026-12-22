// Austral: aurora austral sobre un lago helado, con pingüinos mirando. Las cortinas de luz ondulan solas y se avivan
// con los pasos; la luna sale según la hora y brilla según su fase. Siempre es de noche allá abajo.
T.cara("austral", () => {
  const imagenes = {}, X = T.xml, H = 296, C = 225;
  const f = T.lienzo(), g = T.g(f);
  g.fillStyle = T.lineal(g, 0, 0, 0, H, [[0, "#02040f"], [0.55, "#061634"], [1, "#0e3350"]]); g.fillRect(0, 0, 450, H);
  g.save(); g.translate(150, 110); g.rotate(-0.6); g.fillStyle = T.lineal(g, 0, -50, 0, 50, [[0, "rgba(140,160,255,0)"], [0.5, "rgba(170,180,255,.12)"], [1, "rgba(140,160,255,0)"]]); g.fillRect(-320, -50, 640, 100); g.restore();
  CL_P.estrellas(g, 0, 0, 450, H - 20, 330, 23);
  // cruz del sur
  for (const [x, y, r] of [[92, 96, 2.1], [100, 140, 2.3], [78, 121, 1.9], [113, 113, 1.8], [104, 127, 1.1]]) { g.fillStyle = T.radial(g, x, y, r * 4, [[0, "rgba(255,255,255,.95)"], [0.25, "rgba(200,220,255,.7)"], [1, "rgba(180,200,255,0)"]]); T.disco(g, x, y, r * 4); g.fill(); }
  imagenes.cielo = f;

  // ---------- cortinas de aurora ----------
  const cortina = (semilla, base, amp, alto, colores) => { // lienzo 260 × 130, estirado al doble
    const W = 260, Hh = 130, c = T.lienzo(W, Hh), k = T.g(c), r = T.azar(semilla), n1 = r() * 7, n2 = r() * 7, n3 = r() * 7;
    k.globalCompositeOperation = "lighter";
    for (let x = 0; x < W; x += 1) {
      const u = x / W, y = base + amp * (Math.sin(u * 5.2 + n1) * 0.6 + Math.sin(u * 11 + n2) * 0.3), h = alto * (0.55 + 0.25 * Math.sin(u * 9 + n3) + 0.28 * Math.abs(Math.sin(u * 47 + n1 * 3)) + r() * 0.1);
      const i = (0.45 + 0.35 * Math.sin(u * 14 + n2) + 0.2 * Math.sin(u * 61 + n3)) * Math.min(1, u * 5, (1 - u) * 5);
      k.fillStyle = T.lineal(k, 0, y - h, 0, y + 6, [[0, `rgba(${colores[2]},0)`], [0.35, `rgba(${colores[2]},${0.3 * i})`], [0.7, `rgba(${colores[1]},${0.62 * i})`], [0.94, `rgba(${colores[0]},${Math.max(0, i)})`], [1, `rgba(${colores[0]},0)`]].map(([p, q]) => [p, q.replace(/,-[\d.e-]+\)/, ",0)")]));
      k.fillRect(x, y - h, 1.6, h + 6);
    }
    const d = T.lienzo(W, Hh), kd = T.g(d); kd.filter = "blur(1.3px)"; kd.drawImage(c, 0, 0); return d;
  };
  imagenes.aurora1 = cortina(4, 104, 18, 92, ["150,255,190", "40,230,150", "60,120,230"]);
  imagenes.aurora2 = cortina(9, 88, 22, 82, ["120,255,210", "30,200,170", "150,70,220"]);
  imagenes.aurora3 = cortina(15, 112, 10, 66, ["200,255,170", "70,235,120", "230,70,150"]);
  // resplandor general (chico, estirado)
  const re = T.lienzo(90, 60), gr = T.g(re); gr.scale(1, 0.62); gr.fillStyle = T.radial(gr, 45, 52, 45, [[0, "rgba(60,240,160,.42)"], [0.6, "rgba(40,190,150,.15)"], [1, "rgba(40,160,150,0)"]]); gr.fillRect(0, 0, 90, 100); imagenes.resplandor = re;
  imagenes.luna = CL_P.luna(84);

  // ---------- montañas, lago y hielo ----------
  const t = T.lienzo(), m = T.g(t), az = T.azar(31);
  const picos = [[-10, H], [-10, 252], [24, 226], [48, 246], [82, 204], [112, 236], [134, 222], [166, 250], [200, 238], [232, 262], [268, 244], [300, 214], [322, 236], [352, 192], [384, 228], [412, 214], [462, 250], [462, H]];
  T.poligono(m, picos); m.fillStyle = T.lineal(m, 0, 190, 0, H, [[0, "#c4dcea"], [0.5, "#5f86a6"], [1, "#1c3a56"]]); m.fill();
  m.save(); T.poligono(m, picos); m.clip();
  for (const [x, y] of [[24, 226], [82, 204], [134, 222], [200, 238], [268, 244], [300, 214], [352, 192], [412, 214]]) { // cara en sombra, quebrada
    m.beginPath(); m.moveTo(x, y - 1); let px = x, py = y; while (py < H) { px += -5 + az() * 13; py += 7 + az() * 8; m.lineTo(px, py); } m.lineTo(x + 90, H); m.lineTo(x + 34, y + 34); m.closePath(); m.fillStyle = "rgba(10,30,58,.55)"; m.fill();
    for (let i = 0; i < 9; i++) { const yy = y + 12 + az() * 50, xx = x - (yy - y) * (0.3 + az() * 0.6); m.strokeStyle = "rgba(20,48,80,.4)"; m.lineWidth = 0.8 + az(); m.beginPath(); m.moveTo(xx, yy); m.lineTo(xx - 5 - az() * 8, yy + 9 + az() * 9); m.stroke(); }
  }
  m.restore();
  imagenes.monte = (() => { const c = T.lienzo(450, 110); T.g(c).drawImage(t, 0, -190); return c; })();
  // lago: oscuro, transparente para que el reflejo se vea debajo de un velo de hielo
  const lg = T.lienzo(450, 154), gl = T.g(lg);
  gl.fillStyle = T.lineal(gl, 0, 0, 0, 154, [[0, "#0d3148"], [0.4, "#07203a"], [1, "#020a18"]]); gl.fillRect(0, 0, 450, 154); imagenes.lago = lg;
  const rv = (src) => { const c = T.lienzo(src.width, 65), k = T.g(c); k.translate(0, 65); k.scale(1, -0.5); k.filter = "blur(2px)"; k.drawImage(src, 0, 0); k.filter = "none"; k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = "destination-in"; k.fillStyle = T.lineal(k, 0, 0, 0, 65, [[0, "rgba(0,0,0,.75)"], [1, "rgba(0,0,0,.1)"]]); k.fillRect(0, 0, c.width, 65); return c; };
  imagenes.reflejo1 = rv(imagenes.aurora1); imagenes.reflejo2 = rv(imagenes.aurora2);
  // témpanos y orilla de hielo con pingüinos
  const o = T.lienzo(450, 170), k = T.g(o); k.translate(0, -280);
  for (let i = 0; i < 46; i++) { const y = H + 5 + az() * 70; k.fillStyle = `rgba(180,235,235,${0.05 + az() * 0.16})`; k.beginPath(); k.ellipse(az() * 450, y, 8 + az() * 44, 0.6 + az() * 0.9, 0, 0, 7); k.fill(); }
  const tempano = (x, y, s) => { T.poligono(k, [[x - 26 * s, y], [x - 18 * s, y - 13 * s], [x - 6 * s, y - 20 * s], [x + 5 * s, y - 15 * s], [x + 16 * s, y - 22 * s], [x + 28 * s, y]]); k.fillStyle = T.lineal(k, x - 20 * s, y - 20 * s, x + 20 * s, y, [[0, "#e8fbff"], [0.5, "#8fc4d6"], [1, "#35708f"]]); k.fill(); T.poligono(k, [[x - 26 * s, y], [x + 28 * s, y], [x + 18 * s, y + 7 * s], [x - 18 * s, y + 7 * s]]); k.fillStyle = "rgba(90,180,200,.28)"; k.fill(); };
  tempano(92, 327, 0.85); tempano(330, 318, 0.6);
  const orilla = () => { k.beginPath(); k.moveTo(-5, 392); k.bezierCurveTo(60, 366, 120, 382, 180, 372); k.bezierCurveTo(250, 360, 320, 374, 455, 356); k.lineTo(455, 455); k.lineTo(-5, 455); k.closePath(); };
  orilla(); k.fillStyle = T.lineal(k, 0, 360, 0, 450, [[0, "#cfeef0"], [0.18, "#7fb2c6"], [1, "#16324c"]]); k.fill(); k.save(); orilla(); k.clip(); for (let i = 0; i < 90; i++) { k.fillStyle = az() < 0.5 ? `rgba(235,255,250,${az() * 0.2})` : `rgba(10,40,70,${az() * 0.2})`; k.beginPath(); k.ellipse(az() * 450, 366 + az() * 84, 8 + az() * 40, 1 + az() * 4, 0, 0, 7); k.fill(); } k.restore();
  const pinguino = (x, y, s, mira, cria) => {
    k.save(); k.translate(x, y); k.scale(s * mira, s);
    k.fillStyle = "rgba(4,16,34,.4)"; k.beginPath(); k.ellipse(5, 1, 17, 3.6, 0, 0, 7); k.fill();
    k.fillStyle = "#e8962e"; k.beginPath(); k.ellipse(-4, 0, 5, 2, 0, 0, 7); k.ellipse(5, 0, 5, 2, 0, 0, 7); k.fill();
    k.fillStyle = cria ? T.lineal(k, -12, 0, 12, 0, [[0, "#b9c4cc"], [1, "#66757f"]]) : T.lineal(k, -13, 0, 13, 0, [[0, "#3c5068"], [0.5, "#141d2b"], [1, "#070b14"]]);
    k.beginPath(); k.moveTo(0, -52); k.bezierCurveTo(9, -52, 10, -42, 9.5, -37); k.bezierCurveTo(16, -28, 15, -4, 8, -1); k.lineTo(-8, -1); k.bezierCurveTo(-15, -4, -16, -28, -9.5, -37); k.bezierCurveTo(-10, -42, -9, -52, 0, -52); k.fill();
    k.fillStyle = cria ? "#e6ecee" : T.lineal(k, -8, -36, 10, 0, [[0, "#ffffff"], [1, "#a9c6cf"]]); k.beginPath(); k.moveTo(3, -36); k.bezierCurveTo(12, -28, 11, -5, 4, -2); k.bezierCurveTo(-6, -2, -8, -26, 3, -36); k.fill();
    if (!cria) { k.fillStyle = "#f2b43c"; k.beginPath(); k.ellipse(4.5, -40, 2.6, 4.4, -0.4, 0, 7); k.fill(); }
    k.fillStyle = cria ? "#48545c" : "#10161f"; k.beginPath(); k.moveTo(-9, -34); k.bezierCurveTo(-17, -22, -17, -14, -13, -10); k.bezierCurveTo(-10, -18, -8, -26, -9, -34); k.fill();
    T.poligono(k, [[7, -48], [17, -51], [8, -44]]); k.fillStyle = "#d9822a"; k.fill();
    k.fillStyle = "#fff"; T.disco(k, 4.4, -46.6, 1.5); k.fill(); k.fillStyle = "#000"; T.disco(k, 4.9, -46.8, 0.8); k.fill();
    k.strokeStyle = "rgba(120,255,200,.55)"; k.lineWidth = 1.2; k.beginPath(); k.moveTo(-9.5, -37); k.bezierCurveTo(-10, -42, -9, -52, 0, -52); k.stroke();
    k.restore();
  };
  pinguino(128, 412, 1.02, 1); pinguino(161, 415, 0.62, -1, true); pinguino(192, 409, 0.95, -1); pinguino(318, 398, 0.78, -1);
  T.g(o).setTransform(1, 0, 0, 1, 0, 0);
  imagenes.orilla = o;
  imagenes.nieve = CL_P.nieve(480, 450, 150, { semilla: 6, rmin: 0.7, rmax: 2.6 });
  imagenes.nubes = CL_P.mitad(CL_P.cintaNubes(450, 200, [[50, 60, 44, { luz: "#33475f", sombra: "#101c30", semilla: 3, alfa: 0.85 }], [190, 110, 38, { luz: "#33475f", sombra: "#101c30", semilla: 6, alfa: 0.8 }], [330, 60, 46, { luz: "#33475f", sombra: "#101c30", semilla: 9, alfa: 0.85 }]]));

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.lineWidth = 1.3; ga.lineJoin = "round"; ga.strokeStyle = "rgba(120,165,190,.6)"; ga.beginPath(); picos.slice(1, -1).forEach(([x, y], i) => ga[i ? "lineTo" : "moveTo"](x, y)); ga.stroke();
  for (let q = 0; q < 3; q++) { ga.strokeStyle = ["rgba(70,220,150,.8)", "rgba(60,190,170,.6)", "rgba(130,90,210,.6)"][q]; ga.beginPath(); for (let x = 20; x < 430; x += 4) ga[x > 20 ? "lineTo" : "moveTo"](x, 194 - q * 12 + 9 * Math.sin(x / 48 + q * 0.7) + 5 * Math.sin(x / 21 + q)); ga.stroke(); }
  imagenes.amb = a;

  const vivo = "(0.55 + 0.45 * clamp([STEP_PERCENT] / 100, 0, 1))";
  const onda = (n, x, y, w, h, px, fx, ax, pa, fa, al) => X.imagen(n, n, { x, y, w, h, extra: X.transform("x", `${x} + ${T.anim.onda(px, fx)} * ${ax}`) + X.transform("alpha", `(${al} + ${T.anim.onda(pa, fa)} * ${255 - al}) * ${vivo}`) });
  const partes = [
    X.imagen("cielo", "cielo"),
    CL_P.astro("luna", "luna", 84, { x0: 40, x1: 410, base: H - 20, alto: 210, cuenta: T.luz.LUNA, alfa: `(1 - ${T.luz.DIA}) * (90 + 165 * (1 - abs([MOON_PHASE_POSITION] - 14.765) / 14.765))` }),
    X.imagen("resplandor", "resplandor", { x: -40, y: 60, w: 530, h: 250, extra: X.transform("alpha", `(190 + ${T.anim.onda(6)} * 60) * ${vivo}`) }),
    onda("aurora2", -35, -10, 520, 260, 30, 0.2, 26, 10, 0.1, 175),
    onda("aurora1", -35, 20, 520, 260, 20, 0, 22, 6, 0.4, 190),
    onda("aurora3", -35, 24, 520, 260, 15, 0.6, 30, 5, 0.7, 150),
    T.clima.capa("nublado", CL_P.MAL_TIEMPO, [X.cinta("nubes", "nubes", { x: -450, y: 30, w: 900, h: 200, dx: 450, ciclo: T.anim.ciclo(60) })]),
    X.imagen("lago", "lago", { x: 0, y: H, w: 450, h: 154 }),
    onda("reflejo2", -35, H, 520, 130, 30, 0.2, 26, 10, 0.1, 150), onda("reflejo1", -35, H, 520, 130, 20, 0, 22, 6, 0.4, 160),
    X.imagen("monte", "monte", { x: 0, y: 190, w: 450, h: 110 }),
    X.imagen("orilla", "orilla", { x: 0, y: 280, w: 450, h: 170 }),
    T.clima.capa("nieve_g", [T.clima.NIEVE, T.clima.LLUVIA], [X.imagen("nieve", "nieve", { x: -15, y: -450, w: 480, h: 900, extra: X.transform("y", `-450 + (${T.anim.ciclo(12)}) * 450`) + X.transform("x", `-15 + ${T.anim.onda(6)} * 12`) })]),
    ...CL_P.hora("hora", 65, 52, 320, 100, { fuente: "letra", tam: 92, alfaSombra: 150, dy: 2 }),
    ...CL_P.rotulo("fecha", 85, 146, 280, 24, X.plantilla("%s %d", ["[DAY_OF_WEEK_F]", "[DAY]"], true), { fuente: "SYNC_TO_DEVICE", tam: 15, color: "#E4FFF2", espaciado: 0.14, alfaSombra: 150 }),
  ];
  return {
    ficha: { nombre: "Austral", descripcion: "Aurora austral sobre un lago helado, con la Cruz del Sur y una familia de pingüinos mirando. Las cortinas de luz ondulan sin parar y se avivan a medida que sumás pasos. Si en tu zona hay mal tiempo, allá nieva.", estilo: "Animada", acento: "#4BE3A0" },
    tipo: "DIGITAL", comentario: "Cortinas de aurora que ondulan y se reflejan; intensidad por pasos, luna por fase.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("hora_amb", 65, 52, 320, 100, X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "letra", tam: 92, color: "#BFE8D6" })]),
    fuentes: { letra: { archivo: "outfit300.ttf", texto: "0123456789:" } },
  };
});
