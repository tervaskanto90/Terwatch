// Gala: el reloj de vestir de los años 30. Bisel "clous de Paris" (pirámides chiquitas en anillos), esfera opalina
// plateada, índices obús y agujas dauphine de oro rosa, minutería de perlitas y segundero chico a las 6.
T.cara("gala", () => {
  const C = T.C, imagenes = {}, R = 193, tinta = "#2b2622";
  const oro = (b) => T.A.rampa(b, T.A.ORO_ROSA);
  const sx = C, sy = C + 92, sr = 43;
  const c = T.lienzo(), g = T.g(c);

  // ---------- bisel de pirámides ----------
  T.disco(g, C, C, 225); g.fillStyle = oro(0.2); g.fill();
  [[197, 206.3], [206.3, 215.6], [215.6, 224.9]].forEach(([r0, r1], fila) => {
    const rm = (r0 + r1) / 2, n = Math.round((2 * Math.PI * rm) / (r1 - r0)), paso = 360 / n;
    for (let i = 0; i < n; i++) {
      const a0 = (i + fila * 0.5) * paso, a1 = a0 + paso, am = a0 + paso / 2, cima = T.pol(rm, am);
      const p = [T.pol(r0, a0), T.pol(r1, a0), T.pol(r1, a1), T.pol(r0, a1)];
      // cuatro caras: la que mira en contra de las agujas, la de afuera, la que mira a favor y la de adentro
      [[p[0], p[1], am - 90], [p[1], p[2], am], [p[2], p[3], am + 90], [p[3], p[0], am + 180]].forEach(([u, v, normal]) => {
        g.beginPath(); g.moveTo(...u); g.lineTo(...v); g.lineTo(...cima); g.closePath(); g.fillStyle = oro(T.A.luz(normal)); g.fill();
      });
    }
  });
  T.A.biselPulido(g, R, 197.6, T.A.ORO_ROSA);
  g.strokeStyle = "rgba(40,15,5,.5)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();

  // ---------- esfera opalina ----------
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.2, [[0, "#f6f4ee"], [0.55, "#e9e6de"], [1, "#cdc9bf"]], C - 55, C - 65); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });
  // segundero chico: hundido, con azurado
  T.hundido(g, () => T.disco(g, sx, sy, sr), { fondo: "#e0ddd4", prof: 1.8, cx: sx, cy: sy, r: sr });
  for (let r = 2; r < sr; r += 1.6) { g.strokeStyle = (r / 1.6) % 2 < 1 ? "rgba(255,255,255,.55)" : "rgba(0,0,0,.07)"; g.lineWidth = 0.8; T.disco(g, sx, sy, r); g.stroke(); }
  g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 0.8; g.beginPath(); g.arc(sx, sy, sr + 0.6, T.rad(-20), T.rad(110)); g.stroke();
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = tinta; g.fillRect(sx - (i % 5 ? 0.35 : 0.6), sy - sr + 3, i % 5 ? 0.7 : 1.2, i % 5 ? 3.5 : 6.5); }, sx, sy);
  [["60", 0], ["15", 90], ["30", 180], ["45", 270]].forEach(([n, ang]) => { const [x, y] = T.pol(sr - 17, ang, sx, sy); T.texto(g, n, x, y + 0.5, { fuente: "garamond500", tam: 9.5, color: tinta }); });
  // textos
  T.texto(g, "GALA", C, 134, { fuente: "cormorant600", tam: 25, color: tinta, espaciado: 6 });
  T.texto(g, "CUERDA MANUAL", C, 153, { fuente: "inter500", tam: 6.2, color: tinta, espaciado: 2.2 });
  T.grano(c, 2.4, 19);

  // minutería de perlitas de oro
  for (let i = 0; i < 60; i++) {
    const [x, y] = T.pol(181, i * 6), r = i % 5 === 0 ? 2.1 : 1.45;
    T.conSombra(g, () => { T.disco(g, x, y, r); g.fillStyle = "#000"; g.fill(); }, { blur: 1.5, dx: 0.7, dy: 1, color: "rgba(0,0,0,.5)" });
    T.disco(g, x, y, r); g.fillStyle = T.radial(g, x, y, r, [[0, oro(1)], [0.5, oro(0.62)], [1, oro(0.15)]], x - r * 0.4, y - r * 0.4); g.fill();
  }
  // índices obús: prisma facetado que termina en punta hacia el centro
  const obus = (g2, largo, doble) => {
    const una = (dx, w) => {
      const pts = [[C + dx - w / 2, C - 172], [C + dx + w / 2, C - 172], [C + dx + w / 2, C - 172 + largo * 0.62], [C + dx, C - 172 + largo], [C + dx - w / 2, C - 172 + largo * 0.62]];
      T.conSombra(g2, () => { T.poligono(g2, pts); g2.fillStyle = "#000"; g2.fill(); }, { blur: 3, dx: 1.4, dy: 2.4, color: "rgba(0,0,0,.5)" });
      T.poligono(g2, pts); g2.fillStyle = T.lineal(g2, C + dx - w / 2, 0, C + dx + w / 2, 0, [[0, oro(0.98)], [0.5, oro(0.8)], [0.5, oro(0.3)], [1, oro(0.12)]]); g2.fill();
      g2.fillStyle = "rgba(255,255,255,.85)"; g2.fillRect(C + dx - w / 2, C - 172, w, 1.1);
    };
    if (doble) { una(-5.2, 7.6); una(5.2, 7.6); } else una(0, 8);
  };
  for (let h = 0; h < 12; h++) { if (h === 6) continue; T.girado(g, h * 30, () => obus(g, h % 3 === 0 ? 40 : 34, h === 0)); }
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) { if (h === 6) continue; T.girado(ga, h * 30, () => { ga.strokeStyle = "#a07a68"; ga.lineWidth = 1.2; T.poligono(ga, [[C - 3.5, C - 171], [C + 3.5, C - 171], [C + 3.5, C - 150], [C, C - 139], [C - 3.5, C - 150]]); ga.stroke(); }); }
  imagenes.esfera_amb = a;

  // ---------- agujas dauphine de oro rosa ----------
  const dauphine = (ancho, largo, cola) => T.aguja((g2) => {
    const pts = [[C, C - largo], [C + ancho / 2, C - largo * 0.1], [C + ancho * 0.3, C + cola], [C - ancho * 0.3, C + cola], [C - ancho / 2, C - largo * 0.1]];
    T.poligono(g2, pts); g2.fillStyle = T.dosCaras(g2, oro(0.97), oro(0.22)); g2.fill();
    g2.save(); T.poligono(g2, pts); g2.clip();
    g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C + cola, [[0, "rgba(255,255,255,.3)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(40,10,0,.25)"]]); g2.fillRect(0, 0, 450, 450); g2.restore();
    g2.strokeStyle = "rgba(255,240,230,.8)"; g2.lineWidth = 0.7; g2.beginPath(); g2.moveTo(C, C - largo); g2.lineTo(C, C + cola); g2.stroke();
    T.eje(g2, 4.2, { paradas: [[0, oro(1)], [0.5, oro(0.5)], [1, oro(0.15)]] });
  }, ancho, { sombraAlfa: 0.42 });
  const hora = dauphine(16, 108, 18), minuto = dauphine(12, 164, 20);
  const chico = T.chica(96, (g2, m) => {
    g2.fillStyle = T.lineal(g2, m - 2, 0, m + 2, 0, [[0, oro(0.95)], [1, oro(0.2)]]);
    T.poligono(g2, [[m, m - 39], [m + 1.5, m], [m + 1.1, m + 11], [m - 1.1, m + 11], [m - 1.5, m]]); g2.fill();
    T.disco(g2, m, m, 3.3); g2.fill(); T.disco(g2, m, m, 1); g2.fillStyle = "rgba(40,15,5,.6)"; g2.fill();
  }, { sombraAlfa: 0.38 });
  imagenes.chico = chico.img; imagenes.chico_s = chico.sombra;
  const apagar = T.xml.ambiente("alpha", 0);
  imagenes.cristal = T.cristal(R, 0.05);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.xml.vueltaPorMinuto("chico_s", sx, sy, 96, { dx: 1, dy: 2, extra: apagar }) + T.xml.vueltaPorMinuto("chico", sx, sy, 96, { extra: apagar })
    + T.juegoDeAgujas(imagenes, { hora, minuto })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Gala", descripcion: "De vestir, años 30: bisel de pirámides chiquitas, esfera opalina, índices y agujas facetados de oro rosa, perlitas en los minutos y segundero chico.", estilo: "Analógica", acento: "#D49A7C" },
    tipo: "ANALOG", comentario: "De vestir: bisel clous de Paris, oro rosa y segundero chico a las 6.",
    imagenes, xml,
  };
});
