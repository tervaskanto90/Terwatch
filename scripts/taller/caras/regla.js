// Regla: cronógrafo de aviador con regla de cálculo circular. Dos escalas logarítmicas enfrentadas (la del bisel y la
// de la esfera): cada número está en el ángulo 360 · log10(x / 10). Sirve de verdad para multiplicar y dividir.
// Subesferas blancas: pasos (a las 9), batería (a las 3) y 24 horas (a las 6).
T.cara("regla", () => {
  const C = T.C, imagenes = {}, blanco = "#f3f2ec", tinta = "#131315", rojo = "#d2261f";
  const c = T.lienzo(), g = T.g(c);
  const ang = (x) => 360 * Math.log10(x / 10);

  // ---------- canto del bisel con perlitas ----------
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#c9ced3"], [0.5, "#737a81"], [1, "#3c4147"]]); g.fill();
  const PERLAS = 96;
  for (let i = 0; i < PERLAS; i++) {
    const [x, y] = T.pol(220, (i * 360) / PERLAS);
    T.disco(g, x + 0.7, y + 1, 4.1); g.fillStyle = "rgba(0,0,0,.55)"; g.fill();
    T.disco(g, x, y, 3.9); g.fillStyle = T.radial(g, x, y, 4.4, [[0, "#ffffff"], [0.35, "#cfd4d8"], [0.8, "#6c737a"], [1, "#30353a"]], x - 1.4, y - 1.6); g.fill();
  }

  // ---------- las dos escalas ----------
  const RJ = 189; // la junta entre el bisel (afuera) y la esfera (adentro)
  g.save(); T.aro(g, C, C, RJ, 215.5); g.fillStyle = "#0e0e10"; g.fill("evenodd"); g.restore();
  g.save(); T.aro(g, C, C, RJ, 215.5); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -50, [[0, "rgba(255,255,255,.14)"], [0.25, "rgba(0,0,0,.15)"], [0.5, "rgba(255,255,255,.08)"], [0.75, "rgba(0,0,0,.2)"], [1, "rgba(255,255,255,.14)"]]); g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(0,0,0,.8)"; g.lineWidth = 1.2; T.disco(g, C, C, 215.5); g.stroke();
  g.save(); T.aro(g, C, C, 163, RJ); g.fillStyle = T.lineal(g, 40, 40, 410, 410, [[0, "#fbfaf5"], [0.5, "#ecebe4"], [1, "#d3d2ca"]]); g.fill("evenodd"); g.restore();
  // Marcas: de 10 a 25 cada 0,2; de 25 a 60 cada 0,5; de 60 a 100 cada 1.
  const marcas = [];
  for (let i = 100; i < 250; i += 2) marcas.push([i / 10, i % 10 === 0 ? 2 : i % 5 === 0 ? 1 : 0]);
  for (let i = 250; i < 600; i += 5) marcas.push([i / 10, i % 50 === 0 ? 2 : i % 10 === 0 ? 1 : 0]);
  for (let i = 60; i < 100; i++) marcas.push([i, i % 10 === 0 ? 2 : i % 5 === 0 ? 1 : 0]);
  const numeros = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90];
  const largos = [3.6, 5.6, 7.6];
  for (const [x, nivel] of marcas) T.girado(g, ang(x), () => {
    const w = nivel === 2 ? 1.2 : 0.8;
    g.fillStyle = blanco; g.fillRect(C - w / 2, C - RJ - 1 - largos[nivel], w, largos[nivel]);   // bisel: hacia afuera
    g.fillStyle = tinta; g.fillRect(C - w / 2, C - RJ + 1.5, w, largos[nivel]);                    // esfera: hacia adentro
  });
  for (const n of numeros) {
    T.textoArco(g, String(n), 205.5, ang(n), { fuente: "barlowcond600", tam: 11, color: n === 10 ? rojo : blanco, espaciado: 0.2 });
    T.textoArco(g, String(n), 172, ang(n), { fuente: "barlowcond600", tam: 10, color: n === 10 ? rojo : tinta, espaciado: 0.2 });
  }
  // Marcas de conversión, como en las reglas de vuelo: millas náuticas (66), millas (76) y kilómetros (122).
  for (const [x, t] of [[66, "MN"], [76, "MI"], [12.2, "KM"]]) {
    T.girado(g, ang(x), () => { g.fillStyle = rojo; T.poligono(g, [[C, C - RJ + 1.5], [C - 2.8, C - RJ + 9], [C + 2.8, C - RJ + 9]]); g.fill(); });
    T.textoArco(g, t, 174.5, ang(x) + (x === 12.2 ? 3.6 : 0), { fuente: "barlowcond600", tam: 6.6, color: rojo, espaciado: 0.3 });
  }
  T.girado(g, ang(60), () => { g.fillStyle = rojo; T.poligono(g, [[C, C - RJ - 1.5], [C - 3, C - RJ - 9.5], [C + 3, C - RJ - 9.5]]); g.fill(); }); // índice de la hora (60) en el bisel
  T.chaflan(g, RJ - 0.6, RJ + 0.8);

  // ---------- esfera negra ----------
  const R = 163;
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.2, [[0, "#1c1c1e"], [0.7, "#111112"], [1, "#09090a"]], C - 50, C - 60); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 3, cx: C, cy: C, r: R });
  for (let i = 0; i < 240; i++) T.girado(g, i * 1.5, () => { // cuartos de segundo
    g.fillStyle = blanco;
    if (i % 20 === 0) return;
    if (i % 4 === 0) g.fillRect(C - 0.6, C - 160, 1.2, 8); else g.fillRect(C - 0.35, C - 160, 0.7, 4.5);
  });

  // ---------- subesferas blancas ----------
  const D = 76, SR = 37;
  const sub = (cx, cy, nums, etiqueta, n) => {
    T.hundido(g, () => T.disco(g, cx, cy, SR), { fondo: "#e9e8e1", prof: 2.2, cx, cy, r: SR });
    for (let r = 2.5; r < SR; r += 1.8) { g.strokeStyle = r % 3.6 < 1.8 ? "rgba(255,255,255,.6)" : "rgba(0,0,0,.07)"; g.lineWidth = 0.8; T.disco(g, cx, cy, r); g.stroke(); }
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 0.8; g.beginPath(); g.arc(cx, cy, SR + 0.6, T.rad(-20), T.rad(110)); g.stroke();
    for (let i = 0; i < n; i++) T.girado(g, (i * 360) / n, () => {
      g.fillStyle = tinta; const largo = i % (n / 4) === 0 ? 0 : i % 2 === 0 ? 5.5 : 3.2;
      if (largo) g.fillRect(cx - 0.55, cy - SR + 2, 1.1, largo);
    }, cx, cy);
    nums.forEach((t, i) => { const [x, y] = T.pol(SR - 10, i * 90, cx, cy); T.texto(g, t, x, y + 0.5, { fuente: "barlow600", tam: 9.4, color: tinta }); });
    T.texto(g, etiqueta, cx, cy + 13, { fuente: "barlow500", tam: 5.2, color: "#4a4a4c", espaciado: 0.6 });
  };
  sub(C - D, C, ["100", "25", "50", "75"], "PASOS %", 20);
  sub(C + D, C, ["100", "25", "50", "75"], "BATERÍA %", 20);
  sub(C, C + D, ["24", "6", "12", "18"], "HORAS", 24);

  // ---------- textos ----------
  // alas: el emblema de los relojes de aviador (genérico, sin marca)
  g.save(); g.strokeStyle = blanco; g.lineWidth = 1.1; g.lineCap = "round";
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(C + k * 5, 108 + i * 2.6); g.quadraticCurveTo(C + k * (16 - i * 2), 104 + i * 2.6, C + k * (27 - i * 5), 107 + i * 2.4); g.stroke(); }
  T.disco(g, C, 110, 2.6); g.fillStyle = blanco; g.fill(); g.restore();
  T.texto(g, "REGLA", C, 126, { fuente: "barlow600", tam: 14.5, color: blanco, espaciado: 3.8 });
  T.texto(g, "NAVEGACIÓN", C, 140, { fuente: "barlow500", tam: 6.6, color: blanco, espaciado: 2 });

  // ---------- índices ----------
  for (let h = 0; h < 12; h++) {
    if (h % 3 === 0 && h) continue;
    T.girado(g, h * 30, () => {
      if (h === 0) { T.apliqueBarra(g, C - 8, C - 149, 7, 20, { marco: 1.6 }, 1); T.apliqueBarra(g, C + 1, C - 149, 7, 20, { marco: 1.6 }, 1); }
      else T.apliqueBarra(g, C - 3.6, C - 149, 7.2, 20, { marco: 1.6 }, 1);
    });
  }
  T.grano(c, 2.4, 29);
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => {
    ga.strokeStyle = "#8f9196"; ga.lineWidth = 1.3;
    if (h === 0) { ga.strokeRect(C - 7.5, C - 148, 6, 18); ga.strokeRect(C + 1.5, C - 148, 6, 18); }
    else if (h % 3 === 0) { ga.fillStyle = "#6c6f74"; ga.fillRect(C - 1, C - 148, 2, 9); }
    else ga.strokeRect(C - 3.2, C - 148, 6.4, 18);
  });
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const espada = (ancho, largo, cola) => T.aguja((g2) => {
    const pts = [[C - ancho * 0.28, C + cola], [C - ancho / 2, C - largo * 0.72], [C, C - largo], [C + ancho / 2, C - largo * 0.72], [C + ancho * 0.28, C + cola]];
    T.poligono(g2, pts); g2.fillStyle = T.lineal(g2, C - ancho / 2, 0, C + ancho / 2, 0, [[0, "#ffffff"], [0.45, "#cfd4d8"], [0.55, "#8b9299"], [1, "#5d646b"]]); g2.fill();
    const m = 2.2, pl = [[C - ancho * 0.28 + m, C - largo * 0.18], [C - ancho / 2 + m, C - largo * 0.7], [C, C - largo + m * 2.6], [C + ancho / 2 - m, C - largo * 0.7], [C + ancho * 0.28 - m, C - largo * 0.18]];
    T.poligono(g2, pl); g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C, [[0, "#fbfcf7"], [1, "#dfe5d8"]]); g2.fill();
    g2.strokeStyle = "rgba(0,0,0,.3)"; g2.lineWidth = 0.7; g2.stroke();
    T.disco(g2, C, C, ancho * 0.8); g2.fillStyle = T.metal(g2, C - ancho, C - ancho, 2 * ancho, 2 * ancho); g2.fill();
  }, ancho * 1.6);
  const hora = espada(12, 92, 14), minuto = espada(10, 146, 16);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.lineal(g2, C - 3, 0, C + 3, 0, [[0, "#ff5a50"], [0.5, rojo], [1, "#8e1410"]]);
    T.poligono(g2, [[C - 0.5, C - 160], [C + 0.5, C - 160], [C + 1.1, C + 34], [C - 1.1, C + 34]]); g2.fill();
    T.poligono(g2, [[C - 1, C + 14], [C - 3, C + 30], [C, C + 40], [C + 3, C + 30], [C + 1, C + 14]]); g2.fill();
    T.disco(g2, C, C, 4.8); g2.fill();
    T.eje(g2, 2.6, { punto: false });
  }, 12, { sombraAlfa: 0.5 });
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;
  const ch = T.chica(76, (g2, c0) => {
    g2.fillStyle = "#17171a";
    T.poligono(g2, [[c0 - 1.6, c0 + 7], [c0 - 0.8, c0 - 29], [c0, c0 - 33], [c0 + 0.8, c0 - 29], [c0 + 1.6, c0 + 7]]); g2.fill();
    T.disco(g2, c0, c0, 3.8); g2.fill(); T.disco(g2, c0, c0, 1.2); g2.fillStyle = "#9a9da2"; g2.fill();
  }, { sombraAlfa: 0.35 });
  imagenes.chica = ch.img; imagenes.chica_s = ch.sombra;

  const apagar = T.xml.ambiente("alpha", 0);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"),
    ...T.xml.giro("pasos", "chica", C - D, C, 76, "[STEP_PERCENT] * 3.6", { sombra: "chica_s" }),
    ...T.xml.giro("bateria", "chica", C + D, C, 76, "[BATTERY_PERCENT] * 3.6", { sombra: "chica_s" }),
    ...T.xml.giro("h24", "chica", C, C + D, 76, "[HOUR_0_23_MINUTE] * 15", { sombra: "chica_s" })])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.juegoDeAgujas(imagenes, { hora, minuto })
    + T.xml.agujas([{ tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  imagenes.cristal = T.cristal(RJ, 0.05);
  return {
    ficha: { nombre: "Regla", descripcion: "Cronógrafo de aviador con regla de cálculo: dos escalas logarítmicas exactas, bisel de perlitas y subesferas blancas con pasos, batería y 24 horas.", estilo: "Analógica", acento: "#D2261F" },
    tipo: "ANALOG", comentario: "Cronógrafo de aviador con regla de cálculo logarítmica (ángulo = 360 · log10(x / 10)).",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
  };
});
