// Viaje: un mapa dibujado a tinta sobre pergamino. Un banderín rojo avanza por el sendero a lo largo del día (sale a
// medianoche de las lomas y llega a las 24 al pie del pico solitario), la rosa de los vientos gira con la muñeca,
// de noche se lee a la luz de una vela y, si el tiempo está feo, pasan nubes de aguada y llueve sobre el mapa.
// Los nombres del mapa son inventados.
T.cara("viaje", () => {
  const C = T.C, imagenes = {}, TINTA = "#3a2412";
  // El sendero: t de 0 a 1 es el día entero. La misma cuenta va en el XML para mover el banderín.
  const sx = (t) => 92 + 262 * t + 22 * Math.sin(t * 9.42), sy = (t) => 322 - 150 * t + 26 * Math.sin(t * 12.57 + 0.8);
  const TX = "([HOUR_0_23_MINUTE] / 24)", XS = `(92 + 262 * ${TX} + 22 * sin(${TX} * 9.42))`, YS = `(322 - 150 * ${TX} + 26 * sin(${TX} * 12.57 + 0.8))`;
  const cercaDelSendero = (x, y, d) => { for (let t = 0; t <= 1; t += 0.01) if (Math.hypot(x - sx(t), y - sy(t)) < d) return true; return false; };
  const rio = (u) => [172 + u * 262, 200 + u * 78 + 12 * Math.sin(u * 9) - 20 * u * u];   // de la sierra al borde derecho

  // ---------- pergamino ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(13);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, 200, 180, 300, [[0, "#f0dfb0"], [0.55, "#e2cb96"], [0.85, "#c9a96c"], [1, "#9a7440"]]); g.fill();
  TM_textura(c, { escala: 60, amp: 16, semilla: 5, oct: 5, tinte: [1, 0.9, 0.6] });
  TM_textura(c, { escala: 3, amp: 5, semilla: 6, oct: 2, ex: 0.3 });
  g.save(); T.disco(g, C, C, 225); g.clip();
  // manchas y dobleces
  for (let i = 0; i < 7; i++) { const x = az() * 450, y = az() * 450, r = 20 + az() * 50; g.fillStyle = T.radial(g, x, y, r, [[0, "rgba(120,80,30,.10)"], [0.8, "rgba(120,80,30,.07)"], [0.9, "rgba(110,70,25,.13)"], [1, "rgba(120,80,30,0)"]]); T.disco(g, x, y, r); g.fill(); }
  for (const [x0, y0, x1, y1] of [[150, 0, 146, 450], [300, 0, 304, 450], [0, 228, 450, 224]]) { g.strokeStyle = "rgba(90,60,20,.13)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = "rgba(255,245,210,.25)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 2, y0 + 2); g.lineTo(x1 + 2, y1 + 2); g.stroke(); }
  // orla de cartógrafo
  g.strokeStyle = TINTA; g.lineWidth = 1.6; T.disco(g, C, C, 213); g.stroke(); g.lineWidth = 0.8; T.disco(g, C, C, 208); g.stroke();
  for (let a = 0; a < 360; a += 7.5) { const [x0, y0] = T.pol(208, a), [x1, y1] = T.pol(a % 30 ? 211 : 213, a); g.lineWidth = a % 30 ? 0.8 : 1.6; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
  g.lineCap = "round"; g.lineJoin = "round";
  const tr = (pts, ancho = 1.3, color = TINTA) => { g.strokeStyle = color; g.lineWidth = ancho; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x + (az() - 0.5) * 0.9, y + (az() - 0.5) * 0.9) : g.moveTo(x, y))); g.stroke(); };
  // montes a mano alzada: dos trazos y rayado en la cara de sombra
  const monte = (x, y, w, h) => {
    g.fillStyle = T.lineal(g, 0, y - h, 0, y, [[0, "rgba(244,230,188,.95)"], [0.55, "rgba(240,224,180,.7)"], [1, "rgba(236,218,170,0)"]]); g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x, y - h); g.lineTo(x + w / 2, y); g.closePath(); g.fill();
    tr([[x - w / 2, y], [x - w * 0.25, y - h * 0.55], [x - w * 0.1, y - h * 0.8], [x, y - h]], 1.5); tr([[x, y - h], [x + w * 0.16, y - h * 0.6], [x + w * 0.3, y - h * 0.4], [x + w / 2, y]], 1.5);
    for (let k = 1; k < 6; k++) { const f = k / 6; tr([[x + w * 0.5 * f * 0.9, y - h * (1 - f) * 0.92], [x + w * 0.5 * f * 0.9 - w * 0.13, y - h * (1 - f) * 0.92 + h * 0.3 * f + 3]], 0.8); }
    tr([[x - w * 0.1, y - h * 0.8], [x - w * 0.02, y - h * 0.62], [x + w * 0.05, y - h * 0.7]], 0.8);
  };
  // la sierra
  [[84, 196, 34, 30], [112, 190, 40, 40], [144, 198, 36, 32], [98, 214, 38, 30], [132, 216, 42, 36], [170, 212, 36, 30], [66, 220, 30, 22]].forEach((m) => monte(...m));
  // el pico solitario, con su nube
  monte(364, 180, 74, 68); monte(398, 188, 28, 18);
  tr([[346, 124], [352, 119], [360, 121], [366, 116], [376, 118], [382, 124]], 1); tr([[350, 129], [362, 127], [378, 130]], 0.8);
  // río: dos orillas y aguada
  g.strokeStyle = "rgba(80,125,150,.4)"; g.lineWidth = 4.5; g.beginPath(); for (let u = 0; u <= 1.001; u += 0.02) { const [x, y] = rio(u); u ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  for (const d of [-2.6, 2.6]) { const pts = []; for (let u = 0; u <= 1.001; u += 0.04) { const [x, y] = rio(u); pts.push([x, y + d]); } tr(pts, 0.9); }
  // bosque: arbolitos, dejando libre el sendero y el río
  const arbol = (x, y, s) => { tr([[x, y], [x, y - 4 * s]], 1); g.fillStyle = "rgba(92,120,60,.55)"; T.disco(g, x, y - 7 * s, 3.6 * s); g.fill(); g.strokeStyle = TINTA; g.lineWidth = 0.9; g.beginPath(); g.arc(x, y - 7 * s, 3.6 * s, T.rad(120), T.rad(420)); g.stroke(); };
  const pino = (x, y, s) => { tr([[x, y], [x, y - 3 * s]], 1); g.fillStyle = "rgba(70,105,60,.6)"; g.beginPath(); g.moveTo(x - 3.4 * s, y - 3 * s); g.lineTo(x, y - 12 * s); g.lineTo(x + 3.4 * s, y - 3 * s); g.closePath(); g.fill(); g.strokeStyle = TINTA; g.lineWidth = 0.9; g.stroke(); };
  const arboles = [];
  for (let i = 0; i < 400 && arboles.length < 46; i++) {
    const x = 205 + az() * 120, y = 208 + az() * 78, [, ry] = rio((x - 172) / 262);
    if (cercaDelSendero(x, y - 5, 11) || [[0.5, 2, 16], [0.75, 6, 15]].some(([t, dx, dy]) => Math.hypot(x - sx(t) - dx, y - 6 - sy(t) - dy) < 13) || Math.abs(y - 4 - ry) < 9 || Math.hypot(x - 265, y - 248) > 62 || arboles.some(([ax, ay]) => Math.hypot(ax - x, ay - y) < 9)) continue;
    arboles.push([x, y]);
  }
  arboles.sort((a, b) => a[1] - b[1]).forEach(([x, y], i) => (i % 3 ? arbol(x, y, 1) : pino(x, y, 1)));
  // lomas del comienzo, con una puertita redonda
  for (const [x, y, w] of [[74, 350, 22], [96, 358, 30], [122, 354, 22], [86, 370, 26]]) { g.strokeStyle = TINTA; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, w / 2, Math.PI, 0); g.stroke(); }
  T.disco(g, 96, 354, 3.2); g.fillStyle = "rgba(70,110,60,.7)"; g.fill(); g.strokeStyle = TINTA; g.lineWidth = 0.9; g.stroke();
  // sendero de rayitas, con las horas anotadas
  for (let i = 1; i < 60; i++) { const t = i / 60, t2 = t + 0.006; g.strokeStyle = "#8a2a16"; g.lineWidth = 1.7; g.beginPath(); g.moveTo(sx(t), sy(t)); g.lineTo(sx(t2), sy(t2)); g.stroke(); }
  for (const [t, s, dx, dy] of [[0.25, "6", -4, 14], [0.5, "12", 2, 16], [0.75, "18", 6, 15]]) { T.disco(g, sx(t), sy(t), 2.6); g.fillStyle = "#8a2a16"; g.fill(); T.texto(g, s, sx(t) + dx, sy(t) + dy, { fuente: "fell", tam: 11, color: "#8a2a16" }); }
  // puente donde el sendero cruza el río
  let cruce = 0.6; for (let t = 0.4; t < 0.9; t += 0.002) { const [, ry] = rio((sx(t) - 172) / 262); if (Math.abs(sy(t) - ry) < 1.2) { cruce = t; break; } }
  g.save(); g.translate(sx(cruce), sy(cruce)); g.rotate(-0.45); g.fillStyle = "#f0dfb0"; g.fillRect(-7, -4.5, 14, 9); g.strokeStyle = TINTA; g.lineWidth = 1; g.beginPath(); g.moveTo(-8, -4.5); g.lineTo(8, -4.5); g.moveTo(-8, 4.5); g.lineTo(8, 4.5); g.stroke(); g.restore();
  // cruz de llegada
  tr([[sx(1) - 5, sy(1) - 5], [sx(1) + 5, sy(1) + 5]], 2, "#8a2a16"); tr([[sx(1) + 5, sy(1) - 5], [sx(1) - 5, sy(1) + 5]], 2, "#8a2a16");
  // nombres (inventados)
  const nombre = (s, x, y, giro = 0, tam = 11.5) => { g.save(); g.translate(x, y); g.rotate(T.rad(giro)); T.texto(g, s, 0, 0, { fuente: "fellcursiva", tam, color: TINTA, espaciado: 0.6 }); g.restore(); };
  nombre("Sierra del Trueno", 116, 236, -4); nombre("Bosque Viejo", 262, 300, -8); nombre("Río Largo", 384, 284, 10, 10.5); nombre("El Pico Solo", 352, 104, 0); nombre("Las Lomas", 158, 364, 0);
  // cartela de la hora: dos filetes con rombo
  for (const y of [58, 126]) { tr([[150, y], [300, y]], 1.1); tr([[162, y + (y < 90 ? 4 : -4)], [288, y + (y < 90 ? 4 : -4)]], 0.6); for (const x of [146, 304]) { g.fillStyle = TINTA; g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x, y - 3); g.lineTo(x + 4, y); g.lineTo(x, y + 3); g.closePath(); g.fill(); } }
  // base de la rosa de los vientos
  const R = { x: 338, y: 338, r: 36 };
  g.strokeStyle = TINTA; g.lineWidth = 1; T.disco(g, R.x, R.y, R.r + 5); g.stroke(); g.lineWidth = 0.6; T.disco(g, R.x, R.y, R.r + 2); g.stroke();
  for (let a = 0; a < 360; a += 11.25) { const [x0, y0] = T.pol(R.r + 2, a, R.x, R.y), [x1, y1] = T.pol(R.r + 5, a, R.x, R.y); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
  // bordes quemados
  g.fillStyle = T.radial(g, C, C, 225, [[0.8, "rgba(70,40,10,0)"], [0.95, "rgba(70,40,10,.35)"], [1, "rgba(40,20,5,.75)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  imagenes.mapa = c;

  // rosa de los vientos (gira)
  const rosa = T.lienzo(96, 96), gr = T.g(rosa), rc = 48;
  const punta = (ang, largo, ancho) => { for (const s of [-1, 1]) { gr.beginPath(); const [tx, ty] = T.pol(largo, ang, rc, rc), [bx, by] = T.pol(ancho, ang + s * 90, rc, rc); gr.moveTo(rc, rc); gr.lineTo(bx, by); gr.lineTo(tx, ty); gr.closePath(); gr.fillStyle = s < 0 ? TINTA : "#ead9a8"; gr.fill(); gr.strokeStyle = TINTA; gr.lineWidth = 0.8; gr.stroke(); } };
  for (const a of [45, 135, 225, 315]) punta(a, 20, 5); for (const a of [90, 180, 270]) punta(a, 34, 6.5);
  // el norte, en rojo
  for (const s of [-1, 1]) { gr.beginPath(); const [tx, ty] = T.pol(36, 0, rc, rc), [bx, by] = T.pol(6.5, s * 90, rc, rc); gr.moveTo(rc, rc); gr.lineTo(bx, by); gr.lineTo(tx, ty); gr.closePath(); gr.fillStyle = s < 0 ? "#8a2a16" : "#c9654a"; gr.fill(); gr.strokeStyle = TINTA; gr.lineWidth = 0.8; gr.stroke(); }
  T.disco(gr, rc, rc, 3); gr.fillStyle = "#ead9a8"; gr.fill(); gr.strokeStyle = TINTA; gr.stroke();
  T.texto(gr, "N", rc, 6, { fuente: "fell", tam: 11, color: TINTA });
  imagenes.rosa = rosa;

  // banderín y su onda
  const ban = T.lienzo(40, 40), gbn = T.g(ban);
  gbn.fillStyle = "rgba(40,20,5,.35)"; gbn.beginPath(); gbn.ellipse(20, 33, 6, 2.2, 0, 0, 7); gbn.fill();
  gbn.strokeStyle = TINTA; gbn.lineWidth = 1.8; gbn.lineCap = "round"; gbn.beginPath(); gbn.moveTo(20, 32); gbn.lineTo(20, 7); gbn.stroke();
  gbn.beginPath(); gbn.moveTo(20.5, 8); gbn.lineTo(36, 12); gbn.lineTo(20.5, 19); gbn.closePath(); gbn.fillStyle = T.lineal(gbn, 20, 8, 36, 19, [[0, "#d8321c"], [1, "#9a1c10"]]); gbn.fill(); gbn.strokeStyle = "#5a0e08"; gbn.lineWidth = 0.9; gbn.stroke();
  imagenes.banderin = ban;
  const on = T.lienzo(60, 60), gon = T.g(on); gon.strokeStyle = "rgba(190,40,20,.9)"; gon.lineWidth = 2.4; gon.beginPath(); gon.ellipse(30, 30, 27, 12, 0, 0, 7); gon.stroke(); imagenes.onda = on;

  // ---------- noche: se lee a la luz de una vela ----------
  const no = T.lienzo(), gno = T.g(no);
  T.disco(gno, C, C, 225); gno.fillStyle = T.radial(gno, 225, 215, 225, [[0, "rgba(60,25,0,.16)"], [0.6, "rgba(50,20,0,.36)"], [0.86, "rgba(30,12,0,.58)"], [1, "rgba(8,3,0,.93)"]]); gno.fill();
  imagenes.penumbra = TM_chico(no, 3);
  imagenes.vela = TM_halo(225, [[0, "rgba(255,200,110,.34)"], [0.5, "rgba(255,160,60,.13)"], [1, "rgba(255,140,40,0)"]]);
  // ---------- clima: nubes de aguada que cruzan el mapa ----------
  const nu = T.lienzo(450, 225), gnu = T.g(nu), azn = T.azar(8); gnu.scale(0.5, 0.5);
  for (let i = 0; i < 7; i++) { const x = azn() * 450, y = 165 + azn() * 250, s = 0.8 + azn() * 0.9; for (const o of [-450, 0, 450, 900]) for (const [dx, dy, r] of [[0, 0, 30], [32, 6, 24], [-32, 6, 22], [12, -14, 22], [-14, -10, 18], [58, 10, 14], [-56, 10, 13]]) { gnu.fillStyle = T.radial(gnu, x + o + dx * s, y + dy * s, r * s * 1.3, [[0, "rgba(70,74,92,.3)"], [0.7, "rgba(70,74,92,.2)"], [1, "rgba(70,74,92,0)"]]); T.disco(gnu, x + o + dx * s, y + dy * s, r * s * 1.3); gnu.fill(); } }
  imagenes.nubes = nu;

  // ---------- ambiente: sólo el sendero ----------
  const am = T.lienzo(), ga = T.g(am);
  for (let i = 0; i <= 60; i++) { const t = i / 60; T.disco(ga, sx(t), sy(t), i % 15 ? 1 : 2.4); ga.fillStyle = i % 15 ? "#6a5a3a" : "#9a7a4a"; ga.fill(); }
  const ra = TM_recorte(am, 2); imagenes.amb = ra.img;
  imagenes.punto = TM_halo(18, [[0, "rgba(230,90,50,1)"], [0.45, "rgba(200,60,30,.9)"], [1, "rgba(200,60,30,0)"]]);

  // ---------- partes ----------
  const hora = T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const cic = T.anim.ciclo(2);
  const partes = [
    T.xml.imagen("mapa", "mapa"),
    T.xml.imagen("rosa", "rosa", { x: R.x - 48, y: R.y - 48, w: 96, h: 96, extra: T.xml.transform("angle", `clamp([ACCELEROMETER_ANGLE_X], -40, 40) * 1.2 + 4 * ${T.anim.onda(6)}`) }),
    T.xml.imagen("onda", "onda", { x: 0, y: 0, w: 60, h: 60, extra: T.xml.transform("x", `${XS} - 30`) + T.xml.transform("y", `${YS} - 29`)
      + T.xml.transform("scaleX", `0.25 + (${cic}) * 0.85`) + T.xml.transform("scaleY", `0.25 + (${cic}) * 0.85`) + T.xml.transform("alpha", `(1 - (${cic})) * 230`) }),
    T.xml.imagen("banderin", "banderin", { x: 0, y: 0, w: 40, h: 40, extra: T.xml.transform("x", `${XS} - 20`) + T.xml.transform("y", `${YS} - 32`) }),
    T.clima.capa("nubes_g", [2, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE], [T.xml.cinta("nubes", "nubes", { x: -450, y: 0, w: 900, h: 450, dx: 450, ciclo: T.anim.ciclo(30) })]),
    T.clima.capa("parcial_g", [14, 15], [T.xml.cinta("nubes_p", "nubes", { x: -450, y: 0, w: 900, h: 450, dx: 450, ciclo: T.anim.ciclo(30) })], 130),
    ...TM_precipitacion(imagenes, { lluvia: { color: "50,60,90", n: 200 } }),
    T.luz.capaNoche("noche", [T.xml.imagen("penumbra", "penumbra"),
      T.xml.imagen("vela", "vela", { x: 0, y: -35, w: 450, h: 450, extra: T.xml.transform("alpha", `clamp(190 + 40 * ${T.anim.onda(2)} + 25 * ${T.anim.onda(3, 0.4)}, 0, 255)`) })]),
    T.xml.texto("hora", C - 110, 60, 220, 66, hora, { fuente: "letra", tam: 60, color: "#2A1808" }),
    T.xml.texto("fecha", C - 110, 378, 220, 20, T.xml.plantilla("%s %d", ["[DAY_OF_WEEK_F]", "[DAY]"]), { fuente: "cursiva", tam: 16, color: "#3A2412" }),
    T.xml.texto("clima", C - 90, 398, 180, 18, T.xml.plantilla("%s, %d°", ["[WEATHER.CONDITION_NAME]", "[WEATHER.TEMPERATURE]"]), { fuente: "cursiva", tam: 13.5, color: "#3A2412",
      extra: T.xml.transform("alpha", "[WEATHER.IS_AVAILABLE] ? 255 : 0") }),
  ];
  const ambiente = [T.xml.imagen("amb", "amb", { x: ra.x, y: ra.y, w: ra.w, h: ra.h }),
    T.xml.imagen("punto", "punto", { x: 0, y: 0, w: 18, h: 18, extra: T.xml.transform("x", `${XS} - 9`) + T.xml.transform("y", `${YS} - 9`) }),
    T.xml.texto("hora_amb", C - 110, 60, 220, 66, hora, { fuente: "letra", tam: 60, color: "#C9B58A" })];
  const letras = "abcdefghijklmnñopqrstuvwxyzáéíóúABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ";
  return {
    ficha: { nombre: "Viaje", descripcion: "Un mapa a tinta sobre pergamino. Un banderín rojo recorre el sendero a lo largo del día, la rosa de los vientos gira con tu muñeca y de noche el mapa se lee a la luz de una vela que tiembla. Con mal tiempo pasan nubes y llueve sobre el mapa; el clima queda anotado al pie.", estilo: "Animada", acento: "#C9654A" },
    tipo: "DIGITAL", comentario: "Mapa ilustrado: banderín que avanza con la hora por una curva (la misma cuenta dibuja el sendero), rosa con acelerómetro, capa de noche con vela y clima anotado. Letra: IM Fell English (OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "fell.ttf", texto: "0123456789:" }, cursiva: { archivo: "fellcursiva.ttf", texto: "0123456789°,. " + letras } },
  };
});
