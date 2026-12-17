// Esqueleto: el movimiento a la vista. Platina perlada, puentes con los cantos anglados, rubíes, tornillos azulados
// y engranajes que giran de verdad: el barrilete con la hora, la rueda de centro con los minutos, la tercera rueda,
// la de segundos (una vuelta por minuto, deslizándose), la de escape y el volante que oscila.
T.cara("esqueleto", () => {
  const C = T.C, imagenes = {}, RM = 172; // radio del movimiento
  const apagar = T.xml.ambiente("alpha", 0);
  // dónde va cada rueda: [x, y, radio]
  const P = { barrilete: [C - 62, C - 70, 58], centro: [C, C, 46], tercera: [C + 78, C - 48, 44], cuarta: [C + 70, C + 62, 34], escape: [C + 6, C + 102, 15], volante: [C - 72, C + 78, 44] };

  // ---------- una rueda dentada ----------
  const rueda = (g, c, r, dientes, { metal = T.ORO, rayos = 5, alto = 3.2, llanta = 6, maza = 8, anchoRayo = 4.5, pinon = 5 } = {}) => {
    const p = 360 / dientes;
    g.beginPath();
    for (let i = 0; i < dientes; i++) [[r - alto, -0.3], [r, -0.13], [r, 0.13], [r - alto, 0.3]].forEach(([rr, f], k) => { const [x, y] = T.pol(rr, (i + f) * p, c, c); (i || k) ? g.lineTo(x, y) : g.moveTo(x, y); });
    g.closePath(); g.fillStyle = T.metal(g, c - r, c - r, 2 * r, 2 * r, metal); g.fill();
    if (rayos) { // calado entre los rayos
      const ro = r - alto - llanta, ri = maza, gr = (x) => (Math.asin(Math.min(0.95, x)) * 180) / Math.PI;
      g.globalCompositeOperation = "destination-out";
      for (let i = 0; i < rayos; i++) {
        const a0 = (i * 360) / rayos, a1 = ((i + 1) * 360) / rayos, mo = gr(anchoRayo / 2 / ro), mi = gr(anchoRayo / 2 / ri);
        g.beginPath(); g.arc(c, c, ro, T.rad(a0 + mo - 90), T.rad(a1 - mo - 90)); g.arc(c, c, ri, T.rad(a1 - mi - 90), T.rad(a0 + mi - 90), true); g.closePath(); g.fill();
      }
    }
    g.globalCompositeOperation = "source-atop"; // acabado: cepillado en círculo y brillo
    const az = T.azar(Math.round(r * 7));
    for (let rr = 2; rr < r; rr += 0.8) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.16})` : `rgba(0,0,0,${az() * 0.16})`; g.lineWidth = 0.6; T.disco(g, c, c, rr); g.stroke(); }
    g.fillStyle = T.conico(g, c, c, -40, [[0, "rgba(255,255,255,.28)"], [0.25, "rgba(0,0,0,.25)"], [0.5, "rgba(255,255,255,.2)"], [0.75, "rgba(0,0,0,.28)"], [1, "rgba(255,255,255,.28)"]]); g.fillRect(0, 0, 2 * c, 2 * c);
    g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 0.7; T.disco(g, c, c, r - alto - 0.4); g.stroke();
    if (rayos) { g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 0.6; T.disco(g, c, c, r - alto - llanta + 0.5); g.stroke(); }
    g.globalCompositeOperation = "source-over";
    if (pinon) { T.disco(g, c, c, pinon); g.fillStyle = T.metal(g, c - pinon, c - pinon, 2 * pinon, 2 * pinon, T.ACERO); g.fill(); g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 0.5; g.stroke(); T.disco(g, c, c, 1.4); g.fillStyle = "#101010"; g.fill(); }
  };

  // ---------- fondo: platina perlada y aro de horas ----------
  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 209, 225, "acero");
  g.save(); T.disco(g, C, C, RM + 1); g.clip(); g.fillStyle = "#232529"; g.fillRect(0, 0, 450, 450);
  for (let y = 40, f = 0; y < 410; y += 10.4, f++) for (let x = 40 + (f % 2) * 6; x < 410; x += 12) { // perlado
    g.fillStyle = T.conico(g, x, y, 0, [[0, "rgba(255,255,255,.16)"], [0.25, "rgba(0,0,0,.22)"], [0.5, "rgba(255,255,255,.12)"], [0.75, "rgba(0,0,0,.22)"], [1, "rgba(255,255,255,.16)"]]);
    T.disco(g, x, y, 9); g.fill(); g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 0.5; g.stroke();
  }
  g.fillStyle = T.radial(g, C, C, RM, [[0, "rgba(0,0,0,.15)"], [0.7, "rgba(0,0,0,.3)"], [1, "rgba(0,0,0,.7)"]]); g.fillRect(0, 0, 450, 450);
  for (const [x, y, r] of Object.values(P)) { g.fillStyle = T.radial(g, x + 2, y + 4, r + 9, [[0, "rgba(0,0,0,.75)"], [(r - 2) / (r + 9), "rgba(0,0,0,.7)"], [1, "rgba(0,0,0,0)"]]); T.disco(g, x + 2, y + 4, r + 9); g.fill(); } // sombra de cada rueda
  g.restore();
  // aro de horas
  T.cepilladoCircular(g, RM, 209, { base: "#2b2d32", semilla: 9, contraste: 0.8 });
  T.hundido(g, () => T.disco(g, C, C, 209), { prof: 3, cx: C, cy: C, r: 209 });
  T.chaflan(g, RM - 1.4, RM + 1.2);
  for (let i = 0; i < 60; i++) if (i % 5) { const [x, y] = T.pol(190.5, i * 6); T.disco(g, x, y, 1.1); g.fillStyle = "#e6e8ea"; g.fill(); }
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    if (h === 0) { T.apliqueBarra(g, C - 10, C - 204, 8.6, 27, { marco: 1.8 }, 1.4); T.apliqueBarra(g, C + 1.4, C - 204, 8.6, 27, { marco: 1.8 }, 1.4); }
    else T.apliqueBarra(g, C - 4.6, C - 204, 9.2, 27, { marco: 1.9 }, 1.4);
  });
  imagenes.fondo = c;

  // ---------- ruedas ----------
  const barrilete = T.chica(124, (gb, cc) => {
    rueda(gb, cc, 58, 72, { metal: T.ACERO, rayos: 0, pinon: 0 });
    // tapa abierta: se ve el muelle enrollado
    T.disco(gb, cc, cc, 37); gb.fillStyle = "#0d0e10"; gb.fill();
    gb.strokeStyle = T.lineal(gb, cc - 36, cc - 36, cc + 36, cc + 36, [[0, "#e8ebee"], [0.5, "#7f868d"], [1, "#c9ced2"]]); gb.lineWidth = 1.5; gb.beginPath();
    for (let t = 0; t <= 9 * 360; t += 5) { const [x, y] = T.pol(8 + (t / (9 * 360)) * 27, t, cc, cc); t ? gb.lineTo(x, y) : gb.moveTo(x, y); } gb.stroke();
    gb.strokeStyle = "rgba(0,0,0,.6)"; gb.lineWidth = 1; T.disco(gb, cc, cc, 37); gb.stroke(); gb.strokeStyle = "rgba(255,255,255,.5)"; gb.lineWidth = 0.6; T.disco(gb, cc, cc, 38.2); gb.stroke();
    T.disco(gb, cc, cc, 7.6); gb.fillStyle = T.metal(gb, cc - 8, cc - 8, 16, 16, T.ACERO); gb.fill();
    gb.fillStyle = "#17181a"; gb.fillRect(cc - 3, cc - 3, 6, 6);
  });
  const centro = T.chica(100, (gc, cc) => rueda(gc, cc, 46, 64, { rayos: 4, maza: 9, anchoRayo: 5 }));
  const tercera = T.chica(96, (gt, cc) => rueda(gt, cc, 44, 60, { rayos: 5 }));
  const cuarta = T.chica(76, (gq, cc) => { rueda(gq, cc, 34, 48, { rayos: 5, llanta: 5, maza: 7, anchoRayo: 3.8 }); T.poligono(gq, [[cc, cc - 27], [cc - 2.6, cc - 20], [cc + 2.6, cc - 20]]); gq.fillStyle = "#d9244a"; gq.fill(); });
  const escape = T.chica(38, (ge, cc) => {
    ge.beginPath(); for (let i = 0; i < 15; i++) { const [x1, y1] = T.pol(15, i * 24, cc, cc), [x2, y2] = T.pol(10.4, i * 24 + 10, cc, cc), [x3, y3] = T.pol(10.4, i * 24 + 16, cc, cc); i ? ge.lineTo(x1, y1) : ge.moveTo(x1, y1); ge.lineTo(x2, y2); ge.lineTo(x3, y3); } ge.closePath();
    ge.fillStyle = T.metal(ge, cc - 15, cc - 15, 30, 30, T.ACERO); ge.fill();
    ge.globalCompositeOperation = "destination-out"; for (let i = 0; i < 3; i++) { const [x, y] = T.pol(6.2, i * 120 + 60, cc, cc); T.disco(ge, x, y, 2.6); ge.fill(); } ge.globalCompositeOperation = "source-over";
    T.disco(ge, cc, cc, 2.4); ge.fillStyle = "#3a3d41"; ge.fill();
  });
  const volante = T.chica(100, (gv, cc) => {
    gv.strokeStyle = "rgba(120,150,255,.95)"; gv.lineWidth = 0.8; gv.beginPath();
    for (let t = 0; t < 8 * 360; t += 6) { const [x, y] = T.pol(4 + (t / (8 * 360)) * 22, t, cc, cc); t ? gv.lineTo(x, y) : gv.moveTo(x, y); } gv.stroke();
    gv.fillStyle = T.metal(gv, cc - 44, cc - 44, 88, 88, T.ORO);
    T.aro(gv, cc, cc, 38, 43.5); gv.fill("evenodd");
    for (const k of [0, 120, 240]) T.girado(gv, k, () => { T.poligono(gv, [[cc - 2.6, cc], [cc - 1.6, cc - 39], [cc + 1.6, cc - 39], [cc + 2.6, cc]]); gv.fill(); }, cc, cc);
    gv.strokeStyle = "rgba(255,255,255,.6)"; gv.lineWidth = 0.6; T.disco(gv, cc, cc, 43.2); gv.stroke(); gv.strokeStyle = "rgba(60,35,0,.6)"; T.disco(gv, cc, cc, 38.2); gv.stroke();
    for (let k = 0; k < 8; k++) { const [x, y] = T.pol(44.6, k * 45 + 22.5, cc, cc); T.disco(gv, x, y, 2.7); gv.fillStyle = T.metal(gv, x - 3, y - 3, 6, 6, T.ORO); gv.fill(); gv.strokeStyle = "rgba(60,35,0,.7)"; gv.lineWidth = 0.5; gv.stroke(); }
    T.disco(gv, cc, cc, 5); gv.fillStyle = T.metal(gv, cc - 5, cc - 5, 10, 10, T.ORO); gv.fill();
  }, { sombraAlfa: 0.6 });
  Object.assign(imagenes, { barrilete: barrilete.img, centro: centro.img, tercera: tercera.img, cuarta: cuarta.img, escape: escape.img, volante: volante.img, volante_s: volante.sombra });

  // ---------- puentes ----------
  const m = T.lienzo(), gm = T.g(m); gm.fillStyle = "#000";
  const brazo = (x0, y0, x1, y1, w0, w1) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a); T.poligono(gm, [[x0 + nx * w0 / 2, y0 + ny * w0 / 2], [x1 + nx * w1 / 2, y1 + ny * w1 / 2], [x1 - nx * w1 / 2, y1 - ny * w1 / 2], [x0 - nx * w0 / 2, y0 - ny * w0 / 2]]); gm.fill(); };
  const boton = (x, y, r) => { T.disco(gm, x, y, r); gm.fill(); };
  const pies = [], rubies = [];
  const puente = (clave, angulos, { w0 = 13, w1 = 10, rb = 11.5 } = {}) => {
    const [x, y] = P[clave]; boton(x, y, rb); rubies.push([x, y]);
    for (const an of angulos) { const [px, py] = T.pol(159, an); brazo(x, y, px, py, w0, w1); boton(px, py, 9.5); pies.push([px, py]); }
  };
  puente("barrilete", [287, 348]); puente("tercera", [44, 84]); puente("cuarta", [108, 138]); puente("volante", [226, 252], { w0: 15, w1: 12, rb: 12.5 });
  brazo(P.barrilete[0], P.barrilete[1], C, C, 12, 12); boton(C, C, 13); // el puente del barrilete llega hasta el centro
  // placa en arco abajo, de donde sale el puente de la rueda de escape
  gm.beginPath(); gm.arc(C, C, 164, T.rad(150 - 90), T.rad(210 - 90)); gm.arc(C, C, 139, T.rad(210 - 90), T.rad(150 - 90), true); gm.closePath(); gm.fill();
  { const [x, y] = P.escape; boton(x, y, 8.5); rubies.push([x, y]); const [px, py] = T.pol(142, 177); brazo(x, y, px, py, 10, 12); }
  for (const an of [154, 206]) pies.push(T.pol(151.5, an));

  const pu = T.lienzo(), gp = T.g(pu);
  gp.save(); gp.filter = "blur(4px)"; gp.globalAlpha = 0.8; gp.drawImage(m, 2, 5); gp.restore(); // sombra sobre las ruedas
  const cuerpo = T.lienzo(), gc2 = T.g(cuerpo); gc2.drawImage(m, 0, 0); gc2.globalCompositeOperation = "source-in";
  gc2.fillStyle = T.lineal(gc2, 40, 40, 410, 410, [[0, "#73777e"], [0.35, "#4b4e54"], [0.7, "#33363b"], [1, "#25272b"]]); gc2.fillRect(0, 0, 450, 450);
  gc2.globalCompositeOperation = "source-atop"; // cepillado recto
  { const az = T.azar(31); gc2.translate(C, C); gc2.rotate(T.rad(32)); gc2.translate(-C, -C); for (let y = -100; y < 560; y += 0.7) { gc2.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.12})` : `rgba(0,0,0,${az() * 0.22})`; gc2.lineWidth = 0.6; gc2.beginPath(); gc2.moveTo(-100, y); gc2.lineTo(560, y); gc2.stroke(); } gc2.setTransform(1, 0, 0, 1, 0, 0); }
  gp.drawImage(cuerpo, 0, 0);
  const filo = (dx, dy, color) => { const f = T.lienzo(), gf = T.g(f); gf.drawImage(m, 0, 0); gf.globalCompositeOperation = "destination-out"; gf.drawImage(m, dx, dy); gf.globalCompositeOperation = "source-in"; gf.fillStyle = color; gf.fillRect(0, 0, 450, 450); gp.drawImage(f, 0, 0); };
  filo(2.6, 2.6, "rgba(235,240,245,.6)"); filo(1.2, 1.2, "rgba(255,255,255,.98)"); filo(-2.2, -2.2, "rgba(0,0,0,.3)"); filo(-1, -1, "rgba(0,0,0,.6)"); // cantos anglados
  for (const [x, y] of pies) { // tornillos azulados
    T.disco(gp, x, y, 5.2); gp.fillStyle = "rgba(0,0,0,.45)"; gp.fill();
    T.disco(gp, x, y, 4.5); gp.fillStyle = T.radial(gp, x, y, 5, [[0, "#86a0ff"], [0.6, "#2c47c0"], [1, "#0f1a5c"]], x - 1.5, y - 1.8); gp.fill();
    T.girado(gp, (x * 7 + y * 3) % 180, () => { gp.fillStyle = "#0a1038"; gp.fillRect(x - 0.65, y - 4.2, 1.3, 8.4); }, x, y);
  }
  for (const [x, y] of rubies) { // rubíes en chatones de oro
    T.disco(gp, x, y, 6.4); gp.fillStyle = T.metal(gp, x - 6.4, y - 6.4, 12.8, 12.8, T.ORO); gp.fill(); gp.strokeStyle = "rgba(60,35,0,.6)"; gp.lineWidth = 0.5; gp.stroke();
    T.disco(gp, x, y, 3.9); gp.fillStyle = T.radial(gp, x, y, 4.4, [[0, "#ffa3b4"], [0.5, "#d9244a"], [1, "#74081f"]], x - 1.3, y - 1.5); gp.fill();
    T.disco(gp, x - 1.2, y - 1.4, 0.9); gp.fillStyle = "rgba(255,255,255,.9)"; gp.fill(); T.disco(gp, x, y, 1); gp.fillStyle = "rgba(60,0,10,.7)"; gp.fill();
  }
  T.textoArco(gp, "ESQUELETO", 151.5, 180, { fuente: "jost400", tam: 12, color: "#2a2410", espaciado: 4.4, abajo: true });
  T.textoArco(gp, "ESQUELETO", 151, 180, { fuente: "jost400", tam: 12, color: "#e8c766", espaciado: 4.4, abajo: true });
  imagenes.puentes = pu;

  const a = T.lienzo(); T.B.indicesAmb(T.g(a), { r: 204, largo: 26, ancho: 8, color: "#8b9198" });
  imagenes.esfera_amb = a;
  imagenes.cristal = T.cristal(209, 0.05);

  // ---------- agujas espada caladas ----------
  const espada = (ancho, largo, cola) => T.aguja((gh) => {
    const hombro = C - largo + ancho * 1.3;
    T.poligono(gh, [[C, C - largo], [C + ancho / 2, hombro], [C + ancho * 0.3, C - 10], [C + 2.4, C + cola], [C - 2.4, C + cola], [C - ancho * 0.3, C - 10], [C - ancho / 2, hombro]]);
    gh.fillStyle = T.lineal(gh, C - ancho / 2, 0, C + ancho / 2, 0, [[0, "#ffffff"], [0.48, "#eef0f2"], [0.52, "#aeb4ba"], [1, "#8b9299"]]); gh.fill();
    gh.globalCompositeOperation = "destination-out"; // calado
    T.poligono(gh, [[C - ancho * 0.27, C - largo * 0.56], [C + ancho * 0.27, C - largo * 0.56], [C + ancho * 0.15, C - 20], [C - ancho * 0.15, C - 20]]); gh.fill();
    gh.globalCompositeOperation = "source-over";
    T.poligono(gh, [[C, C - largo + 5.5], [C + ancho * 0.3, hombro + 1], [C + ancho * 0.26, C - largo * 0.62], [C - ancho * 0.26, C - largo * 0.62], [C - ancho * 0.3, hombro + 1]]);
    gh.fillStyle = T.lineal(gh, 0, C - largo, 0, C - largo * 0.6, [[0, "#fbfcf7"], [1, "#dfe5d8"]]); gh.fill(); gh.strokeStyle = "rgba(0,0,0,.3)"; gh.lineWidth = 0.7; gh.stroke();
    gh.globalCompositeOperation = "destination-over"; gh.strokeStyle = "rgba(0,0,0,.55)"; gh.lineWidth = 1.6; T.poligono(gh, [[C, C - largo], [C + ancho / 2, hombro], [C + ancho * 0.3, C - 10], [C + 2.4, C + cola], [C - 2.4, C + cola], [C - ancho * 0.3, C - 10], [C - ancho / 2, hombro]]); gh.stroke(); gh.globalCompositeOperation = "source-over";
    T.disco(gh, C, C, 8.5); gh.fillStyle = T.metal(gh, C - 8.5, C - 8.5, 17, 17, T.ACERO); gh.fill(); gh.strokeStyle = "rgba(0,0,0,.4)"; gh.lineWidth = 0.6; gh.stroke();
  }, ancho, { sombraAlfa: 0.6 });
  const hora = espada(21, 106, 20), minuto = espada(16, 160, 22);
  T.eje(T.g(minuto.img), 4.6, { cx: minuto.w / 2 });

  const en = (clave) => P[clave];
  const xml = T.xml.soloActiva([T.xml.imagen("fondo", "fondo"),
    ...T.xml.giro("barrilete", "barrilete", en("barrilete")[0], en("barrilete")[1], 124, "[HOUR_0_11_MINUTE] * 30"),
    ...T.xml.giro("tercera", "tercera", en("tercera")[0], en("tercera")[1], 96, "[MINUTE_SECOND] * -48"),
    ...T.xml.giro("centro", "centro", C, C, 100, "[MINUTE_SECOND] * 6"),
    ...T.xml.giro("escape", "escape", en("escape")[0], en("escape")[1], 38, "[SECOND_MILLISECOND] * -36"),
    ...T.xml.giro("volante", "volante", en("volante")[0], en("volante")[1], 100, "sin([SECOND_MILLISECOND] * 18.85) * 120", { sombra: "volante_s", dx: 1, dy: 3 })], "movimiento")
    + T.xml.vueltaPorMinuto("cuarta", en("cuarta")[0], en("cuarta")[1], 76, { extra: apagar })
    + T.xml.soloActiva([T.xml.imagen("puentes", "puentes")], "puentes_g")
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.B.agujas(imagenes, { hora, minuto })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Esqueleto", descripcion: "El movimiento a la vista: platina perlada, puentes anglados, rubíes y tornillos azulados. Los engranajes giran de verdad y el volante late.", estilo: "Analógica", acento: "#D9244A" },
    tipo: "ANALOG", comentario: "Movimiento calado: cada rueda es una imagen que gira con su cuenta; la de segundos es un SecondHand con Sweep.",
    imagenes, xml,
  };
});
