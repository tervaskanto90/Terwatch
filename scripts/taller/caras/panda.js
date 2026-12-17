// Panda: cronógrafo de carreras. Esfera blanca crema con tres subesferas negras ("panda"), bisel de cerámica negra
// con taquímetro grabado y detalles rojos. Subesferas: pasos (a las 9), batería (a las 3) y 24 horas (a las 6).
T.cara("panda", () => {
  const C = T.C, imagenes = {}, R = 187, tinta = "#141416", rojo = "#c8201c", platino = "#e9eaec";
  const c = T.lienzo(), g = T.g(c);

  // ---------- bisel de cerámica con taquímetro ----------
  T.chaflan(g, 219, 225);
  g.save(); T.aro(g, C, C, R + 2, 220); g.fillStyle = "#0c0c0d"; g.fill("evenodd"); g.restore();
  g.save(); T.aro(g, C, C, R + 2, 220); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -50, [[0, "rgba(255,255,255,.22)"], [0.1, "rgba(255,255,255,.03)"], [0.25, "rgba(0,0,0,.2)"], [0.5, "rgba(255,255,255,.12)"], [0.75, "rgba(0,0,0,.25)"], [0.92, "rgba(255,255,255,.03)"], [1, "rgba(255,255,255,.22)"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  // Escala: a V unidades por hora le toca el segundo 3600 / V, o sea el ángulo 21600 / V.
  const grabado = (fn) => { g.save(); g.shadowColor = "rgba(0,0,0,.9)"; g.shadowBlur = 1; g.shadowOffsetX = 0.6; g.shadowOffsetY = 0.8; fn(); g.restore(); };
  const velocidades = [400, 300, 240, 200, 180, 160, 150, 140, 130, 120, 110, 100, 95, 90, 85, 80, 75, 70, 65, 60];
  grabado(() => {
    for (const v of velocidades) {
      const ang = 21600 / v;
      T.girado(g, ang, () => { g.fillStyle = platino; T.poligono(g, [[C - 2.6, C - 216], [C + 2.6, C - 216], [C, C - 211.5]]); g.fill(); });
      T.textoArco(g, String(v), 201.5, ang, { fuente: "barlow600", tam: 12.5, color: platino, espaciado: 0.3 });
    }
    for (let v = 61; v < 100; v++) if (v % 5) T.girado(g, 21600 / v, () => { g.fillStyle = "rgba(233,234,236,.8)"; g.fillRect(C - 0.5, C - 216, 1, 4); });
    for (let v = 100; v < 200; v += 5) if (!velocidades.includes(v)) T.girado(g, 21600 / v, () => { g.fillStyle = "rgba(233,234,236,.8)"; g.fillRect(C - 0.5, C - 216, 1, 4); });
    T.textoArco(g, "UNIDADES POR HORA", 201.5, 27, { fuente: "barlow600", tam: 8.6, color: platino, espaciado: 1.5 });
  });
  T.chaflan(g, R, R + 3);

  // ---------- esfera ----------
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.2, [[0, "#faf8f2"], [0.6, "#f0eee6"], [1, "#d9d6cc"]], C - 60, C - 70); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });
  // realce negro de la minutería
  g.strokeStyle = tinta; g.lineWidth = 0.9; T.disco(g, C, C, 172); g.stroke();
  for (let i = 0; i < 300; i++) T.girado(g, i * 1.2, () => {
    g.fillStyle = tinta;
    if (i % 25 === 0) return;
    if (i % 5 === 0) g.fillRect(C - 0.7, C - 183, 1.4, 11); else g.fillRect(C - 0.4, C - 183, 0.8, 6);
  });
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => { g.fillStyle = rojo; g.fillRect(C - 1.6, C - 184, 3.2, 6); });

  // ---------- subesferas negras ----------
  const D = 84, SR = 43;
  const sub = (cx, cy, numeros, etiqueta, marcas) => {
    T.conSombra(g, () => { T.disco(g, cx, cy, SR + 3); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 1.6, color: "rgba(0,0,0,.4)" });
    T.chaflan(g, SR - 0.5, SR + 3, { cx, cy, paradas: T.ORO_BLANCO });
    T.hundido(g, () => T.disco(g, cx, cy, SR), { fondo: "#0d0d0e", prof: 2.5, cx, cy, r: SR });
    for (let r = 3; r < SR; r += 2) { g.strokeStyle = r % 4 < 2 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.5)"; g.lineWidth = 0.8; T.disco(g, cx, cy, r); g.stroke(); }
    g.save(); T.disco(g, cx, cy, SR); g.clip();
    g.fillStyle = T.conico(g, cx, cy, -45, [[0, "rgba(255,255,255,.10)"], [0.25, "rgba(0,0,0,0)"], [0.5, "rgba(255,255,255,.07)"], [0.75, "rgba(0,0,0,0)"], [1, "rgba(255,255,255,.10)"]]); g.fillRect(cx - SR, cy - SR, 2 * SR, 2 * SR); g.restore();
    for (let i = 0; i < marcas; i++) T.girado(g, (i * 360) / marcas, () => {
      g.fillStyle = "#f4f4f0"; const largo = i % (marcas / 4) === 0 ? 0 : i % 2 === 0 ? 6 : 3.5;
      if (largo) g.fillRect(cx - 0.6, cy - SR + 2.5, 1.2, largo);
    }, cx, cy);
    numeros.forEach((n, i) => { const [x, y] = T.pol(SR - 11.5, i * 90, cx, cy); T.texto(g, n, x, y + 0.5, { fuente: "barlow600", tam: 10.5, color: "#f4f4f0" }); });
    T.texto(g, etiqueta, cx, cy + 15, { fuente: "barlow500", tam: 5.8, color: "#c9c9c4", espaciado: 0.8 });
  };
  sub(C - D, C, ["100", "25", "50", "75"], "PASOS %", 20);
  sub(C + D, C, ["100", "25", "50", "75"], "BATERÍA %", 20);
  sub(C, C + D, ["24", "6", "12", "18"], "HORAS", 24);

  // ---------- textos ----------
  T.texto(g, "PANDA", C, 119, { fuente: "barlow600", tam: 16, color: tinta, espaciado: 4 });
  T.texto(g, "CRONÓGRAFO", C, 135, { fuente: "barlow500", tam: 7.4, color: tinta, espaciado: 2.2 });
  T.textoArco(g, "CARRERAS", SR + 10.5, 0, { fuente: "barlow600", tam: 9.4, color: rojo, espaciado: 2, cx: C, cy: C + D });

  // ---------- índices aplicados ----------
  for (let h = 0; h < 12; h++) {
    if (h % 3 === 0 && h) continue; // a las 3, 6 y 9 van las subesferas
    T.girado(g, h * 30, () => {
      if (h === 0) { T.apliqueBarra(g, C - 8.5, C - 170, 7.5, 24, { marco: 1.7, metal: T.ACERO }, 1); T.apliqueBarra(g, C + 1, C - 170, 7.5, 24, { marco: 1.7, metal: T.ACERO }, 1); }
      else T.apliqueBarra(g, C - 4, C - 170, 8, 24, { marco: 1.8, metal: T.ACERO }, 1);
    });
  }
  T.grano(c, 2, 17);
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => {
    ga.strokeStyle = "#8d9096"; ga.lineWidth = 1.3;
    if (h === 0) { ga.strokeRect(C - 8, C - 169, 6.5, 22); ga.strokeRect(C + 1.5, C - 169, 6.5, 22); }
    else if (h % 3 === 0) { ga.fillStyle = "#6c6f74"; ga.fillRect(C - 1, C - 169, 2, 10); }
    else ga.strokeRect(C - 3.5, C - 169, 7, 22);
  });
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const baston = (ancho, largo, cola) => T.aguja((g2) => {
    const x = C - ancho / 2;
    T.poligono(g2, [[x, C + cola], [x, C - largo + ancho * 0.8], [C, C - largo], [x + ancho, C - largo + ancho * 0.8], [x + ancho, C + cola]]);
    g2.fillStyle = T.lineal(g2, x, 0, x + ancho, 0, [[0, "#eef0f2"], [0.45, "#b9bfc5"], [0.55, "#6f767d"], [1, "#3f454b"]]); g2.fill();
    g2.strokeStyle = "rgba(0,0,0,.6)"; g2.lineWidth = 0.9; g2.stroke();
    T.caja(g2, x + 2.2, C - largo + ancho + 3, ancho - 4.4, largo * 0.56, 1); g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C, [[0, "#fbfcf7"], [1, "#dfe5d8"]]); g2.fill();
    g2.strokeStyle = "rgba(0,0,0,.35)"; g2.lineWidth = 0.7; g2.stroke();
    T.disco(g2, C, C, ancho * 0.95); g2.fillStyle = T.metal(g2, C - ancho, C - ancho, 2 * ancho, 2 * ancho); g2.fill();
  }, ancho * 2, { sombraAlfa: 0.55 });
  const hora = baston(10, 104, 14), minuto = baston(8, 164, 16);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.lineal(g2, C - 3, 0, C + 3, 0, [[0, "#ffffff"], [0.5, "#c5cacf"], [1, "#6e757c"]]);
    g2.fillRect(C - 0.9, C - 150, 1.8, 190);
    T.poligono(g2, [[C - 1, C], [C - 3, C + 32], [C, C + 42], [C + 3, C + 32], [C + 1, C]]); g2.fill();
    T.disco(g2, C, C, 5.4); g2.fill();
    g2.fillStyle = T.lineal(g2, C - 4, 0, C + 4, 0, [[0, "#f0463f"], [1, "#9c1512"]]);
    T.poligono(g2, [[C, C - 184], [C + 3.6, C - 164], [C + 0.9, C - 148], [C - 0.9, C - 148], [C - 3.6, C - 164]]); g2.fill(); // punta de flecha roja
    T.disco(g2, C, C, 1.8); g2.fillStyle = "#1a1a1a"; g2.fill();
  }, 12, { sombraAlfa: 0.4 });
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;
  const ch = T.chica(88, (g2, c0) => {
    g2.fillStyle = T.lineal(g2, c0 - 4, 0, c0 + 4, 0, [[0, "#ffffff"], [1, "#c4c4be"]]);
    T.poligono(g2, [[c0 - 1.7, c0 + 8], [c0 - 0.9, c0 - 34], [c0, c0 - 38], [c0 + 0.9, c0 - 34], [c0 + 1.7, c0 + 8]]); g2.fill();
    T.disco(g2, c0, c0, 4.2); g2.fill(); T.disco(g2, c0, c0, 1.3); g2.fillStyle = "#222"; g2.fill();
  }, { sombraAlfa: 0.6 });
  imagenes.chica = ch.img; imagenes.chica_s = ch.sombra;

  const apagar = T.xml.ambiente("alpha", 0);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"),
    ...T.xml.giro("pasos", "chica", C - D, C, 88, "[STEP_PERCENT] * 3.6", { sombra: "chica_s" }),
    ...T.xml.giro("bateria", "chica", C + D, C, 88, "[BATTERY_PERCENT] * 3.6", { sombra: "chica_s" }),
    ...T.xml.giro("h24", "chica", C, C + D, 88, "[HOUR_0_23_MINUTE] * 15", { sombra: "chica_s" })])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.juegoDeAgujas(imagenes, { hora, minuto })
    + T.xml.agujas([{ tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  imagenes.cristal = T.cristal(R, 0.05);
  return {
    ficha: { nombre: "Panda", descripcion: "Cronógrafo de carreras: esfera crema con tres subesferas negras, bisel de cerámica con taquímetro y detalles rojos. Marca pasos, batería y 24 horas.", estilo: "Analógica", acento: "#C8201C" },
    tipo: "ANALOG", comentario: "Cronógrafo panda con taquímetro; subesferas de pasos, batería y 24 horas.",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
  };
});
