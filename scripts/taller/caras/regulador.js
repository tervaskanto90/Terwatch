// Regulador: el reloj patrón de los talleres. Esmalte blanco "grand feu", minutos al centro, horas en su propia
// subesfera a las 12 y segundos a las 6, con agujas Breguet de acero azulado.
T.cara("regulador", () => {
  const C = T.C, imagenes = {}, R = 207, tinta = "#14151a";
  const H = { x: C, y: C - 92, r: 62 }, S = { x: C, y: C + 96, r: 58 };
  const romanos = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

  const impresion = (g, color, ambiente) => {
    // minutos: ferrocarril y números cada cinco
    g.strokeStyle = color; g.lineWidth = 0.8;
    if (!ambiente) { T.disco(g, C, C, 201); g.stroke(); T.disco(g, C, C, 193.5); g.stroke(); }
    for (let i = 0; i < 60; i++) {
      if (ambiente && i % 5) continue;
      T.girado(g, i * 6, () => { g.fillStyle = color; g.fillRect(C - (i % 5 ? 0.45 : 1.1), C - 201, i % 5 ? 0.9 : 2.2, 7.5); });
    }
    if (!ambiente) for (let m = 5; m <= 60; m += 5) { const [x, y] = T.pol(178, m * 6); T.texto(g, String(m), x, y + 0.5, { fuente: "playfairitalica", tam: 13.5, color }); }
    // horas
    T.disco(g, H.x, H.y, H.r); g.stroke();
    if (!ambiente) { T.disco(g, H.x, H.y, H.r - 4.5); g.stroke(); }
    romanos.forEach((n, h) => {
      if (ambiente && h % 3) return;
      T.girado(g, h * 30, () => { g.fillStyle = color; g.fillRect(H.x - 0.5, H.y - H.r, 1, 4.5); }, H.x, H.y);
      const [x, y] = T.pol(H.r - 20, h * 30, H.x, H.y);
      g.save(); g.translate(x, y); g.rotate(T.rad(h * 30)); g.scale(n.length >= 4 ? 0.74 : 0.9, 1); T.texto(g, n, 0, 0.5, { fuente: "playfair600", tam: 15, color }); g.restore();
    });
    if (ambiente) return;
    // segundos
    T.disco(g, S.x, S.y, S.r); g.stroke();
    for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = color; g.fillRect(S.x - (i % 5 ? 0.35 : 0.7), S.y - S.r, i % 5 ? 0.7 : 1.4, i % 5 ? 4 : 7); }, S.x, S.y);
    for (let s = 10; s <= 60; s += 10) { const [x, y] = T.pol(S.r - 19, s * 6, S.x, S.y); T.texto(g, String(s), x, y + 0.5, { fuente: "playfairitalica", tam: 10.5, color }); }
    T.texto(g, "REGULADOR", C, C + 21, { fuente: "playfair600", tam: 8.6, color, espaciado: 3.4 });
  };

  const c = T.lienzo(), g = T.g(c);
  T.A.biselPulido(g, R, 225);
  g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();
  // esmalte: blanco apenas cálido, más oscuro hacia el borde abombado
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.12, [[0, "#fefdfa"], [0.55, "#f6f4ed"], [0.86, "#e6e3d9"], [1, "#c9c5b8"]], C - 50, C - 60); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 3.5, cx: C, cy: C, r: R });
  // subesferas apenas hundidas (se cuecen aparte y se sueldan)
  for (const q of [H, S]) {
    T.hundido(g, () => T.disco(g, q.x, q.y, q.r), { fondo: "#f8f6f0", prof: 1.2, cx: q.x, cy: q.y, r: q.r });
    g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 1; g.beginPath(); g.arc(q.x, q.y, q.r + 0.8, T.rad(-25), T.rad(115)); g.stroke();
  }
  impresion(g, tinta, false);
  // brillo del esmalte
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = T.radial(g, C - 70, C - 90, 150, [[0, "rgba(255,255,255,.5)"], [0.5, "rgba(255,255,255,.12)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  imagenes.esfera = c;

  const a = T.lienzo(); impresion(T.g(a), "#8c8e94", true);
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const minuto = T.A.breguet(188, 4.6, 30, T.A.azul), minutoAmb = T.A.breguet(188, 4.6, 30, T.A.claro);
  // aguja Breguet chica para las horas
  const chicaBreguet = (pintar) => T.chica(132, (g2, m) => {
    const largo = 50, ancho = 3.4, rA = 5.6, yA = m - largo * 0.72;
    g2.fillStyle = pintar(g2, 8, m);
    T.poligono(g2, [[m - ancho / 2, m + 9], [m + ancho / 2, m + 9], [m + 0.9, yA + rA * 0.85], [m - 0.9, yA + rA * 0.85]]); g2.fill();
    g2.beginPath(); g2.arc(m, yA, rA, 0, Math.PI * 2); g2.arc(m, yA - rA * 0.14, rA * 0.58, 0, Math.PI * 2, true); g2.fill("evenodd");
    T.poligono(g2, [[m - 1, yA - rA * 0.86], [m + 1, yA - rA * 0.86], [m, m - largo]]); g2.fill();
    T.disco(g2, m, m, 3.8); g2.fill(); T.disco(g2, m, m, 1.1); g2.fillStyle = "rgba(255,255,255,.5)"; g2.fill();
  }, { sombraAlfa: 0.36 });
  const horas = chicaBreguet(T.A.azul), horasAmb = chicaBreguet(T.A.claro);
  const segs = T.chica(126, (g2, m) => {
    g2.fillStyle = T.A.azul(g2, 6, m);
    T.poligono(g2, [[m - 0.5, m - 52], [m + 0.5, m - 52], [m + 1.3, m + 15], [m - 1.3, m + 15]]); g2.fill();
    T.disco(g2, m, m + 15, 2.8); g2.fill(); T.disco(g2, m, m, 3.2); g2.fill(); T.disco(g2, m, m, 1); g2.fillStyle = "rgba(255,255,255,.5)"; g2.fill();
  }, { sombraAlfa: 0.36 });
  Object.assign(imagenes, { horas: horas.img, horas_s: horas.sombra, horas_amb: horasAmb.img, segs: segs.img, segs_s: segs.sombra });

  const apagar = T.xml.ambiente("alpha", 0), giroHoras = "[HOUR_0_11_MINUTE] * 30";
  imagenes.cristal = T.cristal(R, 0.07);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), ...T.xml.giro("horas", "horas", H.x, H.y, 132, giroHoras, { sombra: "horas_s" })])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb"), ...T.xml.giro("horas_amb", "horas_amb", H.x, H.y, 132, giroHoras)])
    + T.xml.vueltaPorMinuto("segs_s", S.x, S.y, 126, { dx: 1, dy: 2, extra: apagar }) + T.xml.vueltaPorMinuto("segs", S.x, S.y, 126, { extra: apagar })
    + T.A.agujas(imagenes, { minuto, minutoAmb })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Regulador", descripcion: "El reloj patrón de los talleres: esmalte blanco, minutos al centro, horas en su subesfera a las 12 y segundos a las 6, con agujas Breguet azuladas.", estilo: "Analógica", acento: "#2F4BC4" },
    tipo: "ANALOG", comentario: "Regulador de esmalte: minutos al centro, horas a las 12 y segundos a las 6.",
    imagenes, xml,
  };
});
