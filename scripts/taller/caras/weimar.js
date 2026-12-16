// Weimar: Bauhaus alemán. Esfera plateada, números finos alternados con bastones, agujas de acero azulado
// y segundero chico a las 6.
T.cara("weimar", () => {
  const C = T.C, imagenes = {}, R = 207, tinta = "#16171a";
  const sx = C, sy = C + 94, sr = 41; // subesfera del segundero

  // Lo impreso se dibuja dos veces: en negro sobre la esfera y en gris para el modo ambiente.
  const impresion = (g, color, ambiente) => {
    for (let i = 0; i < 60; i++) {
      if (ambiente && i % 5) continue;
      T.girado(g, i * 6, () => { g.fillStyle = color; g.fillRect(C - (i % 5 ? 0.45 : 0.75), C - 196, i % 5 ? 0.9 : 1.5, i % 5 ? 7 : 10); });
    }
    for (let h = 1; h <= 12; h++) {
      if (h === 6) continue;
      if (h % 2 === 0) { const [x, y] = T.pol(152, h * 30); T.texto(g, String(h), x, y + 1, { fuente: "jost300", tam: 37, color }); }
      else T.girado(g, h * 30, () => { g.fillStyle = color; g.fillRect(C - 0.8, C - 170, 1.6, 34); });
    }
    if (ambiente) return;
    T.texto(g, "WEIMAR", C, 150, { fuente: "jost400", tam: 12.5, color, espaciado: 4.2 });
    T.texto(g, "1919", C, 166, { fuente: "jost300", tam: 9, color, espaciado: 2.4 });
  };

  const c = T.lienzo(), g = T.g(c);
  // bisel fino pulido
  g.save(); T.aro(g, C, C, R, 225); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -45, [[0, "#ffffff"], [0.1, "#cfd4d8"], [0.22, "#6f767d"], [0.34, "#d4d8dc"], [0.5, "#f1f2f3"], [0.62, "#666d74"], [0.78, "#b7bcc1"], [0.9, "#e9ebed"], [1, "#ffffff"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();
  // esfera galvanizada plateada
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.15, [[0, "#f4f3ee"], [0.6, "#e7e6e0"], [1, "#cfcec7"]], C - 60, C - 70); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });
  // subesfera hundida con azurado (círculos concéntricos)
  T.hundido(g, () => T.disco(g, sx, sy, sr), { fondo: "#dedcd5", prof: 1.6, cx: sx, cy: sy, r: sr });
  for (let r = 2; r < sr; r += 1.7) { g.strokeStyle = r % 3.4 < 1.7 ? "rgba(255,255,255,.5)" : "rgba(0,0,0,.07)"; g.lineWidth = 0.8; T.disco(g, sx, sy, r); g.stroke(); }
  g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 0.8; g.beginPath(); g.arc(sx, sy, sr + 0.6, T.rad(-20), T.rad(110)); g.stroke();
  for (let i = 0; i < 60; i++) if (i % 5 === 0) T.girado(g, i * 6, () => { g.fillStyle = tinta; g.fillRect(sx - 0.5, sy - sr + 3, 1, i % 15 === 0 ? 7 : 4.5); }, sx, sy);
  [["60", 0], ["15", 90], ["30", 180], ["45", 270]].forEach(([n, ang]) => { const [x, y] = T.pol(sr - 17, ang, sx, sy); T.texto(g, n, x, y + 0.5, { fuente: "jost400", tam: 7.5, color: tinta }); });
  impresion(g, tinta, false);
  T.grano(c, 2.6, 12);
  imagenes.esfera = c;

  const a = T.lienzo(); impresion(T.g(a), "#8f9195", true);
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const varilla = (ancho, largo, cola, pintar) => T.aguja((g2) => {
    T.caja(g2, C - ancho / 2, C - largo, ancho, largo + cola, ancho / 2); g2.fillStyle = pintar(g2); g2.fill();
    T.disco(g2, C, C, ancho * 1.45); g2.fill();
    T.disco(g2, C, C, 1.4); g2.fillStyle = "rgba(255,255,255,.55)"; g2.fill();
  }, ancho * 3, { sombraAlfa: 0.38, sombraBlur: 2.5 });
  const azul = (g2) => T.lineal(g2, C - 2.4, 0, C + 2.4, 0, [[0, "#7c97ff"], [0.4, "#2f4bc4"], [1, "#111b63"]]);
  const gris = () => "#d0d2d6";
  const hora = varilla(4.2, 108, 16, azul), minuto = varilla(3.4, 166, 18, azul);
  const horaA = varilla(4.2, 108, 16, gris), minutoA = varilla(3.4, 166, 18, gris);
  Object.assign(imagenes, { hora: hora.img, hora_s: hora.sombra, minuto: minuto.img, minuto_s: minuto.sombra, hora_amb: horaA.img, minuto_amb: minutoA.img });
  // segundero chico: un lienzo de 90 × 90 que gira en el centro de la subesfera
  const ch = T.lienzo(90, 90), gc = T.g(ch);
  gc.fillStyle = T.lineal(gc, 43, 0, 47, 0, [[0, "#7c97ff"], [0.4, "#2f4bc4"], [1, "#111b63"]]);
  T.caja(gc, 44.2, 9, 1.6, 48, 0.8); gc.fill(); T.disco(gc, 45, 45, 3.2); gc.fill();
  const chs = T.lienzo(90, 90), gs = T.g(chs);
  gs.filter = "blur(1.3px)"; gs.drawImage(ch, 0, 0); gs.filter = "none"; gs.globalCompositeOperation = "source-in"; gs.fillStyle = "rgba(0,0,0,.35)"; gs.fillRect(0, 0, 90, 90);
  imagenes.chico = ch; imagenes.chico_s = chs;
  const apagar = T.xml.ambiente("alpha", 0), prender = T.xml.ambiente("alpha", 255);
  const chico = (recurso, dx, dy) => `<AnalogClock ${T.xml.attrs({ x: sx - 45 + dx, y: sy - 45 + dy, width: 90, height: 90 })}><SecondHand ${T.xml.attrs({ resource: recurso, x: 0, y: 0, width: 90, height: 90, pivotX: 0.5, pivotY: 0.5 })}><Sweep frequency="15"/></SecondHand>${apagar}</AnalogClock>`;

  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + chico("chico_s", 1, 2) + chico("chico", 0, 0)
    + T.xml.agujas([
      { tipo: "Hour", recurso: "hora_s", a: hora, dx: 2, dy: 3, extra: apagar }, { tipo: "Hour", recurso: "hora", a: hora, extra: apagar },
      { tipo: "Hour", recurso: "hora_amb", a: hora, alpha: 0, extra: prender },
      { tipo: "Minute", recurso: "minuto_s", a: minuto, dx: 3, dy: 5, extra: apagar }, { tipo: "Minute", recurso: "minuto", a: minuto, extra: apagar },
      { tipo: "Minute", recurso: "minuto_amb", a: minuto, alpha: 0, extra: prender }]);
  imagenes.cristal = T.cristal(R, 0.045);
  return {
    ficha: { nombre: "Weimar", descripcion: "Bauhaus alemán: esfera plateada, números finos alternados con bastones, agujas de acero azulado y segundero chico a las 6.", estilo: "Analógica", acento: "#2F4BC4" },
    tipo: "ANALOG", comentario: "Bauhaus: esfera plateada, agujas azuladas y segundero chico.",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
  };
});
