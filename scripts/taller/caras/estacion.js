// Estación: el reloj de andén de los trenes suizos. Esfera blanca, bloques negros, agujas negras rectas y el
// segundero rojo con disco (la paleta del guarda). Como el original, el segundero da la vuelta en 58,5 segundos y
// espera arriba hasta que empieza el minuto siguiente.
T.cara("estacion", () => {
  const C = T.C, imagenes = {}, R = 197, negro = "#111113", rojo = "#e2001a";
  // Proporciones del original, sobre el radio de la esfera.
  const RM = R * 0.935, HL = R * 0.235, HW = R * 0.07, ML = R * 0.07, MW = R * 0.028;
  const marcas = (g, color, ambiente) => {
    for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => {
      if (i % 5 === 0) { if (ambiente) { g.strokeStyle = color; g.lineWidth = 1.4; g.strokeRect(C - HW / 2 + 0.7, C - RM + 0.7, HW - 1.4, HL - 1.4); } else { g.fillStyle = color; g.fillRect(C - HW / 2, C - RM, HW, HL); } }
      else if (!ambiente) { g.fillStyle = color; g.fillRect(C - MW / 2, C - RM, MW, ML); }
    });
  };

  const c = T.lienzo(), g = T.g(c);
  // ---------- caja de aluminio cepillado ----------
  T.cepilladoCircular(g, R + 3, 225, { base: "#aeb3b8", semilla: 9, lineas: 90, contraste: 1.1 });
  g.save(); T.aro(g, C, C, R + 3, 225); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -45, [[0, "rgba(255,255,255,.5)"], [0.12, "rgba(255,255,255,.05)"], [0.25, "rgba(0,0,0,.25)"], [0.4, "rgba(255,255,255,.08)"], [0.5, "rgba(255,255,255,.35)"], [0.62, "rgba(255,255,255,.03)"], [0.75, "rgba(0,0,0,.3)"], [0.9, "rgba(255,255,255,.08)"], [1, "rgba(255,255,255,.5)"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();
  T.chaflan(g, 219, 222.5);
  // pared interior (el reloj es hondo)
  T.chaflan(g, R, R + 4, { invertido: true, paradas: [[0, "#f2f3f4"], [0.5, "#8a9096"], [1, "#d9dcde"]] });

  // ---------- esfera ----------
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.15, [[0, "#fdfdfb"], [0.65, "#f5f5f1"], [1, "#dcdcd6"]], C - 50, C - 60); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 6, cx: C, cy: C, r: R });
  marcas(g, negro, false);
  T.texto(g, "ESTACIÓN", C, C + 74, { fuente: "inter600", tam: 9, color: "#3a3a3d", espaciado: 3.4 });
  T.grano(c, 1.8, 4);
  imagenes.esfera = c;

  const a = T.lienzo(); marcas(T.g(a), "#808186", true);
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  // Rectas, apenas más angostas en la punta, con la cola corta: como las del andén.
  const mano = (punta, cola, w0, w1, pintar, borde) => T.aguja((g2) => {
    const pts = [[C - w0 / 2, C + cola], [C - w1 / 2, C - punta], [C + w1 / 2, C - punta], [C + w0 / 2, C + cola]];
    T.poligono(g2, pts); g2.fillStyle = pintar(g2, w0); g2.fill();
    if (borde) { g2.strokeStyle = borde; g2.lineWidth = 0.8; g2.beginPath(); g2.moveTo(C - w0 / 2 + 0.6, C + cola); g2.lineTo(C - w1 / 2 + 0.6, C - punta); g2.stroke(); }
  }, w0, { sombraAlfa: 0.38, sombraBlur: 3.5 });
  const satinado = (g2, w) => T.lineal(g2, C - w / 2, 0, C + w / 2, 0, [[0, "#3a3a3d"], [0.5, "#151517"], [1, "#050506"]]);
  const claro = () => "#d4d5d8";
  const hw0 = R * 0.105, hw1 = R * 0.082, mw0 = R * 0.08, mw1 = R * 0.058;
  const hora = mano(R * 0.61, R * 0.23, hw0, hw1, satinado, "rgba(255,255,255,.28)"), minuto = mano(R * 0.92, R * 0.23, mw0, mw1, satinado, "rgba(255,255,255,.28)");
  const horaA = mano(R * 0.61, R * 0.23, hw0, hw1, claro), minutoA = mano(R * 0.92, R * 0.23, mw0, mw1, claro);
  Object.assign(imagenes, { hora: hora.img, hora_s: hora.sombra, minuto: minuto.img, minuto_s: minuto.sombra, hora_amb: horaA.img, minuto_amb: minutoA.img });
  // segundero: varilla roja con el disco cerca de la punta
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.lineal(g2, C - 21, 0, C + 21, 0, [[0, "#ff4a55"], [0.45, rojo], [1, "#9c0012"]]);
    g2.fillRect(C - R * 0.013, C - R * 0.62, R * 0.026, R * 0.62 + R * 0.31);
    T.disco(g2, C, C - R * 0.62, R * 0.105); g2.fill();
    T.disco(g2, C, C, R * 0.034); g2.fill();
    T.disco(g2, C, C, 1.8); g2.fillStyle = "rgba(0,0,0,.4)"; g2.fill();
  }, R * 0.21, { sombraAlfa: 0.34, sombraBlur: 4 });
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;
  // Vuelta en 58,5 s y pausa arriba: 360 / 58,5 = 6,1538 grados por segundo, con tope en 360.
  const andar = T.xml.transform("angle", "clamp([SECOND_MILLISECOND] * 6.1538, 0, 360)");
  const seg = (nombre, recurso, dx, dy) => T.xml.imagen(nombre, recurso, { x: segundo.x + dx, y: dy, w: segundo.w, h: 450, extra: andar });

  const apagar = T.xml.ambiente("alpha", 0), prender = T.xml.ambiente("alpha", 255);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.xml.agujas([
      { tipo: "Hour", recurso: "hora_s", a: hora, dx: 3, dy: 5, extra: apagar }, { tipo: "Hour", recurso: "hora", a: hora, extra: apagar },
      { tipo: "Hour", recurso: "hora_amb", a: hora, alpha: 0, extra: prender },
      { tipo: "Minute", recurso: "minuto_s", a: minuto, dx: 4, dy: 7, extra: apagar }, { tipo: "Minute", recurso: "minuto", a: minuto, extra: apagar },
      { tipo: "Minute", recurso: "minuto_amb", a: minuto, alpha: 0, extra: prender }])
    + T.xml.soloActiva([seg("segundo_s", "segundo_s", 5, 9), seg("segundo", "segundo", 0, 0)], "segundero");
  imagenes.cristal = T.cristal(R, 0.06);
  return {
    ficha: { nombre: "Estación", descripcion: "El reloj de andén suizo: esfera blanca, bloques negros y el segundero rojo con disco, que da la vuelta en 58 segundos y medio y espera arriba al minuto siguiente.", estilo: "Analógica", acento: "#E2001A" },
    tipo: "ANALOG", comentario: "Reloj de estación suizo; el segundero es una imagen que gira con una cuenta (vuelta en 58,5 s y pausa).",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
  };
});
