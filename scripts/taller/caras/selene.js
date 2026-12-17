// Selene: esfera de aventurina (vidrio azul noche con chispas de cobre) y fase de luna a las 6. El disco de las dos
// lunas gira una vuelta cada 59 días por debajo de la esfera, que tiene la abertura recortada con sus dos "hombros".
// La luna entra por la derecha y sale por la izquierda: así se ve creciente y menguante desde el hemisferio sur.
T.cara("selene", () => {
  const C = T.C, imagenes = {}, R = 204;
  const M = { x: C, y: C + 98 }, RA = 62, HX = 40, RH = 28, RO = 34, RM = 21; // abertura, hombros, órbita y radio de la luna
  const abertura = (g, m = 0) => { // m: agranda (positivo) o achica el recorte
    const ra = RA + m, rh = RH - m, a = (ra * ra - rh * rh + HX * HX) / (2 * HX), h = Math.sqrt(ra * ra - a * a), t0 = Math.atan2(h, a), t1 = Math.atan2(-h, a - HX);
    g.beginPath(); g.arc(M.x, M.y, ra, Math.PI + t0, -t0, false);
    g.arc(M.x + HX, M.y - m, rh, t1, -Math.PI, true); g.lineTo(M.x - HX + rh, M.y - m);
    g.arc(M.x - HX, M.y - m, rh, 0, -Math.PI - t1, true); g.closePath();
  };

  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 207, 225, "acero");
  T.chaflan(g, R, 208, { invertido: true, paradas: [[0, "#fafbfb"], [0.5, "#8d949a"], [1, "#e8eaec"]] });

  // ---------- aventurina ----------
  const estrellas = (gg, cx, cy, r, cuantas, az, escala = 1) => {
    for (let i = 0; i < cuantas; i++) {
      const rr = Math.sqrt(az()) * r, an = az() * 360, [x, y] = T.pol(rr, an, cx, cy), brillo = az() * az(), t = az();
      gg.fillStyle = t < 0.55 ? `rgba(215,228,255,${0.25 + brillo * 0.75})` : t < 0.85 ? `rgba(255,214,150,${0.25 + brillo * 0.75})` : `rgba(160,190,255,${0.2 + brillo * 0.6})`;
      T.disco(gg, x, y, (0.28 + az() * az() * 0.9) * escala); gg.fill();
    }
  };
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = T.radial(g, C, C, R * 1.1, [[0, "#122458"], [0.55, "#0a1640"], [1, "#040921"]], C - 60, C - 70); g.fillRect(0, 0, 450, 450);
  const nube = T.B.ruido(23, [120, 50], [1, 0.5]), az = T.azar(77);
  for (let i = 0; i < 260; i++) { const x = az() * 450, y = az() * 450; g.fillStyle = `rgba(70,110,220,${nube(x, y) * 0.05})`; T.disco(g, x, y, 14 + az() * 30); g.fill(); }
  estrellas(g, C, C, R, 5200, az);
  for (let i = 0; i < 70; i++) { // las chispas que más brillan
    const [x, y] = T.pol(Math.sqrt(az()) * (R - 6), az() * 360), oro = az() < 0.4;
    g.save(); g.shadowColor = oro ? "rgba(255,200,120,.9)" : "rgba(170,200,255,.9)"; g.shadowBlur = 4; g.fillStyle = oro ? "#ffe6bd" : "#f4f8ff"; T.disco(g, x, y, 0.8 + az() * 0.7); g.fill(); g.restore();
  }
  g.fillStyle = T.radial(g, C, C, R, [[0, "rgba(0,0,0,0)"], [0.75, "rgba(0,0,0,0)"], [1, "rgba(0,0,10,.5)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });

  // ---------- impresiones e índices ----------
  for (let i = 0; i < 60; i++) { const [x, y] = T.pol(193, i * 6); T.disco(g, x, y, i % 5 ? 0.9 : 1.6); g.fillStyle = "#e9edf5"; g.fill(); }
  T.texto(g, "SELENE", C, 126, { fuente: "cormorant600", tam: 23, color: "#f3f5fa", espaciado: 6.5 });
  T.texto(g, "FASES DE LA LUNA", C, 146, { fuente: "inter500", tam: 6.4, color: "#dfe5f2", espaciado: 2.4 });
  T.texto(g, "HEMISFERIO SUR", C, M.y + 14, { fuente: "inter500", tam: 5.6, color: "#c5cde0", espaciado: 2.2 });
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    if (h === 6) return;
    if (h === 0) { T.apliqueFacetado(g, C - 8.5, C - 184, 7, 30); T.apliqueFacetado(g, C + 1.5, C - 184, 7, 30); }
    else T.apliqueFacetado(g, C - 3.2, C - 184, 6.4, h % 3 === 0 ? 30 : 24);
  });

  // ---------- la abertura de la luna ----------
  // marco de oro blanco, después el agujero, y dentro del agujero la sombra que la esfera tira sobre el disco
  abertura(g, 3); g.fillStyle = T.metal(g, M.x - RA, M.y - RA, 2 * RA, RA, T.ORO_BLANCO); g.fill();
  g.save(); g.globalCompositeOperation = "destination-out"; abertura(g, 0); g.fill(); g.restore();
  const s = T.lienzo(), gs = T.g(s);
  gs.fillStyle = "#000"; gs.fillRect(0, 0, 450, 450); gs.globalCompositeOperation = "destination-out"; abertura(gs, 0); gs.fill();
  const s2 = T.lienzo(), g2 = T.g(s2);
  g2.filter = "blur(4px)"; g2.globalAlpha = 0.8; g2.drawImage(s, 2.5, 4); g2.filter = "none"; g2.globalAlpha = 1;
  g2.globalCompositeOperation = "destination-in"; abertura(g2, 0); g2.fill();
  g.drawImage(s2, 0, 0);
  imagenes.esfera = c;

  // ---------- el disco de las lunas ----------
  const TAM = 134, disco = T.chica(TAM, (gd, cc) => {
    gd.save(); T.disco(gd, cc, cc, TAM / 2 - 1); gd.clip();
    gd.fillStyle = T.radial(gd, cc, cc, TAM / 2, [[0, "#16307a"], [1, "#0a1748"]]); gd.fillRect(0, 0, TAM, TAM);
    const azd = T.azar(5); estrellas(gd, cc, cc, TAM / 2, 240, azd, 1.25);
    for (const lado of [0, 180]) {
      const [x, y] = T.pol(RO, lado, cc, cc);
      gd.save(); gd.shadowColor = "rgba(255,230,170,.55)"; gd.shadowBlur = 7; T.disco(gd, x, y, RM); gd.fillStyle = "#e9cf86"; gd.fill(); gd.restore();
      T.disco(gd, x, y, RM); gd.fillStyle = T.radial(gd, x, y, RM * 1.25, [[0, "#fff7d6"], [0.55, "#f0d993"], [1, "#b98f3a"]], x - 7, y - 8); gd.fill();
      gd.save(); T.disco(gd, x, y, RM); gd.clip(); // mares y cráteres
      for (let i = 0; i < 16; i++) { const [mx, my] = T.pol(azd() * RM * 0.85, azd() * 360, x, y), mr = 1.5 + azd() * azd() * 7; T.disco(gd, mx, my, mr); gd.fillStyle = `rgba(150,110,40,${0.1 + azd() * 0.2})`; gd.fill(); gd.strokeStyle = "rgba(255,250,220,.25)"; gd.lineWidth = 0.5; gd.beginPath(); gd.arc(mx, my, mr, T.rad(20), T.rad(160)); gd.stroke(); }
      gd.restore();
    }
    gd.restore();
  });
  imagenes.luna = disco.img;
  // Luna llena (día 14,765 del mes lunar) arriba al centro; cada día avanza 360 / 59,06 grados, hacia la izquierda.
  const giro = "([MOON_PHASE_POSITION] - 14.765) * -6.0955";

  const a = T.lienzo(); T.B.indicesAmb(T.g(a), { r: 184, largo: 24, ancho: 6, color: "#7f8aa6", saltar: [6] });
  imagenes.esfera_amb = a;

  // ---------- agujas hoja ----------
  const hoja = (ancho, largo, cola) => T.aguja((gh) => {
    const forma = () => { gh.beginPath(); gh.moveTo(C, C - largo); gh.bezierCurveTo(C + ancho * 0.62, C - largo * 0.6, C + ancho * 0.66, C - largo * 0.26, C + 1.7, C - 8); gh.lineTo(C + 1.7, C + cola); gh.lineTo(C - 1.7, C + cola); gh.lineTo(C - 1.7, C - 8); gh.bezierCurveTo(C - ancho * 0.66, C - largo * 0.26, C - ancho * 0.62, C - largo * 0.6, C, C - largo); gh.closePath(); };
    forma(); gh.fillStyle = T.dosCaras(gh, "#ffffff", "#8b9299"); gh.fill();
    gh.save(); forma(); gh.clip(); gh.fillStyle = T.lineal(gh, 0, C - largo, 0, C + cola, [[0, "rgba(255,255,255,.3)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.25)"]]); gh.fillRect(0, 0, 450, 450); gh.restore();
    T.disco(gh, C, C, 6.4); gh.fillStyle = T.metal(gh, C - 6, C - 6, 12, 12, T.ORO_BLANCO); gh.fill();
  }, ancho, { sombraAlfa: 0.5 });
  imagenes.cristal = T.cristal(R, 0.05);
  const xml = T.xml.soloActiva([...T.xml.giro("luna", "luna", M.x, M.y, TAM, giro), T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.B.agujas(imagenes, { hora: hoja(19, 108, 20), minuto: hoja(15, 164, 22), segundo: T.B.segundero(178, "acero") })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Selene", descripcion: "Esfera de aventurina azul noche llena de chispas y fase de luna a las 6, vista como desde el hemisferio sur. Oro blanco y agujas hoja.", estilo: "Analógica", acento: "#3558C8" },
    tipo: "ANALOG", comentario: "Aventurina y fase de luna: el disco gira con [MOON_PHASE_POSITION] debajo de la esfera calada.",
    imagenes, xml,
  };
});
