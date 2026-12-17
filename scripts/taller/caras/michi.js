// Michi: un reloj de pared con forma de gato, de los de cocina de los años 50. Los ojos van y vienen, la cola hace de
// péndulo al revés, la hora se lee en la panza. De día entra el sol por la ventana; de noche, la luna (más fuerte
// cuanto más llena) y los ojos brillan verdes.
T.cara("michi", () => {
  const C = T.C, imagenes = {};
  const TINTA = "#10343a", VERDE = "#1f8e8c", CREMA = "#fff3d6";
  const E = { cx: 225, cy: 268, r: 78 };                    // la esfera, en la panza
  const OJOS = [[192, 108], [258, 108]], CAJA = { x: 158, y: 72, w: 134, h: 72 };
  const COLA = { x: 225, y: 352, tam: 200 };

  // ---------- la pared ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(50);
  g.save(); T.disco(g, C, C, 225); g.clip();
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#e8b64e"], [0.5, "#d9a03a"], [1, "#b97c24"]]); g.fillRect(0, 0, 450, 450);
  for (let x = 0; x < 450; x += 9) { g.fillStyle = `rgba(120,70,10,${0.03 + az() * 0.05})`; g.fillRect(x, 0, 1.5, 450); }
  // empapelado: rombos y estrellitas
  for (let j = 0, y = 12; y < 460; y += 46, j++) for (let x = j % 2 ? 0 : 34; x < 470; x += 68) {
    g.save(); g.translate(x, y);
    g.fillStyle = "rgba(255,243,214,.5)"; g.beginPath(); g.moveTo(0, -17); g.quadraticCurveTo(2.5, -2.5, 13, 0); g.quadraticCurveTo(2.5, 2.5, 0, 17); g.quadraticCurveTo(-2.5, 2.5, -13, 0); g.quadraticCurveTo(-2.5, -2.5, 0, -17); g.fill();
    g.fillStyle = "rgba(31,142,140,.55)"; T.disco(g, 34, 0, 3.2); g.fill();
    g.strokeStyle = "rgba(160,70,30,.35)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(34, -12); g.lineTo(34, -7); g.moveTo(34, 7); g.lineTo(34, 12); g.moveTo(22, 0); g.lineTo(27, 0); g.moveTo(41, 0); g.lineTo(46, 0); g.stroke();
    g.restore();
  }
  g.fillStyle = T.radial(g, 150, 120, 380, [[0, "rgba(255,240,200,.25)"], [0.5, "rgba(255,240,200,0)"], [1, "rgba(60,20,0,.35)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  imagenes.pared = c;

  // luz de la ventana sobre la pared (cuatro paños): la del sol y la de la luna
  const V = { x: 318, y: 96, w: 124, h: 250 };
  const luzDeVentana = (color0, color1) => {
    const k = T.lienzo(V.w, V.h), q = T.g(k); q.translate(-V.x, -V.y);
    q.save(); T.disco(q, C, C, 222); q.clip(); q.filter = "blur(1.6px)";
    const esquina = (u, v) => [332 + u * 92 - v * 8, 112 + u * 34 + v * 178];
    for (const [u0, v0] of [[0, 0], [0.53, 0], [0, 0.53], [0.53, 0.53]]) {
      q.beginPath(); [[u0, v0], [u0 + 0.47, v0], [u0 + 0.47, v0 + 0.47], [u0, v0 + 0.47]].forEach(([u, v], i) => { const [x, y] = esquina(u, v); q[i ? "lineTo" : "moveTo"](x, y); }); q.closePath();
      q.fillStyle = T.lineal(q, 330, 110, 420, 320, [[0, color0], [1, color1]]); q.fill();
    }
    q.restore();
    return k;
  };
  imagenes.sol = luzDeVentana("rgba(255,244,190,.62)", "rgba(255,226,150,.30)");
  imagenes.luna = luzDeVentana("rgba(190,215,255,.50)", "rgba(150,180,255,.22)");

  // ---------- la cola (péndulo) ----------
  const cola = T.lienzo(COLA.tam, COLA.tam), gc = T.g(cola), m = COLA.tam / 2;
  const trazoCola = () => { gc.beginPath(); gc.moveTo(m, m - 6); gc.bezierCurveTo(m - 2, m + 30, m + 4, m + 52, m, m + 70); gc.bezierCurveTo(m - 4, m + 86, m + 14, m + 92, m + 18, m + 80); };
  gc.lineCap = "round";
  T.conSombra(gc, () => { trazoCola(); gc.strokeStyle = TINTA; gc.lineWidth = 21; gc.stroke(); }, { blur: 8, dx: 6, dy: 6, color: "rgba(60,25,0,.45)" });
  trazoCola(); gc.strokeStyle = VERDE; gc.lineWidth = 15; gc.stroke();
  gc.save(); trazoCola(); gc.lineWidth = 15; gc.strokeStyle = CREMA; gc.setLineDash([9, 13]); gc.lineDashOffset = -16; gc.lineCap = "butt"; gc.stroke(); gc.restore();
  trazoCola(); gc.strokeStyle = "rgba(255,255,255,.22)"; gc.lineWidth = 3; gc.stroke();
  imagenes.cola = cola;

  // ---------- el gato ----------
  const ojo = (q, [x, y], d = 0) => MM_ovalo(q, x, y, 23 - d, 27 - d);
  const gato = (q, lineas) => {
    const fig = (camino, relleno, o = {}) => MM_figura(q, camino, lineas ? "#000" : relleno, { borde: lineas ? "#4a7a7c" : TINTA, ancho: lineas ? 2 : 3.5, ...o });
    // patas de abajo
    for (const s of [-1, 1]) fig(() => MM_ovalo(q, C + s * 44, 358, 24, 13, s * 0.2), T.lineal(q, 0, 346, 0, 372, [[0, VERDE], [1, "#12686a"]]));
    // cuerpo
    fig(() => MM_ovalo(q, E.cx, E.cy, 102, 100), T.radial(q, E.cx, E.cy, 104, [[0, "#2aa6a2"], [0.75, VERDE], [1, "#12686a"]], 190, 220));
    // orejas
    for (const s of [-1, 1]) {
      fig(() => { q.beginPath(); q.moveTo(C + s * 80, 96); q.quadraticCurveTo(C + s * 88, 48, C + s * 76, 24); q.quadraticCurveTo(C + s * 46, 40, C + s * 22, 60); q.closePath(); }, T.lineal(q, C + s * 80, 24, C + s * 30, 90, [[0, "#12686a"], [1, VERDE]]));
      if (!lineas) fig(() => { q.beginPath(); q.moveTo(C + s * 72, 78); q.quadraticCurveTo(C + s * 77, 52, C + s * 71, 40); q.quadraticCurveTo(C + s * 54, 50, C + s * 42, 62); q.closePath(); }, "#f4a6a0", { ancho: 0 });
    }
    // cabeza
    fig(() => { q.beginPath(); q.moveTo(C, 50); q.bezierCurveTo(C + 60, 50, C + 86, 78, C + 86, 112); q.bezierCurveTo(C + 86, 150, C + 50, 170, C, 170); q.bezierCurveTo(C - 50, 170, C - 86, 150, C - 86, 112); q.bezierCurveTo(C - 86, 78, C - 60, 50, C, 50); q.closePath(); },
      T.radial(q, C, 110, 92, [[0, "#2aa6a2"], [0.8, VERDE], [1, "#157a7a"]], 195, 80));
    if (!lineas) {
      // hocico crema
      MM_ovalo(q, C, 148, 34, 20); q.fillStyle = CREMA; q.fill();
      // rayas de la frente
      q.strokeStyle = "rgba(16,52,58,.55)"; q.lineWidth = 3; q.lineCap = "round";
      for (const dx of [-12, 0, 12]) { q.beginPath(); q.moveTo(C + dx, 56); q.lineTo(C + dx * 0.8, 68 - Math.abs(dx) * 0.3); q.stroke(); }
    }
    // ojos (sin pupilas)
    for (const o of OJOS) fig(() => ojo(q, o), T.radial(q, o[0], o[1], 28, [[0, "#ffffff"], [1, "#e6ecd8"]]), { ancho: lineas ? 2 : 3.5 });
    // nariz, boca y bigotes
    fig(() => { q.beginPath(); q.moveTo(C - 7, 138); q.lineTo(C + 7, 138); q.lineTo(C, 146); q.closePath(); }, "#e8706a", { ancho: lineas ? 1.5 : 2 });
    q.save(); q.strokeStyle = lineas ? "#4a7a7c" : TINTA; q.lineCap = "round"; q.lineWidth = lineas ? 1.5 : 2.4;
    q.beginPath(); q.moveTo(C, 146); q.lineTo(C, 152); q.quadraticCurveTo(C - 8, 160, C - 15, 153); q.moveTo(C, 152); q.quadraticCurveTo(C + 8, 160, C + 15, 153); q.stroke();
    q.lineWidth = lineas ? 1.2 : 2;
    for (const s of [-1, 1]) for (const [dy, a] of [[-6, -8], [0, 0], [6, 8]]) { q.beginPath(); q.moveTo(C + s * 34, 148 + dy); q.lineTo(C + s * 98, 146 + dy + a); q.stroke(); }
    q.restore();
    // patas de arriba, agarradas a la esfera
    for (const s of [-1, 1]) fig(() => MM_ovalo(q, C + s * 84, 206, 17, 12, s * -0.7), T.lineal(q, 0, 194, 0, 220, [[0, "#2aa6a2"], [1, VERDE]]));
    // moño a lunares
    for (const s of [-1, 1]) fig(() => { q.beginPath(); q.moveTo(C, 180); q.lineTo(C + s * 38, 164); q.quadraticCurveTo(C + s * 44, 180, C + s * 38, 197); q.closePath(); }, T.lineal(q, C, 164, C + s * 40, 197, [[0, "#f0523a"], [1, "#c02a1c"]]));
    if (!lineas) for (const [dx, dy] of [[-28, 176], [-18, 184], [-30, 188], [28, 176], [18, 184], [30, 188]]) { T.disco(q, C + dx, dy, 2.6); q.fillStyle = CREMA; q.fill(); }
    fig(() => T.caja(q, C - 9, 171, 18, 19, 5), "#d83a26");
    // esfera
    if (lineas) { q.strokeStyle = "#4a7a7c"; q.lineWidth = 2; T.disco(q, E.cx, E.cy, E.r); q.stroke(); for (let i = 0; i < 12; i++) { const [x0, y0] = T.pol(E.r - (i % 3 ? 7 : 13), i * 30, E.cx, E.cy), [x1, y1] = T.pol(E.r - 3, i * 30, E.cx, E.cy); q.beginPath(); q.moveTo(x0, y0); q.lineTo(x1, y1); q.stroke(); } return; }
    T.disco(q, E.cx, E.cy, E.r + 6); q.fillStyle = T.lineal(q, E.cx - E.r, E.cy - E.r, E.cx + E.r, E.cy + E.r, [[0, "#0e4a50"], [1, "#39b4ae"]]); q.fill();
    T.hundido(q, () => T.disco(q, E.cx, E.cy, E.r), { fondo: T.radial(q, E.cx, E.cy, E.r, [[0, "#fffaf0"], [0.8, CREMA], [1, "#ecd9ae"]], E.cx - 20, E.cy - 25), prof: 4, cx: E.cx, cy: E.cy, r: E.r });
    for (let i = 0; i < 60; i++) { const largo = i % 5 ? 4 : 9, [x0, y0] = T.pol(E.r - 5 - largo, i * 6, E.cx, E.cy), [x1, y1] = T.pol(E.r - 5, i * 6, E.cx, E.cy);
      q.strokeStyle = i % 5 ? "rgba(16,52,58,.45)" : TINTA; q.lineWidth = i % 5 ? 1 : 2.4; q.beginPath(); q.moveTo(x0, y0); q.lineTo(x1, y1); q.stroke(); }
    // en el lugar del 6, la ventanita de la fecha
    T.ventana(q, E.cx - 15, E.cy + E.r - 40, 30, 21, { fondo: "#fffdf6", marco: [[0, "#0e4a50"], [1, "#39b4ae"]], grosor: 2, radio: 3 });
    [[12, 0], [3, 90], [9, 270]].forEach(([n, a]) => { const [x, y] = T.pol(E.r - 29, a, E.cx, E.cy); T.texto(q, String(n), x, y + 1, { fuente: "bebas", tam: 27, color: TINTA }); });
    for (const a of [30, 60, 120, 150, 210, 240, 300, 330]) { const [x, y] = T.pol(E.r - 23, a, E.cx, E.cy); T.disco(q, x, y, 2.6); q.fillStyle = "#d83a26"; q.fill(); }
  };
  const cuerpo = T.lienzo(), gg = T.g(cuerpo);
  // sombra del gato sobre la pared
  const silueta = T.lienzo(), gs = T.g(silueta); gato(gs, false);
  gg.save(); T.disco(gg, C, C, 225); gg.clip();
  gg.save(); gg.filter = "blur(9px)"; gg.globalAlpha = 0.42; gg.drawImage(silueta, 9, 10); gg.globalCompositeOperation = "source-in"; gg.fillStyle = "#3a1a00"; gg.fillRect(0, 0, 450, 450); gg.restore();
  gg.drawImage(silueta, 0, 0);
  gg.restore();
  imagenes.gato = cuerpo;

  // pupilas (de día redondas, de noche finitas) y ojos que brillan de noche
  const recortar = (lienzo) => { const k = T.lienzo(CAJA.w, CAJA.h); T.g(k).drawImage(lienzo, -CAJA.x, -CAJA.y); return k; };
  const pupilas = (rx, ry) => { const k = T.lienzo(), q = T.g(k);
    for (const [x, y] of OJOS) { MM_ovalo(q, x, y, rx, ry); q.fillStyle = "#0a1a1e"; q.fill(); MM_ovalo(q, x - rx * 0.35, y - ry * 0.45, rx * 0.3, ry * 0.2); q.fillStyle = "#ffffff"; q.fill(); }
    return recortar(k); };
  imagenes.pupilas = pupilas(10, 18); imagenes.pupilas_n = pupilas(5.5, 20);
  const br = T.lienzo(), gb = T.g(br);
  for (const o of OJOS) { gb.save(); gb.shadowColor = "rgba(150,255,80,.9)"; gb.shadowBlur = 12; ojo(gb, o, 2.5); gb.fillStyle = T.radial(gb, o[0], o[1], 26, [[0, "#eaffa0"], [0.6, "#9cf04a"], [1, "#3fae2a"]]); gb.fill(); gb.restore(); }
  imagenes.brillo = recortar(br);

  // ---------- la noche ----------
  const n = T.lienzo(90, 90), gn = T.g(n); gn.scale(0.2, 0.2);
  gn.fillStyle = "rgba(6,10,40,.66)"; gn.fillRect(0, 0, 450, 450);
  gn.globalCompositeOperation = "destination-out"; gn.fillStyle = T.radial(gn, E.cx, E.cy, E.r + 16, [[0, "rgba(0,0,0,.62)"], [0.8, "rgba(0,0,0,.55)"], [1, "rgba(0,0,0,0)"]]); gn.fillRect(0, 0, 450, 450);
  imagenes.noche = n;

  // ---------- agujas ----------
  const mano = (largo, ancho, cola, color, filo) => T.aguja((q) => {
    q.beginPath(); q.moveTo(C - ancho / 2, C + cola); q.lineTo(C - ancho / 2, C - largo + ancho); q.lineTo(C, C - largo); q.lineTo(C + ancho / 2, C - largo + ancho); q.lineTo(C + ancho / 2, C + cola); q.closePath();
    q.fillStyle = color; q.fill();
    if (filo) { q.fillStyle = filo; q.fillRect(C - 0.8, C - largo + ancho + 2, 1.6, largo - ancho - 8); }
  }, ancho, { sombraBlur: 2, sombraAlfa: 0.4 });
  const hora = mano(44, 9, 9, TINTA, "rgba(255,243,214,.8)"), minuto = mano(63, 7, 10, TINTA, "rgba(255,243,214,.8)");
  const segundo = T.aguja((q) => { q.fillStyle = "#d83a26"; q.fillRect(C - 0.9, C - 66, 1.8, 82); T.disco(q, C, C + 16, 3.6); q.fill(); T.disco(q, C, C, 5.5); q.fill(); T.disco(q, C, C, 2); q.fillStyle = CREMA; q.fill(); }, 12, { sombraBlur: 1.5, sombraAlfa: 0.35 });
  const horaA = mano(44, 9, 9, "#9fc8c4"), minutoA = mano(63, 7, 10, "#cfe6e2");
  Object.assign(imagenes, { hora: hora.img, hora_s: hora.sombra, minuto: minuto.img, minuto_s: minuto.sombra, segundo: segundo.img, segundo_s: segundo.sombra, hora_a: horaA.img, minuto_a: minutoA.img });
  const DY = E.cy - C, apagar = T.xml.ambiente("alpha", 0), prender = T.xml.ambiente("alpha", 255);

  // gato en líneas para el ambiente
  const la = T.lienzo(), gla = T.g(la); gato(gla, true);
  for (const [x, y] of OJOS) { MM_ovalo(gla, x, y, 5, 16); gla.fillStyle = "#4a7a7c"; gla.fill(); }
  imagenes.gato_amb = la;

  // ---------- la escena ----------
  const cubierto = T.clima.es(T.clima.NUBLADO, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA);
  const vaiven = T.anim.onda(2), llena = "(1 - abs([MOON_PHASE_POSITION] - 14) / 14)";
  const ojos = (nombre, recurso, alfa) => T.xml.imagen(nombre, recurso, { x: CAJA.x, y: CAJA.y, w: CAJA.w, h: CAJA.h,
    extra: T.xml.transform("x", `${CAJA.x} + ${vaiven} * 7.5`) + T.xml.transform("alpha", alfa) + T.xml.gyro(0.09, 0.05) });
  const partes = [
    T.xml.imagen("pared", "pared"),
    T.xml.imagen("sol", "sol", { x: V.x, y: V.y, w: V.w, h: V.h, extra: T.xml.transform("alpha", `${cubierto} ? 0 : ${T.luz.dia()}`) }),
    `<PartDraw name="gris" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#3A4658"/></Rectangle>${T.xml.transform("alpha", `${cubierto} ? 46 : 0`)}</PartDraw>`,
    T.xml.imagen("cola", "cola", { x: COLA.x - COLA.tam / 2, y: COLA.y - COLA.tam / 2, w: COLA.tam, h: COLA.tam, extra: T.xml.transform("angle", `${T.anim.onda(2, 0.5)} * 17`) }),
    T.xml.imagen("gato", "gato"),
    T.luz.capaNoche("noche", [T.xml.imagen("noche_img", "noche")]),
    T.xml.imagen("luna", "luna", { x: V.x, y: V.y, w: V.w, h: V.h, alpha: 0, extra: T.xml.transform("alpha", `${cubierto} ? 0 : ${T.luz.noche()} * (0.25 + 0.75 * ${llena})`) }),
    // relámpago: un destello cada diez segundos cuando hay tormenta
    T.clima.capa("relampago", [T.clima.TORMENTA], [`<PartDraw name="destello" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#E6F0FF"/></Rectangle>${T.xml.transform("alpha", `clamp(1 - abs(${T.anim.ciclo(10)} - 0.73) * 60, 0, 1) * 110`)}</PartDraw>`]),
    T.xml.imagen("brillo", "brillo", { x: CAJA.x, y: CAJA.y, w: CAJA.w, h: CAJA.h, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    ojos("pupilas", "pupilas", T.luz.dia()),
    ojos("pupilas_n", "pupilas_n", T.luz.noche()),
    T.xml.texto("fecha", E.cx - 20, E.cy + E.r - 41, 40, 23, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "cifras", tam: 19, color: "#D83A26" }),
  ];
  const agujas = T.xml.agujas([
    { tipo: "Hour", recurso: "hora_s", a: hora, dx: 2, dy: DY + 3, extra: apagar }, { tipo: "Hour", recurso: "hora", a: hora, dy: DY, extra: apagar },
    { tipo: "Minute", recurso: "minuto_s", a: minuto, dx: 3, dy: DY + 4, extra: apagar }, { tipo: "Minute", recurso: "minuto", a: minuto, dy: DY, extra: apagar },
    { tipo: "Second", recurso: "segundo_s", a: segundo, dx: 3, dy: DY + 5, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, dy: DY, extra: apagar },
    { tipo: "Hour", recurso: "hora_a", a: horaA, dy: DY, alpha: 0, extra: prender }, { tipo: "Minute", recurso: "minuto_a", a: minutoA, dy: DY, alpha: 0, extra: prender },
  ]);
  return {
    ficha: { nombre: "Michi", descripcion: "Un reloj de pared con forma de gato, de los de cocina de los años 50: los ojos van y vienen, la cola hace de péndulo y la hora se lee en la panza. De día entra el sol por la ventana; de noche entra la luna, más fuerte cuanto más llena, y los ojos brillan verdes. Con tormenta, relámpagos.", estilo: "Animada", acento: "#1F8E8C" },
    tipo: "ANALOG", comentario: "Reloj de gato de diseño propio. Ojos y cola con el segundero fino (ida y vuelta cada 2 s), pupilas con Gyro, luz de sol o de luna según la hora, el clima y [MOON_PHASE_POSITION].",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente([T.xml.imagen("gato_amb", "gato_amb")]) + agujas,
    fuentes: { cifras: { archivo: "bebas.ttf", texto: "0123456789" } },
  };
});
