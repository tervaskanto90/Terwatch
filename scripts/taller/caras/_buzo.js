// Pieza compartida: reloj de buceo de acero (bisel de cerámica, esfera negra brillante, índices aplicados con marco
// de oro blanco, aguja de horas con círculo partido en tres, fecha a las 3 con lupa). La usan Submarino y Bicolor.
T.buzo = ({ marca, lineas, pie, bisel, gmt = false, acento = "#c8102e" }) => {
  const C = T.C, imagenes = {};
  const platino = (g, x, y, w, h) => T.lineal(g, x, y, x + w, y + h, [[0, "#f4f6f7"], [0.5, "#c5cacf"], [1, "#9ba1a7"]]);

  // ---------- esfera + bisel ----------
  const c = T.lienzo(), g = T.g(c);
  // canto dentado
  T.cepilladoCircular(g, 216, 225, { base: "#a9afb5", lineas: 10 });
  for (let i = 0; i < 120; i++) T.girado(g, i * 3, () => { g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(C - 1.1, 0, 2.2, 8.5); g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(C + 1.1, 0, 0.9, 8.5); });
  // inserto de cerámica
  bisel.fondo(g);
  g.save(); T.aro(g, C, C, 187, 217); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -50, [[0, "rgba(255,255,255,.22)"], [0.07, "rgba(255,255,255,.04)"], [0.25, "rgba(0,0,0,.25)"], [0.45, "rgba(255,255,255,.03)"],
    [0.5, "rgba(255,255,255,.13)"], [0.55, "rgba(255,255,255,.03)"], [0.75, "rgba(0,0,0,.3)"], [0.93, "rgba(255,255,255,.04)"], [1, "rgba(255,255,255,.22)"]]);
  g.fillRect(0, 0, 450, 450);
  g.restore();
  // grabados del bisel (hundidos: borde oscuro arriba-izquierda y relleno de platino)
  const grabado = (fn) => { g.save(); g.translate(-0.8, -0.9); g.fillStyle = "rgba(0,0,0,.75)"; fn(true); g.restore(); fn(false); };
  bisel.marcas(g, grabado, platino);
  // chaflán pulido, realce (el aro inclinado entre bisel y esfera) y esfera
  T.chaflan(g, 184, 187.5);
  g.save(); T.aro(g, C, C, 176, 184); g.fillStyle = T.lineal(g, 60, 60, 390, 390, [[0, "#3b3e42"], [0.5, "#17181a"], [1, "#52565b"]]); g.fill("evenodd"); g.restore();
  T.disco(g, C, C, 176.5); g.fillStyle = T.radial(g, C, C, 190, [[0, "#2b2d31"], [0.45, "#101113"], [1, "#030304"]], C - 70, C - 80); g.fill();
  // sombra del realce sobre la esfera
  T.hundido(g, () => T.disco(g, C, C, 176.5), { prof: 4, cx: C, cy: C, r: 176.5 });
  // minutería
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = "#ecebe6"; if (i % 5) g.fillRect(C - 0.7, C - 173, 1.4, 7); else g.fillRect(C - 1.3, C - 173, 2.6, 9); });
  // índices aplicados
  for (let h = 0; h < 12; h++) {
    if (h === 3) continue;
    if (h === 0) {
      const tri = (m) => T.poligono(g, [[C - 16 + m * 1.7, C - 162 + m], [C + 16 - m * 1.7, C - 162 + m], [C, C - 127 - m * 1.9]]);
      T.aplique(g, tri, [C - 16, C - 162, 32, 35]);
    } else if (h % 3 === 0) T.girado(g, h * 30, () => T.apliqueBarra(g, C - 6.5, C - 162, 13, 33, {}, 1.5));
    else { const [x, y] = T.pol(146, h * 30); T.apliqueCirculo(g, x, y, 12.5); }
  }
  // ventana de fecha
  T.ventana(g, 334, 211, 37, 28, { fondo: "#f6f4ec" });
  // textos
  const blanco = "#ecebe6";
  T.texto(g, marca, C, 122, { fuente: "barlow600", tam: 15.5, color: blanco, espaciado: 3.2 });
  lineas.forEach((l, i) => T.texto(g, l, C, 139 + i * 11, { fuente: "barlow500", tam: 8.6, color: blanco, espaciado: 1.6 }));
  pie.forEach((l, i) => T.texto(g, l.t, C, 292 + i * 12, { fuente: "barlow500", tam: l.tam || 9, color: l.color || blanco, espaciado: 1.5 }));
  T.grano(c, 2.2, 11);
  imagenes.esfera = c;

  // ---------- ambiente: sólo lo que brilla ----------
  const a = T.lienzo(), ga = T.g(a), lumeA = "#93a89d";
  ga.fillStyle = lumeA;
  for (let h = 0; h < 12; h++) {
    if (h === 0) { T.poligono(ga, [[C - 13, C - 160], [C + 13, C - 160], [C, C - 132]]); ga.fill(); }
    else if (h % 3 === 0) T.girado(ga, h * 30, () => ga.fillRect(C - 4.5, C - 160, 9, 29));
    else { const [x, y] = T.pol(146, h * 30); T.disco(ga, x, y, 9); ga.fill(); }
  }
  for (let i = 0; i < 60; i++) if (i % 5) T.girado(ga, i * 6, () => { ga.fillStyle = "#4c544f"; ga.fillRect(C - 0.6, C - 173, 1.2, 6); });
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const lume = (g2, y0, y1) => T.lineal(g2, 0, y0, 0, y1, [[0, "#fbfcf7"], [1, "#e3e8dc"]]);
  const marcoH = (g2) => T.dosCaras(g2, "#f3f5f6", "#a4abb1");
  const hora = T.aguja((g2) => {
    g2.fillStyle = marcoH(g2);
    g2.beginPath(); g2.roundRect(C - 6.5, C - 58, 13, 76, 2.5); g2.fill();
    T.disco(g2, C, C - 73, 17); g2.fill();
    T.poligono(g2, [[C - 6.5, C - 87], [C + 6.5, C - 87], [C, C - 112]]); g2.fill();
    T.disco(g2, C, C, 10); g2.fill();
    // lume: vástago, círculo partido en tres y punta
    g2.fillStyle = lume(g2, C - 105, C - 10);
    g2.beginPath(); g2.roundRect(C - 3.6, C - 53, 7.2, 36, 1.2); g2.fill();
    g2.save(); T.disco(g2, C, C - 73, 13.4); g2.clip(); g2.fillRect(C - 20, C - 95, 40, 44);
    g2.strokeStyle = "#b9bfc5"; g2.lineWidth = 2.6;
    for (const ang of [0, 120, 240]) { const [x, y] = T.pol(15, ang, C, C - 73); g2.beginPath(); g2.moveTo(C, C - 73); g2.lineTo(x, y); g2.stroke(); }
    g2.restore();
    T.poligono(g2, [[C - 3.4, C - 90.5], [C + 3.4, C - 90.5], [C, C - 104]]); g2.fill();
  }, 36);
  const minuto = T.aguja((g2) => {
    g2.fillStyle = marcoH(g2);
    T.poligono(g2, [[C - 6.2, C + 18], [C - 6.2, C - 140], [C, C - 167], [C + 6.2, C - 140], [C + 6.2, C + 18]]); g2.fill();
    T.disco(g2, C, C, 8.5); g2.fill();
    g2.fillStyle = lume(g2, C - 160, C - 20);
    T.poligono(g2, [[C - 3.5, C - 24], [C - 3.5, C - 138], [C, C - 155], [C + 3.5, C - 138], [C + 3.5, C - 24]]); g2.fill();
  }, 14);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = marcoH(g2);
    g2.fillRect(C - 1, C - 171, 2, 216); g2.beginPath(); g2.roundRect(C - 2.4, C + 18, 4.8, 32, 2.4); g2.fill();
    T.disco(g2, C, C - 118, 8); g2.fill(); T.disco(g2, C, C - 118, 5.6); g2.fillStyle = "#f7f9f3"; g2.fill();
    T.disco(g2, C, C, 5.5); g2.fillStyle = marcoH(g2); g2.fill();
  }, 18, { sombraBlur: 3.5, sombraAlfa: 0.5 });

  let xml = "";
  const partes = [T.xml.imagen("esfera", "esfera")];
  // la fecha va entre la esfera y las agujas
  partes.push(T.xml.texto("fecha", 334, 211, 37, 28, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 22, color: "#101010" }));
  xml += T.xml.soloActiva(partes) + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")]);

  if (gmt) {
    // cuarta aguja: da una vuelta por día y se lee en el bisel de 24 horas
    const cuarta = T.aguja((g2) => {
      g2.fillStyle = T.dosCaras(g2, "#e2283f", "#a80f26");
      g2.fillRect(C - 1.3, C - 150, 2.6, 150);
      T.poligono(g2, [[C - 10, C - 150], [C + 10, C - 150], [C, C - 174]]); g2.fill();
      g2.fillStyle = "#f7f9f3"; T.poligono(g2, [[C - 5.5, C - 153], [C + 5.5, C - 153], [C, C - 167]]); g2.fill();
      T.disco(g2, C, C, 6.5); g2.fillStyle = T.dosCaras(g2, "#f3f5f6", "#a4abb1"); g2.fill();
    }, 22);
    imagenes.gmt = cuarta.img; imagenes.gmt_s = cuarta.sombra;
    const giro = T.xml.transform("angle", "[HOUR_0_23_MINUTE] * 15");
    xml += T.xml.soloActiva([T.xml.imagen("gmt_s", "gmt_s", { x: cuarta.x + 1, y: 2, w: cuarta.w, h: 450, extra: giro, pivotX: 0.5, pivotY: 0.5 })], "sombra_gmt")
      + T.xml.imagen("gmt", "gmt", { x: cuarta.x, y: 0, w: cuarta.w, h: 450, extra: giro + T.xml.ambiente("alpha", 150), pivotX: 0.5, pivotY: 0.5 });
  }

  // sombras y segundero sólo con la pantalla prendida
  imagenes.hora = hora.img; imagenes.hora_s = hora.sombra; imagenes.minuto = minuto.img; imagenes.minuto_s = minuto.sombra;
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;
  const apagar = T.xml.ambiente("alpha", 0);
  xml += T.xml.agujas([
    { tipo: "Hour", recurso: "hora_s", a: hora, dx: 2, dy: 3, extra: apagar }, { tipo: "Hour", recurso: "hora", a: hora },
    { tipo: "Minute", recurso: "minuto_s", a: minuto, dx: 3, dy: 5, extra: apagar }, { tipo: "Minute", recurso: "minuto", a: minuto },
    { tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar },
  ]);

  // cristal: brillo suave y lupa sobre la fecha
  const cr = T.cristal(225, 0.06), gc = T.g(cr);
  gc.save(); T.caja(gc, 326, 203, 53, 44, 9); gc.clip();
  gc.fillStyle = T.radial(gc, 352, 225, 34, [[0, "rgba(255,255,255,0)"], [0.75, "rgba(255,255,255,.05)"], [1, "rgba(255,255,255,.26)"]]); gc.fillRect(320, 195, 70, 60);
  gc.fillStyle = T.lineal(gc, 326, 203, 350, 247, [[0, "rgba(255,255,255,.28)"], [0.35, "rgba(255,255,255,0)"]]); gc.fillRect(320, 195, 70, 60);
  gc.restore();
  gc.strokeStyle = "rgba(255,255,255,.22)"; gc.lineWidth = 1; T.caja(gc, 326.5, 203.5, 52, 43, 9); gc.stroke();
  imagenes.cristal = cr;
  xml += T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");

  return { imagenes, xml, fuentes: { numeros: { archivo: "barlow600.ttf", texto: "0123456789" } } };
};

// Números del bisel, parados sobre el radio (la base hacia el centro).
T.buzoNumero = (g, s, grados, r, { fuente = "barlowcond600", tam = 27, relleno }) => {
  T.girado(g, grados, () => { g.save(); g.font = `${tam}px "${fuente}"`; g.textAlign = "center"; g.textBaseline = "middle"; g.letterSpacing = "0.5px"; g.fillStyle = relleno; g.fillText(s, T.C + 0.25, T.C - r + 1); g.restore(); });
};
