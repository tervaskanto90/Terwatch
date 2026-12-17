// Presidente: el reloj de oro de los jefes de Estado. Bisel estriado, esfera champagne con rayos de sol,
// el día escrito entero en un arco a las 12 y la fecha a las 3 bajo su lupa.
T.cara("presidente", () => {
  const C = T.C, imagenes = {}, R = 187, tinta = "#2a1d08";
  const oro = (b) => T.A.rampa(b, T.A.ORO);
  const sector = (g, r0, r1, a0, a1) => { g.beginPath(); g.arc(C, C, r1, T.rad(a0 - 90), T.rad(a1 - 90)); g.arc(C, C, r0, T.rad(a1 - 90), T.rad(a0 - 90), true); g.closePath(); };
  const c = T.lienzo(), g = T.g(c);

  // ---------- bisel estriado ----------
  T.disco(g, C, C, 225); g.fillStyle = oro(0.3); g.fill();
  const N = 72, paso = 360 / N;
  for (let i = 0; i < N; i++) for (const lado of [0, 1]) {
    const a0 = i * paso + lado * paso / 2, a1 = a0 + paso / 2, medio = (a0 + a1) / 2;
    const b = T.A.luz(medio + (lado ? 68 : -68));
    g.beginPath(); g.moveTo(...T.pol(192, a0)); g.lineTo(...T.pol(223, a0)); g.lineTo(...T.pol(223, a1)); g.lineTo(...T.pol(192, a1)); g.closePath();
    g.fillStyle = oro(b); g.fill();
  }
  // las estrías se afinan hacia adentro: sombra en la raíz y filo de luz en la cresta
  g.save(); T.aro(g, C, C, 192, 223); g.clip("evenodd");
  g.fillStyle = T.radial(g, C, C, 223, [[192 / 223, "rgba(40,22,0,.5)"], [0.9, "rgba(40,22,0,0)"], [0.97, "rgba(255,250,220,.12)"], [1, "rgba(40,22,0,.3)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  for (let i = 0; i < N; i++) { const a = i * paso + paso / 2; g.strokeStyle = `rgba(255,252,230,${0.25 + 0.5 * T.A.luz(a - 20)})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(...T.pol(194, a)); g.lineTo(...T.pol(222, a)); g.stroke(); }
  T.A.biselPulido(g, 222.5, 225, T.A.ORO);
  T.A.biselPulido(g, R, 192.5, T.A.ORO);

  // ---------- esfera champagne ----------
  T.rayosDeSol(g, R, { color: "#e6c57e", brillo: 0.38, sombra: 0.13, giro: -38, rayas: 2200, semilla: 14 });
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = tinta; if (i % 5 === 0) g.fillRect(C - 0.9, C - 184, 1.8, 7); else g.fillRect(C - 0.5, C - 184, 1, 5.5); });
  T.texto(g, "PRESIDENTE", C, 122, { fuente: "cinzel500", tam: 15.5, color: tinta, espaciado: 3.4 });
  T.texto(g, "AUTOMÁTICO  ·  DÍA Y FECHA", C, 138, { fuente: "inter500", tam: 6.4, color: tinta, espaciado: 1.7 });
  T.texto(g, "CRONÓMETRO DE PRECISIÓN", C, 303, { fuente: "inter500", tam: 6.2, color: tinta, espaciado: 1.6 });
  T.texto(g, "ORO DE 18 QUILATES", C, 313, { fuente: "inter500", tam: 6.2, color: tinta, espaciado: 1.6 });

  // índices: bastones de oro facetados
  const caras = ["#fffbe0", "#dcb24c", "#7c5a14"];
  for (let h = 1; h < 12; h++) { if (h === 3) continue; T.girado(g, h * 30, () => T.apliqueFacetado(g, C - 4.5, C - 174, 9, h % 3 === 0 ? 34 : 30, { paradas: caras })); }

  // ventana del día, en arco
  const D = { r0: 149, r1: 175, a: 29 };
  T.conSombra(g, () => { sector(g, D.r0 - 3, D.r1 + 3, -D.a - 1.2, D.a + 1.2); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 2, color: "rgba(40,22,0,.5)" });
  sector(g, D.r0 - 3, D.r1 + 3, -D.a - 1.2, D.a + 1.2); g.fillStyle = T.lineal(g, 140, 40, 310, 90, [[0, oro(1)], [0.4, oro(0.6)], [0.7, oro(0.25)], [1, oro(0.8)]]); g.fill();
  g.save(); sector(g, D.r0, D.r1, -D.a, D.a); g.fillStyle = "#fbf8ef"; g.fill(); g.clip();
  g.shadowColor = "rgba(0,0,0,.75)"; g.shadowBlur = 5; g.shadowOffsetX = 1.5; g.shadowOffsetY = 2.5; g.lineWidth = 5; g.strokeStyle = "#000";
  sector(g, D.r0 - 2.5, D.r1 + 2.5, -D.a - 1, D.a + 1); g.stroke(); g.restore();
  // ventana de la fecha
  T.ventana(g, 336, 211, 37, 28, { fondo: "#fbf8ef", marco: T.ORO, grosor: 2.6 });
  T.grano(c, 1.6, 6);
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 1; h < 12; h++) T.girado(ga, h * 30, () => { ga.strokeStyle = "#9a7a34"; ga.lineWidth = 1.3; ga.strokeRect(C - 4, C - 173, 8, 29); });
  ga.strokeStyle = "#9a7a34"; ga.lineWidth = 1.3; sector(ga, D.r0, D.r1, -D.a, D.a); ga.stroke();
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const baston = (ancho, largo) => T.aguja((g2) => {
    const x = C - ancho / 2;
    T.caja(g2, x, C - largo, ancho, largo + 18, 1.2); g2.fillStyle = T.dosCaras(g2, "#fff3c0", "#a87d22"); g2.fill();
    g2.save(); T.caja(g2, x, C - largo, ancho, largo + 18, 1.2); g2.clip();
    g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C + 18, [[0, "rgba(255,255,255,.35)"], [0.4, "rgba(255,255,255,0)"], [1, "rgba(60,35,0,.3)"]]); g2.fillRect(0, 0, 450, 450); g2.restore();
    g2.strokeStyle = "rgba(70,45,5,.55)"; g2.lineWidth = 0.6; T.caja(g2, x, C - largo, ancho, largo + 18, 1.2); g2.stroke();
    T.disco(g2, C, C, ancho * 0.95); g2.fillStyle = T.metal(g2, C - ancho, C - ancho, 2 * ancho, 2 * ancho, T.ORO); g2.fill();
  }, ancho * 2, { sombraAlfa: 0.45 });
  const hora = baston(9, 104), minuto = baston(7, 158);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.lineal(g2, C - 2, 0, C + 2, 0, [[0, "#fff3c0"], [1, "#9a7220"]]);
    g2.fillRect(C - 0.8, C - 176, 1.6, 220);
    T.disco(g2, C, C + 36, 4.2); g2.fill();
    T.eje(g2, 5.6, { paradas: T.ORO });
  }, 14, { sombraAlfa: 0.4 });

  const dia = `<PartText name="dia" x="0" y="0" width="450" height="450"><TextCircular centerX="225" centerY="225" width="305" height="305" startAngle="-28" endAngle="28" direction="CLOCKWISE" align="CENTER"><Font family="letras" size="15.5" color="#1C1408" letterSpacing="0.07"><Upper><Template>%s<Parameter expression="[DAY_OF_WEEK_F]"/></Template></Upper></Font></TextCircular></PartText>`;
  const fecha = T.xml.texto("fecha", 336, 211, 37, 28, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 22, color: "#1C1408" });
  // cristal con la lupa sobre la fecha
  const cr = T.cristal(R, 0.06), gc = T.g(cr);
  gc.save(); T.caja(gc, 328, 203, 53, 44, 9); gc.clip();
  gc.fillStyle = T.radial(gc, 354, 225, 34, [[0, "rgba(255,255,255,0)"], [0.75, "rgba(255,255,255,.05)"], [1, "rgba(255,255,255,.26)"]]); gc.fillRect(320, 195, 70, 60);
  gc.fillStyle = T.lineal(gc, 328, 203, 352, 247, [[0, "rgba(255,255,255,.28)"], [0.35, "rgba(255,255,255,0)"]]); gc.fillRect(320, 195, 70, 60);
  gc.restore();
  gc.strokeStyle = "rgba(255,255,255,.24)"; gc.lineWidth = 1; T.caja(gc, 328.5, 203.5, 52, 43, 9); gc.stroke();
  imagenes.cristal = cr;

  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), dia, fecha])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.juegoDeAgujas(imagenes, { hora, minuto })
    + T.A.segundero(imagenes, segundo)
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Presidente", descripcion: "Oro amarillo: bisel estriado que hace saltar la luz, esfera champagne con rayos de sol, el día escrito entero a las 12 y la fecha bajo su lupa.", estilo: "Analógica", acento: "#D4A943" },
    tipo: "ANALOG", comentario: "Oro con bisel estriado, día en arco a las 12 y fecha con lupa.",
    imagenes, xml,
    fuentes: { numeros: { archivo: "barlow600.ttf", texto: "0123456789" }, letras: { archivo: "inter600.ttf", texto: "ABCDEFGHIJLMNORSTUVÁÉabcdefghijlmnorstuváé" } },
  };
});
