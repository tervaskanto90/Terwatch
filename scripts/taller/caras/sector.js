// Sector: los relojes científicos de los años 30. Esfera en dos tonos partida en sectores por círculos y rayos
// finos, minutería de ferrocarril, agujas hoja de acero azulado y cristal abombado (el reflejo sigue a la muñeca).
T.cara("sector", () => {
  const C = T.C, imagenes = {}, R = 207;

  const impresion = (g, color, ambiente) => {
    g.strokeStyle = color; g.fillStyle = color;
    if (!ambiente) {
      // ferrocarril
      g.lineWidth = 0.9; T.disco(g, C, C, 197); g.stroke(); T.disco(g, C, C, 204.5); g.stroke();
      for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => g.fillRect(C - (i % 5 ? 0.45 : 1.2), C - 204.5, i % 5 ? 0.9 : 2.4, 7.5));
      // círculos, rayos y cruz
      g.lineWidth = 1.9; T.disco(g, C, C, 148); g.stroke();
      g.lineWidth = 1.2; T.disco(g, C, C, 64); g.stroke();
      for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => g.fillRect(C - 0.5, C - 148, 1, 84));
      g.fillRect(C - 64, C - 0.4, 128, 0.8); g.fillRect(C - 0.4, C - 64, 0.8, 128);
    }
    // horas: números a las 12, 3, 6 y 9, bastones en el resto
    for (let h = 0; h < 12; h++) {
      if (h % 3 === 0) { const [x, y] = T.pol(172, h * 30); T.texto(g, String(h || 12), x, y + 1.5, { fuente: "bebas", tam: 39, color, espaciado: 0.5 }); }
      else T.girado(g, h * 30, () => g.fillRect(C - 1.9, C - 190, 3.8, 36));
    }
  };

  const c = T.lienzo(), g = T.g(c);
  T.A.biselPulido(g, 211, 225);
  g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();
  T.chaflan(g, R, 211.5, { invertido: true, paradas: [[0, "#f4f5f6"], [0.5, "#8d949a"], [1, "#dfe2e4"]] });
  // aro de horas y ferrocarril: plateado satinado circular
  T.cepilladoCircular(g, 0, R, { base: "#dad9d2", contraste: 0.32, lineas: 420, semilla: 21 });
  // centro crema mate, un escalón más abajo
  T.hundido(g, () => T.disco(g, C, C, 148), { fondo: "#ece4cf", prof: 1.4, cx: C, cy: C, r: 148 });
  g.save(); T.disco(g, C, C, 148); g.clip();
  g.fillStyle = T.radial(g, C, C, 160, [[0, "rgba(255,255,250,.5)"], [0.7, "rgba(255,255,250,0)"], [1, "rgba(110,90,50,.16)"]], C - 40, C - 50); g.fillRect(0, 0, 450, 450);
  g.restore();
  impresion(g, "#17181b", false);
  // los textos interrumpen el rayo de las 12 y el de las 6
  for (const [s, y, tam, esp, fuente, w] of [["SECTOR", C - 106, 13, 4.6, "jost400", 86], ["ANTIMAGNÉTICO", C + 107, 6.6, 2.2, "inter500", 92]]) {
    g.fillStyle = "#ece4cf"; g.fillRect(C - w / 2, y - tam * 0.75, w, tam * 1.5);
    T.texto(g, s, C, y, { fuente, tam, color: "#17181b", espaciado: esp });
  }
  // borde abombado: la esfera se oscurece contra el bisel
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = T.radial(g, C, C, R, [[0, "rgba(0,0,0,0)"], [0.86, "rgba(0,0,0,0)"], [1, "rgba(20,20,30,.3)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 3, cx: C, cy: C, r: R });
  T.grano(c, 2.4, 33);
  imagenes.esfera = c;

  const a = T.lienzo(); impresion(T.g(a), "#85878c", true);
  imagenes.esfera_amb = a;

  // ---------- agujas hoja ----------
  const hoja = (ancho, largo, pintar) => T.aguja((g2) => {
    const w = ancho / 2, y0 = C - largo, ym = C - largo * 0.42;
    g2.beginPath(); g2.moveTo(C, y0);
    g2.bezierCurveTo(C + w * 0.5, y0 + largo * 0.2, C + w, ym - largo * 0.1, C + w, ym);
    g2.bezierCurveTo(C + w, ym + largo * 0.16, C + 1.4, C - 16, C + 1.4, C - 6);
    g2.lineTo(C + 1.4, C + 10); g2.lineTo(C - 1.4, C + 10); g2.lineTo(C - 1.4, C - 6);
    g2.bezierCurveTo(C - 1.4, C - 16, C - w, ym + largo * 0.16, C - w, ym);
    g2.bezierCurveTo(C - w, ym - largo * 0.1, C - w * 0.5, y0 + largo * 0.2, C, y0);
    g2.closePath(); g2.fillStyle = pintar(g2); g2.fill();
    T.disco(g2, C, C, 5.2); g2.fill();
    T.disco(g2, C, C, 1.5); g2.fillStyle = "rgba(255,255,255,.55)"; g2.fill();
  }, ancho + 2, { sombraAlfa: 0.4, sombraBlur: 2.5 });
  const azul = (g2) => T.lineal(g2, C - 8, 0, C + 8, 0, [[0, "#8aa2ff"], [0.5, "#3653cf"], [0.5, "#1c2b90"], [1, "#0c1352"]]);
  const def = { hora: hoja(17, 108, azul), minuto: hoja(13, 160, azul), horaAmb: hoja(17, 108, T.A.claro), minutoAmb: hoja(13, 160, T.A.claro) };
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.A.azul(g2, 5);
    T.poligono(g2, [[C - 0.45, C - 196], [C + 0.45, C - 196], [C + 1.1, C + 30], [C - 1.1, C + 30]]); g2.fill();
    T.poligono(g2, [[C, C + 22], [C + 3.4, C + 38], [C, C + 50], [C - 3.4, C + 38]]); g2.fill();
    T.disco(g2, C, C, 3.4); g2.fill(); T.disco(g2, C, C, 1.1); g2.fillStyle = "rgba(255,255,255,.55)"; g2.fill();
  }, 14, { sombraAlfa: 0.34 });

  // cristal abombado: banda de reflejo y una medialuna de brillo arriba a la izquierda; se corre con la muñeca
  const cr = T.cristal(R - 12, 0.08), gc = T.g(cr);
  gc.save(); gc.filter = "blur(3px)"; gc.strokeStyle = "rgba(255,255,255,.3)"; gc.lineWidth = 5; gc.lineCap = "round";
  gc.beginPath(); gc.arc(C, C, R - 24, T.rad(285 - 90), T.rad(345 - 90)); gc.stroke(); gc.restore();
  imagenes.cristal = cr;

  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.A.agujas(imagenes, def) + T.A.segundero(imagenes, segundo)
    + T.xml.reflejoVivo("cristal", 0.25);
  return {
    ficha: { nombre: "Sector", descripcion: "Años 30: esfera en dos tonos partida en sectores, minutería de ferrocarril, agujas hoja azuladas y un cristal abombado cuyo reflejo sigue a la muñeca.", estilo: "Analógica", acento: "#3653CF" },
    tipo: "ANALOG", comentario: "Esfera de sectores en dos tonos, agujas hoja azuladas y reflejo del cristal con el giroscopio.",
    imagenes, xml,
  };
});
