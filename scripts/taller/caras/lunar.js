// Lunar: el cronógrafo que fue a la Luna. Bisel con escala de taquímetro, esfera negra mate escalonada y tres
// subesferas hundidas: pasos (a las 9), batería (a las 3) y 24 horas (a las 6).
T.cara("lunar", () => {
  const C = T.C, imagenes = {}, blanco = "#f1f1ec", crema = "#e9efe0";
  const c = T.lienzo(), g = T.g(c);

  // ---------- bisel de taquímetro ----------
  T.chaflan(g, 220, 225);
  g.save(); T.aro(g, C, C, 188, 220.5); g.fillStyle = "#0d0d0e"; g.fill("evenodd"); g.restore();
  g.save(); T.aro(g, C, C, 188, 220.5); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -50, [[0, "rgba(255,255,255,.16)"], [0.1, "rgba(255,255,255,.02)"], [0.25, "rgba(0,0,0,.2)"], [0.5, "rgba(255,255,255,.09)"], [0.75, "rgba(0,0,0,.25)"], [0.92, "rgba(255,255,255,.02)"], [1, "rgba(255,255,255,.16)"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  // Escala: a V km/h le corresponde el segundo 3600 / V, o sea el ángulo 21600 / V.
  const velocidades = [500, 400, 300, 250, 200, 180, 160, 140, 130, 120, 110, 100, 90, 85, 80, 75, 70, 65, 60];
  for (const v of velocidades) {
    const ang = 21600 / v;
    T.girado(g, ang, () => { g.fillStyle = blanco; g.fillRect(C - 0.9, C - 196, 1.8, 6); });
    T.textoArco(g, String(v), 207.5, ang, { fuente: "barlow600", tam: v >= 100 ? 11 : 11.5, color: blanco, espaciado: 0.4 });
  }
  // marcas finas entre números (cada 5 unidades por debajo de 100, como en el original)
  for (let v = 61; v < 100; v++) if (v % 5) T.girado(g, 21600 / v, () => { g.fillStyle = "rgba(241,241,236,.75)"; g.fillRect(C - 0.5, C - 194, 1, 4); });
  T.textoArco(g, "TAQUÍMETRO", 207.5, 21, { fuente: "barlow600", tam: 9.2, color: blanco, espaciado: 1.6 });
  T.chaflan(g, 185.5, 188.5);

  // ---------- esfera ----------
  // escalón exterior (minutería) y centro mate
  T.disco(g, C, C, 186); g.fillStyle = "#161617"; g.fill();
  T.disco(g, C, C, 168); g.fillStyle = T.radial(g, C, C, 180, [[0, "#1d1d1f"], [1, "#0c0c0d"]], C - 50, C - 60); g.fill();
  g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1; T.disco(g, C, C, 168.5); g.stroke();
  g.strokeStyle = "rgba(0,0,0,.8)"; g.lineWidth = 1.5; T.disco(g, C, C, 167); g.stroke();
  T.hundido(g, () => T.disco(g, C, C, 186), { prof: 3, cx: C, cy: C, r: 186 });
  // minutería con quintos de segundo
  for (let i = 0; i < 300; i++) T.girado(g, i * 1.2, () => {
    g.fillStyle = blanco;
    if (i % 5 === 0) g.fillRect(C - 0.8, C - 184, 1.6, 12); else g.fillRect(C - 0.45, C - 184, 0.9, 6);
  });
  // índices pintados, luminosos
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    g.fillStyle = T.lineal(g, 0, C - 168, 0, C - 140, [[0, "#f6f9ef"], [1, crema]]);
    if (h % 3 === 0 && h) g.fillRect(C - 2.4, C - 166, 4.8, 9); else g.fillRect(C - 2.4, C - 166, 4.8, 25);
  });
  for (const dx of [-9, 9]) { T.disco(g, C + dx, C - 163, 2.3); g.fillStyle = crema; g.fill(); }

  // ---------- subesferas ----------
  const sub = (cx, cy, numeros, etiqueta, marcas) => {
    T.hundido(g, () => T.disco(g, cx, cy, 45), { fondo: "#0a0a0b", prof: 2.5, cx, cy, r: 45 });
    for (let r = 4; r < 45; r += 2.2) { g.strokeStyle = "rgba(255,255,255,.035)"; g.lineWidth = 0.7; T.disco(g, cx, cy, r); g.stroke(); }
    g.strokeStyle = "rgba(255,255,255,.14)"; g.lineWidth = 0.8; T.disco(g, cx, cy, 45.5); g.stroke();
    for (let i = 0; i < marcas; i++) T.girado(g, (i * 360) / marcas, () => {
      g.fillStyle = blanco; const largo = i % (marcas / 4) === 0 ? 0 : i % 2 === 0 ? 6 : 3.5;
      if (largo) g.fillRect(cx - 0.6, cy - 42.5, 1.2, largo);
    }, cx, cy);
    numeros.forEach((n, i) => { const [x, y] = T.pol(33, i * 90, cx, cy); T.texto(g, n, x, y + 0.5, { fuente: "barlow600", tam: 10.5, color: blanco }); });
    T.texto(g, etiqueta, cx, cy + 16, { fuente: "barlow500", tam: 6, color: "#b9b9b4", espaciado: 0.8 });
  };
  sub(C - 86, C, ["100", "25", "50", "75"], "PASOS %", 20);
  sub(C + 86, C, ["100", "25", "50", "75"], "BATERÍA %", 20);
  sub(C, C + 86, ["24", "6", "12", "18"], "HORAS", 24);

  // textos
  T.texto(g, "LUNAR", C, 127, { fuente: "barlow600", tam: 16, color: blanco, espaciado: 3.6 });
  T.texto(g, "PROFESIONAL", C, 143, { fuente: "barlow500", tam: 8, color: blanco, espaciado: 2 });
  T.grano(c, 3.2, 21);
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => { ga.fillStyle = "#8f9a8c"; if (h % 3 === 0 && h) ga.fillRect(C - 2, C - 166, 4, 8); else ga.fillRect(C - 2, C - 166, 4, 23); });
  for (let i = 0; i < 60; i++) if (i % 5) T.girado(ga, i * 6, () => { ga.fillStyle = "#4a4d48"; ga.fillRect(C - 0.6, C - 184, 1.2, 7); });
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const pintada = (g2) => T.lineal(g2, C - 6, 0, C + 6, 0, [[0, "#ffffff"], [0.55, "#f1f1ec"], [1, "#b9b9b3"]]);
  const baston = (ancho, largo, cola) => T.aguja((g2) => {
    g2.fillStyle = pintada(g2);
    T.poligono(g2, [[C - ancho / 2, C + cola], [C - ancho / 2, C - largo + ancho], [C, C - largo], [C + ancho / 2, C - largo + ancho], [C + ancho / 2, C + cola]]); g2.fill();
    T.disco(g2, C, C, ancho * 0.95); g2.fill();
    g2.fillStyle = "rgba(0,0,0,.5)"; g2.fillRect(C - 0.5, C - largo * 0.42, 1, largo * 0.2); // la rayita negra de la aguja
  }, ancho * 2);
  const hora = baston(9.5, 100, 14), minuto = baston(7.5, 163, 16);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = pintada(g2);
    g2.fillRect(C - 0.9, C - 168, 1.8, 168);
    T.poligono(g2, [[C, C - 186], [C + 3.4, C - 170], [C, C - 162], [C - 3.4, C - 170]]); g2.fill(); // punta en rombo
    T.poligono(g2, [[C - 1, C], [C - 3.2, C + 34], [C, C + 44], [C + 3.2, C + 34], [C + 1, C]]); g2.fill(); // contrapeso
    T.disco(g2, C, C, 5.2); g2.fill();
    T.disco(g2, C, C, 1.8); g2.fillStyle = "#1a1a1a"; g2.fill();
  }, 12, { sombraAlfa: 0.5 });
  imagenes.hora = hora.img; imagenes.hora_s = hora.sombra; imagenes.minuto = minuto.img; imagenes.minuto_s = minuto.sombra;
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;

  // aguja chica de las subesferas (un lienzo de 76 × 76 que gira sobre su centro)
  const chica = T.lienzo(90, 90), gch = T.g(chica);
  gch.fillStyle = T.lineal(gch, 41, 0, 49, 0, [[0, "#ffffff"], [1, "#c4c4be"]]);
  T.poligono(gch, [[43.3, 53], [44.1, 10], [45, 5], [45.9, 10], [46.7, 53]]); gch.fill();
  T.disco(gch, 45, 45, 4.2); gch.fill(); T.disco(gch, 45, 45, 1.3); gch.fillStyle = "#222"; gch.fill();
  const chicaS = T.lienzo(90, 90), gcs = T.g(chicaS);
  gcs.filter = "blur(1.6px)"; gcs.drawImage(chica, 0, 0); gcs.filter = "none"; gcs.globalCompositeOperation = "source-in"; gcs.fillStyle = "rgba(0,0,0,.6)"; gcs.fillRect(0, 0, 90, 90);
  imagenes.chica = chica; imagenes.chica_s = chicaS;
  const subAguja = (nombre, cx, cy, expr) => [
    T.xml.imagen(nombre + "_s", "chica_s", { x: cx - 45 + 1, y: cy - 45 + 2, w: 90, h: 90, extra: T.xml.transform("angle", expr) }),
    T.xml.imagen(nombre, "chica", { x: cx - 45, y: cy - 45, w: 90, h: 90, extra: T.xml.transform("angle", expr) })];

  const apagar = T.xml.ambiente("alpha", 0);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"),
    ...subAguja("pasos", C - 86, C, "[STEP_PERCENT] * 3.6"), ...subAguja("bateria", C + 86, C, "[BATTERY_PERCENT] * 3.6"),
    ...subAguja("h24", C, C + 86, "[HOUR_0_23_MINUTE] * 15")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.xml.agujas([
      { tipo: "Hour", recurso: "hora_s", a: hora, dx: 2, dy: 3, extra: apagar }, { tipo: "Hour", recurso: "hora", a: hora },
      { tipo: "Minute", recurso: "minuto_s", a: minuto, dx: 3, dy: 5, extra: apagar }, { tipo: "Minute", recurso: "minuto", a: minuto },
      { tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  imagenes.cristal = T.cristal(225, 0.05);
  return {
    ficha: { nombre: "Lunar", descripcion: "El cronógrafo que fue a la Luna: bisel de taquímetro, esfera negra mate y tres subesferas hundidas con los pasos, la batería y las 24 horas.", estilo: "Analógica", acento: "#F1F1EC" },
    tipo: "ANALOG", comentario: "Cronógrafo con taquímetro; subesferas de pasos, batería y 24 horas.",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
  };
});
