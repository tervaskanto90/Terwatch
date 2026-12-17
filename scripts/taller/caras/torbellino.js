// Torbellino: esfera antracita con côtes de Genève y, a las 6, la jaula del tourbillon dando una vuelta por minuto.
// Adentro late el volante; por encima queda fijo el puente pulido a espejo. Oro rosa.
T.cara("torbellino", () => {
  const C = T.C, imagenes = {}, R = 197;
  const J = { x: C, y: C + 86 }, RJ = 60; // centro y radio de la abertura de la jaula
  const apagar = T.xml.ambiente("alpha", 0);
  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 203, 225, "rosa");
  T.chaflan(g, R, 204, { invertido: true, paradas: [[0, "#fbe3d5"], [0.5, "#8f5a41"], [1, "#eec3ab"]] });

  // ---------- côtes de Genève ----------
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = "#2b2d31"; g.fillRect(0, 0, 450, 450);
  const az = T.azar(11), ANCHO = 23;
  g.translate(C, C); g.rotate(T.rad(18)); g.translate(-C, -C);
  for (let x = -120; x < 570; x += ANCHO) {
    g.fillStyle = T.lineal(g, x, 0, x + ANCHO, 0, [[0, "#5d6066"], [0.1, "#474a4f"], [0.6, "#2c2e32"], [0.93, "#1c1d20"], [1, "#101113"]]);
    g.fillRect(x, -120, ANCHO, 700);
    // las marcas de la fresa: arcos finos dentro de cada franja
    g.save(); g.beginPath(); g.rect(x, -120, ANCHO, 700); g.clip();
    for (let y = -130; y < 600; y += 1.25) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.075})` : `rgba(0,0,0,${az() * 0.12})`; g.lineWidth = 0.6; g.beginPath(); g.arc(x - 4, y, ANCHO * 1.25, T.rad(-38), T.rad(38)); g.stroke(); }
    g.restore();
  }
  g.restore();
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = T.lineal(g, 60, 50, 390, 410, [[0, "rgba(255,255,255,.13)"], [0.45, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.42)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });

  // ---------- aro de minutos, textos e índices ----------
  g.save(); T.aro(g, C, C, 185, R); g.fillStyle = "#141517"; g.fill("evenodd"); g.restore();
  T.chaflan(g, 183.6, 185.6, { paradas: T.B.ORO_ROSA });
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = "#e8b79f"; if (i % 5 === 0) g.fillRect(C - 0.8, C - 195, 1.6, 8); else g.fillRect(C - 0.4, C - 194, 0.8, 5.5); });
  T.texto(g, "TORBELLINO", C, 118, { fuente: "jost400", tam: 14, color: "#f6dccd", espaciado: 4.8 });
  T.texto(g, "UNA VUELTA POR MINUTO", C, 134, { fuente: "inter500", tam: 6, color: "#e3bfad", espaciado: 2.2 });
  const rosa = { paradas: T.B.FACETAS.rosa };
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    if (h === 0) { T.apliqueFacetado(g, C - 10, C - 180, 8.5, 30, rosa); T.apliqueFacetado(g, C + 1.5, C - 180, 8.5, 30, rosa); }
    else T.apliqueFacetado(g, C - 4, C - 180, 8, h === 6 ? 20 : 26, rosa);
  });

  // ---------- abertura de la jaula ----------
  T.conSombra(g, () => { T.disco(g, J.x, J.y, RJ + 7); g.fillStyle = "#000"; g.fill(); }, { blur: 5, dx: 1.5, dy: 3, color: "rgba(0,0,0,.6)" });
  T.disco(g, J.x, J.y, RJ + 7); g.fillStyle = T.metal(g, J.x - RJ - 7, J.y - RJ - 7, 2 * RJ + 14, 2 * RJ + 14, T.B.ORO_ROSA); g.fill();
  T.disco(g, J.x, J.y, RJ + 2.4); g.fillStyle = T.metal(g, J.x + RJ, J.y + RJ, -2 * RJ, -2 * RJ, T.B.ORO_ROSA); g.fill();
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = "rgba(40,18,8,.8)"; g.fillRect(J.x - (i % 5 ? 0.35 : 0.7), J.y - RJ - 6, i % 5 ? 0.7 : 1.4, i % 5 ? 2.4 : 3.6); }, J.x, J.y);
  g.save(); g.globalCompositeOperation = "destination-out"; T.disco(g, J.x, J.y, RJ); g.fill(); g.restore();
  // sombra de la esfera sobre la jaula (queda dibujada dentro del agujero)
  g.save(); T.disco(g, J.x, J.y, RJ); g.clip(); g.shadowColor = "rgba(0,0,0,.9)"; g.shadowBlur = 9; g.shadowOffsetX = 2.5; g.shadowOffsetY = 4; g.lineWidth = 6; g.strokeStyle = "#000"; T.disco(g, J.x, J.y, RJ + 3); g.stroke(); g.restore();

  // ---------- puente pulido a espejo ----------
  const puente = () => {
    g.beginPath(); g.moveTo(J.x - 70, J.y - 9); g.quadraticCurveTo(J.x - 40, J.y - 3.2, J.x - 9, J.y - 3.4); g.arc(J.x, J.y, 9.6, T.rad(200), T.rad(340)); g.quadraticCurveTo(J.x + 40, J.y - 3.2, J.x + 70, J.y - 9);
    g.arc(J.x + 70, J.y, 9, T.rad(-90), T.rad(90)); g.quadraticCurveTo(J.x + 40, J.y + 3.2, J.x + 9, J.y + 3.4); g.arc(J.x, J.y, 9.6, T.rad(20), T.rad(160)); g.quadraticCurveTo(J.x - 40, J.y + 3.2, J.x - 70, J.y + 9);
    g.arc(J.x - 70, J.y, 9, T.rad(90), T.rad(270)); g.closePath();
  };
  T.conSombra(g, () => { puente(); g.fillStyle = "#000"; g.fill(); }, { blur: 5, dx: 2, dy: 6, color: "rgba(0,0,0,.75)" });
  puente(); g.fillStyle = T.lineal(g, 0, J.y - 10, 0, J.y + 10, [[0, "#ffffff"], [0.3, "#d5d9dd"], [0.46, "#6c7279"], [0.5, "#16171a"], [0.62, "#2c2f33"], [1, "#9ba1a7"]]); g.fill();
  g.save(); puente(); g.clip(); g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 1.6; g.translate(0, 0.6); puente(); g.stroke(); g.restore(); // anglage
  const tornillo = (x, y) => { T.disco(g, x, y, 4.4); g.fillStyle = T.radial(g, x, y, 5, [[0, "#7f9bff"], [0.6, "#2c47c0"], [1, "#0f1a5c"]], x - 1.5, y - 1.8); g.fill(); g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 0.6; g.stroke(); T.girado(g, 35, () => { g.fillStyle = "#0a1038"; g.fillRect(x - 0.6, y - 4, 1.2, 8); }, x, y); };
  tornillo(J.x - 70, J.y); tornillo(J.x + 70, J.y);
  T.disco(g, J.x, J.y, 5.6); g.fillStyle = T.metal(g, J.x - 6, J.y - 6, 12, 12, T.ORO); g.fill();
  T.disco(g, J.x, J.y, 3.5); g.fillStyle = T.radial(g, J.x, J.y, 4, [[0, "#ff9db0"], [0.5, "#d9244a"], [1, "#7a0a22"]], J.x - 1.2, J.y - 1.4); g.fill();
  T.disco(g, J.x - 1.1, J.y - 1.3, 0.9); g.fillStyle = "rgba(255,255,255,.9)"; g.fill();
  imagenes.esfera = c;

  // ---------- fondo del pozo: platina perlada ----------
  const pozo = T.chica(134, (gp, cc) => {
    gp.save(); T.disco(gp, cc, cc, 66); gp.clip(); gp.fillStyle = "#1d1f22"; gp.fillRect(0, 0, 134, 134);
    for (let y = 4; y < 134; y += 7) for (let x = 4 + ((y / 7) % 2) * 3.5; x < 134; x += 7) {
      gp.fillStyle = T.conico(gp, x, y, 0, [[0, "rgba(255,255,255,.13)"], [0.25, "rgba(0,0,0,.2)"], [0.5, "rgba(255,255,255,.1)"], [0.75, "rgba(0,0,0,.2)"], [1, "rgba(255,255,255,.13)"]]);
      T.disco(gp, x, y, 5.4); gp.fill();
    }
    gp.fillStyle = T.radial(gp, cc, cc, 66, [[0, "rgba(0,0,0,.1)"], [1, "rgba(0,0,0,.6)"]]); gp.fillRect(0, 0, 134, 134); gp.restore();
  });
  imagenes.pozo = pozo.img;

  // ---------- volante (oscila) ----------
  const volante = T.chica(100, (gv, cc) => {
    gv.strokeStyle = "rgba(110,140,255,.95)"; gv.lineWidth = 0.75; gv.beginPath(); // espiral
    for (let t = 0; t < 7 * 360; t += 6) { const [x, y] = T.pol(4 + (t / (7 * 360)) * 19, t, cc, cc); t ? gv.lineTo(x, y) : gv.moveTo(x, y); } gv.stroke();
    gv.fillStyle = T.metal(gv, cc - 44, cc - 44, 88, 88, T.ORO);
    T.aro(gv, cc, cc, 38.5, 43.5); gv.fill("evenodd");
    T.caja(gv, cc - 41, cc - 2.3, 82, 4.6, 1); gv.fill();
    gv.strokeStyle = "rgba(255,255,255,.6)"; gv.lineWidth = 0.6; T.disco(gv, cc, cc, 43.2); gv.stroke(); gv.strokeStyle = "rgba(60,35,0,.6)"; T.disco(gv, cc, cc, 38.7); gv.stroke();
    for (const an of [45, 135, 225, 315]) { const [x, y] = T.pol(44.5, an, cc, cc); T.disco(gv, x, y, 2.9); gv.fillStyle = T.metal(gv, x - 3, y - 3, 6, 6, T.ORO); gv.fill(); gv.strokeStyle = "rgba(60,35,0,.7)"; gv.lineWidth = 0.5; gv.stroke(); }
    T.disco(gv, cc, cc, 5); gv.fillStyle = T.metal(gv, cc - 5, cc - 5, 10, 10, T.ORO); gv.fill();
  }, { sombraAlfa: 0.6 });
  imagenes.volante = volante.img; imagenes.volante_s = volante.sombra;

  // ---------- jaula ----------
  const jaula = T.chica(132, (gj, cc) => {
    const acero = (x0, x1) => T.lineal(gj, x0, 0, x1, 0, [[0, "#ffffff"], [0.5, "#c3c8cd"], [1, "#6f767d"]]);
    T.aro(gj, cc, cc, 53, 57.6); gj.fillStyle = T.metal(gj, cc - 58, cc - 58, 116, 116, T.ACERO); gj.fill("evenodd");
    gj.strokeStyle = "rgba(255,255,255,.8)"; gj.lineWidth = 0.6; T.disco(gj, cc, cc, 57.3); gj.stroke();
    for (const k of [0, 120, 240]) T.girado(gj, k, () => {
      gj.beginPath(); gj.moveTo(cc - 4, cc - 6); gj.quadraticCurveTo(cc - 1.2, cc - 30, cc - 2.2, cc - 54); gj.lineTo(cc + 2.2, cc - 54); gj.quadraticCurveTo(cc + 1.2, cc - 30, cc + 4, cc - 6); gj.closePath();
      gj.fillStyle = acero(cc - 4, cc + 4); gj.fill(); gj.strokeStyle = "rgba(0,0,0,.35)"; gj.lineWidth = 0.5; gj.stroke();
      T.disco(gj, cc, cc - 55.3, 2.5); gj.fillStyle = "#24388f"; gj.fill(); gj.fillStyle = "#0a1038"; gj.fillRect(cc - 2.2, cc - 55.7, 4.4, 0.8);
    }, cc, cc);
    T.poligono(gj, [[cc, cc - 65], [cc - 3.4, cc - 58], [cc + 3.4, cc - 58]]); gj.fillStyle = "#2c47c0"; gj.fill(); // puntero de segundos
    // rueda de escape, a un costado
    const [ex, ey] = T.pol(29, 60, cc, cc); gj.fillStyle = T.metal(gj, ex - 9, ey - 9, 18, 18, T.ORO);
    gj.beginPath(); for (let i = 0; i < 15; i++) { const [x1, y1] = T.pol(9.4, i * 24, ex, ey), [x2, y2] = T.pol(6.2, i * 24 + 9, ex, ey), [x3, y3] = T.pol(6.2, i * 24 + 15, ex, ey); i ? gj.lineTo(x1, y1) : gj.moveTo(x1, y1); gj.lineTo(x2, y2); gj.lineTo(x3, y3); } gj.closePath(); gj.fill();
    T.disco(gj, ex, ey, 3.4); gj.globalCompositeOperation = "destination-out"; gj.fill(); gj.globalCompositeOperation = "source-over";
    T.disco(gj, ex, ey, 1.5); gj.fillStyle = "#d9244a"; gj.fill();
    T.disco(gj, cc, cc, 8.4); gj.fillStyle = T.metal(gj, cc - 8, cc - 8, 16, 16, T.ACERO); gj.fill(); gj.strokeStyle = "rgba(0,0,0,.4)"; gj.lineWidth = 0.5; gj.stroke();
  }, { sombraAlfa: 0.65, sombraBlur: 2 });
  imagenes.jaula = jaula.img; imagenes.jaula_s = jaula.sombra;

  const a = T.lienzo(); T.B.indicesAmb(T.g(a), { r: 180, largo: 26, ancho: 7, color: "#9a7f72" });
  imagenes.esfera_amb = a;
  imagenes.cristal = T.cristal(R, 0.05);

  const hora = T.B.dauphine(22, 108, 22, "rosa"), minuto = T.B.dauphine(17, 160, 24, "rosa");
  T.eje(T.g(minuto.img), 5, { paradas: T.B.ORO_ROSA, cx: minuto.w / 2, punto: false });
  // El volante va y viene tres veces por segundo (sin() trabaja en radianes: 2π × 3 ≈ 18,85).
  const xml = T.xml.soloActiva([T.xml.imagen("pozo", "pozo", { x: J.x - 67, y: J.y - 67, w: 134, h: 134 }),
    ...T.xml.giro("volante", "volante", J.x, J.y, 100, "sin([SECOND_MILLISECOND] * 18.85) * 110", { sombra: "volante_s", dx: 1, dy: 2 })], "pozo_g")
    + T.xml.vueltaPorMinuto("jaula_s", J.x, J.y, 132, { dx: 1, dy: 3, extra: apagar }) + T.xml.vueltaPorMinuto("jaula", J.x, J.y, 132, { extra: apagar })
    + T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.B.agujas(imagenes, { hora, minuto })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Torbellino", descripcion: "Esfera antracita con côtes de Genève y, a las 6, la jaula del tourbillon dando una vuelta por minuto con el volante latiendo adentro, bajo un puente pulido a espejo. Oro rosa.", estilo: "Analógica", acento: "#E2AB90" },
    tipo: "ANALOG", comentario: "Tourbillon: la jaula es un SecondHand con Sweep; el volante oscila con sin([SECOND_MILLISECOND]).",
    imagenes, xml,
  };
});
