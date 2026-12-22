// Taracea: rosa de los vientos hecha con chapas de madera de seis árboles, encastradas y lustradas. Cada pieza tiene
// la veta para su lado, por eso brilla distinto.
T.cara("taracea", () => {
  const C = T.C, imagenes = {}, R = 205;
  const M = { nogal: ["#7a4d2b", "#4a2a14"], cerezo: ["#b5673a", "#8a4424"], arce: ["#edcf9c", "#cfa668"], ebano: ["#3a2a20", "#17100b"], palisandro: ["#6d3022", "#3a150f"], olivo: ["#c9a05c", "#94692f"] };
  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 208, 225, "rosa");
  T.chaflan(g, R, 209, { invertido: true, paradas: T.B.ORO_ROSA });
  let sem = 1;
  // pieza: polígono con la veta en la dirección "ang" y un filo de junta
  const pieza = (pts, madera, ang, luz = 0) => {
    const [cl, os] = M[madera], az = T.azar(sem++ * 31);
    g.save(); T.poligono(g, pts); g.clip();
    const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    g.translate(mx, my); g.rotate(T.rad(ang)); const L = 230;
    g.fillStyle = T.lineal(g, -40, 0, 40, 0, [[0, cl], [0.5, os], [1, cl]]); g.fillRect(-L, -L, 2 * L, 2 * L);
    for (let i = 0; i < 150; i++) {
      const x = (az() - 0.5) * 230, d = (az() - 0.5) * 9;
      g.strokeStyle = az() < 0.45 ? `rgba(255,226,180,${az() * 0.17})` : `rgba(25,8,0,${az() * 0.3})`; g.lineWidth = 0.4 + az() * 1.3;
      g.beginPath(); g.moveTo(x, -L); g.bezierCurveTo(x + d, -L / 3, x - d, L / 3, x + d * 0.4, L); g.stroke();
    }
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(20,6,0,${az() * 0.35})`; g.fillRect((az() - 0.5) * 200, (az() - 0.5) * 200, 0.7, 2 + az() * 5); }
    if (luz) { g.fillStyle = luz > 0 ? `rgba(255,240,210,${luz})` : `rgba(0,0,0,${-luz})`; g.fillRect(-L, -L, 2 * L, 2 * L); }
    g.restore();
    g.save(); T.poligono(g, pts); g.strokeStyle = "rgba(20,8,2,.65)"; g.lineWidth = 0.9; g.stroke(); g.restore();
  };
  g.save(); T.disco(g, C, C, R); g.clip();
  // fondo: 24 gajos en abanico
  const p = (r, a) => T.pol(r, a);
  for (let i = 0; i < 24; i++) pieza([[C, C], p(230, i * 15), p(230, i * 15 + 15)], i % 2 ? "nogal" : "cerezo", i * 15 + 7.5, i % 2 ? -0.05 : 0);
  // guarda exterior de rombos
  for (let i = 0; i < 48; i++) { const a = i * 7.5; pieza([p(178, a), p(206, a), p(206, a + 7.5), p(178, a + 7.5)], "ebano", a); pieza([p(179.5, a + 3.75), p(188, a + 6.6), p(196.5, a + 3.75), p(188, a + 0.9)], i % 4 === 3 || true ? "arce" : "olivo", a + 90); }
  // estrella: 16 puntas atrás, 8 al medio, 4 adelante; cada punta en dos mitades
  const punta = (a, largo, rb, sep, m1, m2) => { pieza([[C, C], p(rb, a - sep), p(largo, a)], m1, a, 0.06); pieza([[C, C], p(largo, a), p(rb, a + sep)], m2, a, -0.06); };
  g.shadowColor = "rgba(0,0,0,0)";
  for (let i = 0; i < 8; i++) punta(i * 45 + 22.5, 134, 60, 22.5, "olivo", "palisandro");
  for (let i = 0; i < 4; i++) punta(i * 90 + 45, 152, 58, 30, "arce", "cerezo");
  for (let i = 0; i < 4; i++) punta(i * 90, 174, 50, 45, "arce", "ebano");
  // laca lustrada
  g.fillStyle = T.radial(g, C - 80, C - 100, 340, [[0, "rgba(255,235,200,.3)"], [0.4, "rgba(255,235,200,.05)"], [1, "rgba(20,5,0,.5)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });
  // hilos de oro rosa y clavos de las horas
  for (const r of [178, 199]) { g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 1.8; T.disco(g, C + 0.6, C + 0.8, r); g.stroke(); g.strokeStyle = "#e6b096"; g.lineWidth = 1.2; T.disco(g, C, C, r); g.stroke(); }
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => { if (h) T.apliqueFacetado(g, C - 2.5, C - 197, 5, 17, { paradas: T.B.FACETAS.rosa }); else { T.apliqueFacetado(g, C - 7, C - 197, 5, 17, { paradas: T.B.FACETAS.rosa }); T.apliqueFacetado(g, C + 2, C - 197, 5, 17, { paradas: T.B.FACETAS.rosa }); } });
  imagenes.esfera = c;

  const a = T.lienzo(), ga = T.g(a); ga.lineWidth = 1.2; ga.lineJoin = "round";
  const contorno = (n, giro, largo, rb, sep, col) => { ga.strokeStyle = col; for (let i = 0; i < n; i++) { const b = i * (360 / n) + giro; T.poligono(ga, [[C, C], p(rb, b - sep), p(largo, b), p(rb, b + sep)]); ga.fillStyle = "#000"; ga.fill(); ga.stroke(); ga.beginPath(); ga.moveTo(C, C); ga.lineTo(...p(largo, b)); ga.stroke(); } };
  contorno(8, 22.5, 134, 60, 22.5, "#4a3324"); contorno(4, 45, 152, 58, 30, "#6b4a33"); contorno(4, 0, 174, 50, 45, "#97694a");
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => { ga.fillStyle = "#b78468"; ga.fillRect(C - 1.2, C - 197, 2.4, 13); });
  imagenes.esfera_amb = a;
  // agujas alfa macizas, con filo de ébano para que se lean sobre la madera
  const maciza = (ancho, largo, cola) => T.aguja((k) => {
    const pts = (m) => [[C, C - largo - m * 2], [C + ancho / 2 + m, C - largo * 0.2], [C + 2.6 + m, C + cola + m], [C - 2.6 - m, C + cola + m], [C - ancho / 2 - m, C - largo * 0.2]];
    k.fillStyle = "#120804"; T.poligono(k, pts(1.8)); k.fill();
    k.fillStyle = T.dosCaras(k, "#fff4ec", "#c07f60"); T.poligono(k, pts(0)); k.fill();
    k.fillStyle = "#fffaf6"; k.fillRect(C - 0.4, C - largo + 4, 0.8, largo - 14);
    T.eje(k, 8, { paradas: T.B.ORO_ROSA, punto: false });
  }, ancho + 8, { sombraAlfa: 0.7 });
  const hora = maciza(18, 112, 18), minuto = maciza(14, 172, 22), segundo = T.B.segundero(186, "rosa");
  imagenes.cristal = T.cristal(R, 0.09);
  return {
    ficha: { nombre: "Taracea", descripcion: "Una rosa de los vientos armada con chapas de seis maderas: nogal, cerezo, arce, ébano, palisandro y olivo. Cada pieza con su veta, lustrada, con hilos y agujas en oro rosa.", estilo: "Analógica", acento: "#C98F73" },
    tipo: "ANALOG", comentario: "Marquetería de seis maderas con rosa de los vientos.",
    imagenes, xml: T.xml.soloActiva([T.xml.imagen("esfera", "esfera")]) + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")]) + T.B.agujas(imagenes, { hora, minuto, segundo }) + T.xml.reflejoVivo("cristal", 0.2),
  };
});
