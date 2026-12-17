// Astrolabio: latón grabado. Limbo con las horas en romanos, calendario de meses y anillo del zodíaco fijos; una
// regla marca el día del año, la red calada gira una vuelta por día y las agujas son de acero azulado.
T.cara("astrolabio", () => {
  const C = T.C, imagenes = {}, tinta = "#33240a", filo = "rgba(255,238,180,.55)";
  const MESES = [["ENERO", 31], ["FEBRERO", 28], ["MARZO", 31], ["ABRIL", 30], ["MAYO", 31], ["JUNIO", 30], ["JULIO", 31], ["AGOSTO", 31], ["SEPTIEMBRE", 30], ["OCTUBRE", 31], ["NOVIEMBRE", 30], ["DICIEMBRE", 31]];
  const SIGNOS = ["ARIES", "TAURO", "GÉMINIS", "CÁNCER", "LEO", "VIRGO", "LIBRA", "ESCORPIO", "SAGITARIO", "CAPRICORNIO", "ACUARIO", "PISCIS"];
  const ROMANOS = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  const DIA = 360 / 365, ARIES = 79.5 * DIA;   // Aries empieza el 21 de marzo (día 80 del año)

  const c = T.lienzo(), g = T.g(c);
  const laton = (r0, r1, base, semilla) => T.cepilladoCircular(g, r0, r1, { base, semilla, lineas: Math.round((r1 - r0) * 2.4), contraste: 0.36 });
  // Grabado: cada trazo oscuro lleva un filo claro corrido abajo a la derecha.
  const trazo = (camino, ancho = 1) => { g.lineWidth = ancho; g.save(); g.translate(0.7, 0.7); g.strokeStyle = filo; camino(); g.stroke(); g.restore(); g.strokeStyle = tinta; camino(); g.stroke(); };
  const circulo = (r, ancho = 1, cx = C, cy = C) => trazo(() => T.disco(g, cx, cy, r), ancho);
  const raya = (ang, r0, r1, ancho = 1) => T.girado(g, ang, () => { g.fillStyle = filo; g.fillRect(C - ancho / 2 + 0.6, C - r1 + 0.5, ancho, r1 - r0); g.fillStyle = tinta; g.fillRect(C - ancho / 2, C - r1, ancho, r1 - r0); });
  const letras = (s, r, ang, o) => { const abajo = ang > 100 && ang < 260; g.save(); g.translate(0.6, 0.6); T.textoArco(g, s, r, ang, { ...o, abajo, color: filo }); g.restore(); T.textoArco(g, s, r, ang, { ...o, abajo, color: tinta }); };

  // ---------- limbo: las horas ----------
  laton(187, 225, "#cfa652", 3);
  T.chaflan(g, 219.5, 225, { paradas: T.ORO });
  circulo(219, 1); circulo(198.5, 0.8); circulo(187.6, 1.2);
  for (let i = 0; i < 60; i++) raya(i * 6, 188, i % 5 ? 193.5 : 198, i % 5 ? 0.8 : 1.5);
  ROMANOS.forEach((n, h) => { g.save(); g.translate(0.7, 0.7); T.textoArco(g, n, 208.5, h * 30, { fuente: "cinzel500", tam: 17, color: filo, espaciado: 0.6 }); g.restore(); T.textoArco(g, n, 208.5, h * 30, { fuente: "cinzel500", tam: 17, color: tinta, espaciado: 0.6 }); });

  // ---------- calendario ----------
  laton(157, 187, "#dab766", 11);
  circulo(165.5, 0.7); circulo(157.6, 1.2);
  let dia = 0;
  MESES.forEach(([nombre, dias]) => {
    raya(dia * DIA, 158, 187, 1.2);
    for (let d = 1; d < dias; d++) raya((dia + d) * DIA, 158, d % 10 === 0 ? 165.5 : d % 5 === 0 ? 163 : 160.6, d % 5 === 0 ? 0.75 : 0.5);
    letras(nombre, 176.3, (dia + dias / 2) * DIA, { fuente: "cinzel500", tam: 8.6, espaciado: 1 });
    dia += dias;
  });

  // ---------- zodíaco ----------
  laton(129, 157, "#c69c46", 17);
  circulo(151.5, 0.7); circulo(129.6, 1.2);
  SIGNOS.forEach((nombre, i) => {
    const a = ARIES + i * 30;
    raya(a, 130, 157, 1.1);
    for (let k = 1; k < 6; k++) raya(a + k * 5, 151.5, k % 2 === 0 ? 157 : 155, 0.6);
    letras(nombre, 140.6, a + 15, { fuente: "cinzel500", tam: 6.7, espaciado: 0.5 });
  });

  // ---------- tímpano: la proyección del cielo, grabada ----------
  T.disco(g, C, C, 129); g.fillStyle = T.radial(g, C, C, 135, [[0, "#9c782a"], [0.7, "#7a5a1b"], [1, "#5c4311"]], C - 40, C - 50); g.fill();
  T.cepilladoCircular(g, 0.1, 129, { base: "rgba(0,0,0,0)", semilla: 29, lineas: 150, contraste: 0.35 });
  T.hundido(g, () => T.disco(g, C, C, 129), { prof: 3, cx: C, cy: C, r: 129 });
  g.save(); T.disco(g, C, C, 124.5); g.clip();
  const ZEN = C - 70;                                     // el cenit
  for (let k = 0; k < 7; k++) circulo(104 - k * 14.6, k === 0 ? 1.1 : 0.7, C, C - 18 - k * 8.7); // almucantares
  for (const a of [-78, -54, -30, 30, 54, 78]) trazo(() => { const [x, y] = T.pol(104, 180 + a * 1.25, C, C - 18); g.beginPath(); g.moveTo(C, ZEN); g.quadraticCurveTo(C - Math.sin(T.rad(a)) * 96, ZEN + 26, x, y); }, 0.65); // acimutes
  for (const a of [-60, -40, -20, 20, 40, 60]) trazo(() => { const [x, y] = T.pol(124, 180 + a); const [x0, y0] = T.pol(104, 180 + a * 1.25, C, C - 18); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x) / 2 + a * 0.08, (y0 + y) / 2 + 6, x, y); }, 0.55); // horas desiguales
  trazo(() => { g.beginPath(); g.moveTo(C, C - 125); g.lineTo(C, C + 125); }, 0.8);
  trazo(() => { g.beginPath(); g.moveTo(C - 125, C); g.lineTo(C + 125, C); }, 0.8);
  g.restore();
  circulo(124.5, 1); circulo(84, 0.8); circulo(57, 0.8);   // trópicos y ecuador
  T.grano(c, 2.6, 8);
  imagenes.esfera = c;

  // ---------- ambiente: sólo las horas ----------
  const a = T.lienzo(), ga = T.g(a);
  ROMANOS.forEach((n, h) => T.textoArco(ga, n, 208.5, h * 30, { fuente: "cinzel500", tam: 17, color: "#8a733a", espaciado: 0.6 }));
  imagenes.esfera_amb = a;

  // ---------- red calada (gira una vuelta por día) ----------
  const TAM = 264;
  const hacerRed = (gx, m) => {
    const ey = m - 33.5;                                   // centro de la eclíptica
    gx.fillStyle = T.lineal(gx, 20, 20, TAM - 20, TAM - 20, [[0, "#fbe7a2"], [0.45, "#dcb65c"], [1, "#a8822e"]]);
    T.aro(gx, m, m, 118, 126); gx.fill("evenodd");
    T.aro(gx, m, ey, 82, 91.5); gx.fill("evenodd");
    gx.fillRect(m - 3.2, m - 124, 6.4, 248); gx.fillRect(m - 124, m - 3.2, 248, 6.4);
    T.aro(gx, m, m, 17, 23); gx.fill("evenodd"); T.disco(gx, m, m, 11); gx.fill();
    // punteros de estrellas: llamas curvas que nacen de los aros
    const llama = (cx, cy, r, ang, largo, vuelco) => {
      const [x1, y1] = T.pol(r, ang - 4.5, cx, cy), [x2, y2] = T.pol(r, ang + 4.5, cx, cy), [xp, yp] = T.pol(r + largo, ang + vuelco, cx, cy);
      const [xa, ya] = T.pol(r + largo * 0.55, ang - 3 + vuelco * 0.2, cx, cy), [xb, yb] = T.pol(r + largo * 0.5, ang + 5 + vuelco * 0.6, cx, cy);
      gx.beginPath(); gx.moveTo(x1, y1); gx.quadraticCurveTo(xa, ya, xp, yp); gx.quadraticCurveTo(xb, yb, x2, y2); gx.closePath(); gx.fill();
      T.disco(gx, xp, yp, 1.5); gx.fill();
    };
    [[24, 9], [63, -8], [112, 10], [158, -9], [203, 8], [247, -10], [296, 9], [338, -8]].forEach(([ang, v]) => llama(m, m, 119, ang, -21, v));
    [[140, 8], [180, -7], [221, 8]].forEach(([ang, v]) => llama(m, ey, 91, ang, 22, v));
    [[42, -9], [318, 9], [98, 8], [262, -8]].forEach(([ang, v]) => llama(m, ey, 82.5, ang, -19, v));
    // canto oscurecido (da espesor a la chapa) y grabados
    const fuera = T.lienzo(TAM, TAM), gf = T.g(fuera); gf.fillStyle = "#fff"; gf.fillRect(0, 0, TAM, TAM); gf.globalCompositeOperation = "destination-out"; gf.drawImage(gx.canvas, 0, 0);
    gx.save(); gx.globalCompositeOperation = "source-atop"; gx.shadowBlur = 1.6; gx.shadowColor = "rgba(70,44,4,.95)"; gx.drawImage(fuera, 0, 0); gx.drawImage(fuera, 0, 0);
    gx.strokeStyle = "rgba(60,38,4,.55)"; gx.shadowColor = "transparent"; gx.lineWidth = 0.6; T.disco(gx, m, m, 122); gx.stroke(); T.disco(gx, m, ey, 86.7); gx.stroke();
    for (let k = 0; k < 72; k++) T.girado(gx, k * 5, () => { gx.fillStyle = "rgba(60,38,4,.7)"; gx.fillRect(m - 0.4, ey - 91, 0.8, k % 6 === 0 ? 9 : 3.2); }, m, ey);
    gx.restore();
  };
  const red = T.chica(TAM, hacerRed, { sombraBlur: 2.6, sombraAlfa: 0.62 });
  imagenes.red = red.img; imagenes.red_s = red.sombra;

  // ---------- regla: marca el día del año sobre el calendario ----------
  const regla = T.aguja((g2) => {
    const pts = [[C, C - 186], [C + 5, C - 170], [C + 5, C + 30], [C, C + 40], [C - 5, C + 30], [C - 5, C - 170]];
    T.poligono(g2, pts); g2.fillStyle = T.dosCaras(g2, "#fbe9aa", "#b48d38"); g2.fill();
    g2.strokeStyle = "rgba(70,44,4,.8)"; g2.lineWidth = 0.7; T.poligono(g2, pts); g2.stroke();
    for (let r = 30; r < 168; r += 6) { g2.fillStyle = "rgba(60,38,4,.75)"; g2.fillRect(C - 5, C - r, r % 30 === 0 ? 4 : 2.2, 0.7); }
    T.disco(g2, C, C, 13); g2.fillStyle = T.metal(g2, C - 13, C - 13, 26, 26, T.ORO); g2.fill(); g2.strokeStyle = "rgba(70,44,4,.8)"; g2.stroke();
    T.disco(g2, C, C, 9); g2.strokeStyle = "rgba(70,44,4,.5)"; g2.lineWidth = 0.6; g2.stroke();
  }, 26, { sombraBlur: 2.4, sombraAlfa: 0.6 });
  imagenes.regla = regla.img; imagenes.regla_s = regla.sombra;

  // ---------- agujas de acero azulado ----------
  const azul = (g2, w) => T.lineal(g2, C - w / 2, 0, C + w / 2, 0, [[0, "#86a0ff"], [0.42, "#2f4bc4"], [1, "#0e1756"]]);
  const hoja = (ancho, largo, cola, pintar) => T.aguja((g2) => {
    g2.fillStyle = pintar(g2, ancho); g2.beginPath(); g2.moveTo(C, C - largo);
    g2.quadraticCurveTo(C + ancho * 0.75, C - largo * 0.5, C + 1.4, C - 12); g2.lineTo(C + 1.6, C + cola); g2.lineTo(C - 1.6, C + cola); g2.lineTo(C - 1.4, C - 12);
    g2.quadraticCurveTo(C - ancho * 0.75, C - largo * 0.5, C, C - largo); g2.fill();
    T.disco(g2, C, C, ancho * 0.62); g2.fill();
    g2.strokeStyle = "rgba(190,210,255,.5)"; g2.lineWidth = 0.6; g2.beginPath(); g2.moveTo(C, C - largo + 6); g2.lineTo(C, C - 14); g2.stroke();
  }, ancho + 4, { sombraAlfa: 0.55 });
  const claro = () => "#d9cfae";
  const hora = hoja(13, 118, 18, azul), minuto = hoja(10, 182, 22, azul), horaA = hoja(13, 118, 18, claro), minutoA = hoja(10, 182, 22, claro);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = azul(g2, 4); g2.fillRect(C - 0.7, C - 186, 1.4, 226);
    T.disco(g2, C, C + 34, 4.2); g2.fill(); T.disco(g2, C, C + 34, 2); g2.globalCompositeOperation = "destination-out"; g2.fill(); g2.globalCompositeOperation = "source-over";
    // el perno con su cuña
    T.disco(g2, C, C, 5.4); g2.fillStyle = T.metal(g2, C - 5, C - 5, 11, 11, T.ORO); g2.fill(); g2.strokeStyle = "rgba(70,44,4,.8)"; g2.lineWidth = 0.6; g2.stroke();
    g2.fillStyle = "#3a2606"; g2.fillRect(C - 4, C - 0.7, 8, 1.4);
  }, 14, { sombraAlfa: 0.5 });
  Object.assign(imagenes, { hora: hora.img, hora_s: hora.sombra, hora_amb: horaA.img, minuto: minuto.img, minuto_s: minuto.sombra, minuto_amb: minutoA.img, segundo: segundo.img, segundo_s: segundo.sombra });

  // ---------- XML ----------
  const apagar = T.xml.ambiente("alpha", 0), prender = T.xml.ambiente("alpha", 255);
  const delDia = T.xml.transform("angle", `([DAY_OF_YEAR] - 0.5) * ${DIA.toFixed(5)}`);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"),
    ...T.xml.giro("red", "red", C, C, TAM, "[HOUR_0_23_MINUTE] * 15", { sombra: "red_s", dx: 2, dy: 3 }),
    T.xml.imagen("regla_s", "regla_s", { x: regla.x + 2, y: 4, w: regla.w, h: 450, extra: delDia }),
    T.xml.imagen("regla", "regla", { x: regla.x, y: 0, w: regla.w, h: 450, extra: delDia })])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.xml.agujas([
      { tipo: "Hour", recurso: "hora_s", a: hora, dx: 3, dy: 5, extra: apagar }, { tipo: "Hour", recurso: "hora", a: hora, extra: apagar },
      { tipo: "Hour", recurso: "hora_amb", a: hora, alpha: 0, extra: prender },
      { tipo: "Minute", recurso: "minuto_s", a: minuto, dx: 4, dy: 6, extra: apagar }, { tipo: "Minute", recurso: "minuto", a: minuto, extra: apagar },
      { tipo: "Minute", recurso: "minuto_amb", a: minuto, alpha: 0, extra: prender },
      { tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  return {
    ficha: { nombre: "Astrolabio", descripcion: "Latón grabado: las horas en romanos, el calendario y el zodíaco; una regla marca el día del año, la red calada da una vuelta por día y las agujas son de acero azulado.", estilo: "Analógica", acento: "#D9B45C" },
    tipo: "ANALOG", comentario: "Astrolabio de latón: regla en el día del año (360/365 grados por día), red que gira con la hora (15 grados por hora).",
    imagenes, xml,
  };
});
