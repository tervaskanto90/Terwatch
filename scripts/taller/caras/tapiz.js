// Tapiz: deportivo de lujo de los 70. Bisel octogonal cepillado con ocho tornillos hexagonales, esfera azul
// con el relieve de cuadraditos ("tapicería"), índices y agujas de bastón, fecha a las 3.
T.cara("tapiz", () => {
  const C = T.C, imagenes = {};
  const c = T.lienzo(), g = T.g(c);
  const octogono = (r) => T.poligono(g, Array.from({ length: 8 }, (_, i) => T.pol(r, 22.5 + i * 45)));

  // ---------- caja (lo que asoma detrás del bisel) ----------
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#b9bec3"], [0.5, "#7d848b"], [1, "#4f555b"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  const az = T.azar(8);
  for (let y = 0; y < 450; y += 0.7) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.12})` : `rgba(0,0,0,${az() * 0.14})`; g.lineWidth = 0.7; g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); }
  g.restore();

  // ---------- bisel octogonal ----------
  T.conSombra(g, () => { octogono(222); g.fillStyle = "#000"; g.fill(); }, { blur: 7, dx: 2, dy: 4, color: "rgba(0,0,0,.8)" });
  octogono(222); g.fillStyle = T.lineal(g, 30, 30, 420, 420, [[0, "#ffffff"], [0.3, "#c5cacf"], [0.55, "#7c838a"], [0.8, "#e2e5e8"], [1, "#6a7178"]]); g.fill(); // canto pulido
  octogono(216); g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#d9dde0"], [0.5, "#b3b9be"], [1, "#8f969c"]]); g.fill();
  // cepillado vertical de la cara de arriba
  g.save(); octogono(216); g.clip();
  for (let x = 0; x < 450; x += 0.6) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.2})` : `rgba(0,0,0,${az() * 0.2})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 450); g.stroke(); }
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.22)"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.28)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // tornillos hexagonales de oro blanco, con la ranura siguiendo el círculo
  for (let i = 0; i < 8; i++) {
    const ang = 22.5 + i * 45, [x, y] = T.pol(193, ang);
    const hex = (r) => T.poligono(g, Array.from({ length: 6 }, (_, k) => T.pol(r, ang + k * 60, x, y)));
    g.save(); hex(10.6); g.fillStyle = "rgba(0,0,0,.55)"; g.fill(); g.restore(); // el alojamiento
    hex(9.4); g.fillStyle = T.metal(g, x - 9, y - 9, 18, 18, T.ORO_BLANCO); g.fill();
    hex(7.6); g.fillStyle = T.metal(g, x + 8, y + 8, -16, -16, [[0, "#f4f5f6"], [0.5, "#c3c8cc"], [1, "#9aa1a7"]]); g.fill();
    T.girado(g, ang + 90, () => { g.fillStyle = "#2a2d30"; g.fillRect(x - 0.9, y - 8.6, 1.8, 17.2); g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(x + 0.9, y - 8.6, 0.6, 17.2); }, x, y);
  }
  // bisel interior pulido que baja hacia la esfera
  T.chaflan(g, 166, 172, { invertido: true });
  T.chaflan(g, 164.5, 166.5);

  // ---------- esfera ----------
  const R = 165;
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = "#0b1d3f"; g.fillRect(0, 0, 450, 450);
  // tapicería: pirámides truncadas en una grilla, separadas por surcos
  const paso = 12.5, ini = C - paso * 14 - paso / 2;
  for (let iy = 0; iy < 29; iy++) for (let ix = 0; ix < 29; ix++) {
    const x = ini + ix * paso, y = ini + iy * paso, m = 1.1, s = paso - 2 * m, b = 2.6;
    if (Math.hypot(x + paso / 2 - C, y + paso / 2 - C) > R + paso) continue;
    const X = x + m, Y = y + m;
    g.fillStyle = "#3f66ad"; T.poligono(g, [[X, Y], [X + s, Y], [X + s - b, Y + b], [X + b, Y + b]]); g.fill();           // cara de arriba (luz)
    g.fillStyle = "#3158a0"; T.poligono(g, [[X, Y], [X + b, Y + b], [X + b, Y + s - b], [X, Y + s]]); g.fill();           // izquierda
    g.fillStyle = "#11295a"; T.poligono(g, [[X + s, Y], [X + s, Y + s], [X + s - b, Y + s - b], [X + s - b, Y + b]]); g.fill(); // derecha (sombra)
    g.fillStyle = "#0d2250"; T.poligono(g, [[X, Y + s], [X + b, Y + s - b], [X + s - b, Y + s - b], [X + s, Y + s]]); g.fill(); // abajo
    g.fillStyle = "#21468c"; g.fillRect(X + b, Y + b, s - 2 * b, s - 2 * b);                                              // la meseta
  }
  // brillo general: el azul se aclara arriba a la izquierda y se va a negro abajo a la derecha
  g.fillStyle = T.lineal(g, 70, 60, 380, 400, [[0, "rgba(120,170,255,.26)"], [0.45, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.5)"]]); g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.radial(g, C, C, R, [[0, "rgba(0,0,0,0)"], [0.75, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.35)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // aro liso de la minutería
  g.save(); T.aro(g, C, C, 152, R); g.fillStyle = "#0e2452"; g.fill("evenodd");
  T.aro(g, C, C, 152, R); g.clip("evenodd"); g.fillStyle = T.lineal(g, 70, 60, 380, 400, [[0, "rgba(120,170,255,.2)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.4)"]]); g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 1; T.disco(g, C, C, 151.5); g.stroke();
  for (let i = 0; i < 60; i++) if (i % 5) T.girado(g, i * 6, () => { g.fillStyle = "#eef2f8"; g.fillRect(C - 0.6, C - 162, 1.2, 6); });
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });

  // textos (sobre una plaquita lisa, como en el original)
  T.caja(g, C - 46, 122, 92, 30, 2); g.fillStyle = "#132c63"; g.fill();
  T.texto(g, "TAPIZ", C, 132, { fuente: "jost400", tam: 15, color: "#f3f5f9", espaciado: 4.5 });
  T.texto(g, "AUTOMÁTICO", C, 146, { fuente: "inter500", tam: 6.4, color: "#dfe5f0", espaciado: 1.8 });

  // índices de bastón aplicados
  const baston = (h) => T.girado(g, h * 30, () => {
    if (h === 0) { T.apliqueBarra(g, C - 9.5, C - 150, 8, 32, { marco: 1.8 }, 1.5); T.apliqueBarra(g, C + 1.5, C - 150, 8, 32, { marco: 1.8 }, 1.5); }
    else T.apliqueBarra(g, C - 4.5, C - 150, 9, 32, { marco: 1.9 }, 1.5);
  });
  for (let h = 0; h < 12; h++) if (h !== 3) baston(h);
  // fecha
  T.ventana(g, 339, 212, 34, 26, { fondo: "#12295c", grosor: 2.2 });
  T.grano(c, 2.2, 31);
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => {
    ga.strokeStyle = "#7f8ba0"; ga.lineWidth = 1.4;
    if (h === 0) { ga.strokeRect(C - 9, C - 149, 7, 30); ga.strokeRect(C + 2, C - 149, 7, 30); } else ga.strokeRect(C - 4, C - 149, 8, 30);
  });
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const mano = (ancho, largo) => T.aguja((g2) => {
    const x = C - ancho / 2;
    T.caja(g2, x, C - largo, ancho, largo + 16, ancho / 2); g2.fillStyle = T.lineal(g2, x, 0, x + ancho, 0, [[0, "#ffffff"], [0.45, "#cfd4d8"], [0.55, "#8b9299"], [1, "#5d646b"]]); g2.fill();
    T.caja(g2, x + 2.3, C - largo + 4, ancho - 4.6, largo - 34, (ancho - 4.6) / 2); g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C, [[0, "#fbfcf7"], [1, "#dfe5d8"]]); g2.fill();
    g2.strokeStyle = "rgba(0,0,0,.3)"; g2.lineWidth = 0.8; g2.stroke();
  }, ancho);
  const hora = mano(11, 98), minuto = mano(9.5, 142);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.lineal(g2, C - 2, 0, C + 2, 0, [[0, "#ffffff"], [1, "#9aa1a8"]]);
    g2.fillRect(C - 0.8, C - 156, 1.6, 196);
    T.caja(g2, C - 2.4, C + 22, 4.8, 22, 2); g2.fill();
    T.eje(g2, 6.5);
  }, 14, { sombraAlfa: 0.5 });

  const apagar = T.xml.ambiente("alpha", 0);
  const fecha = T.xml.texto("fecha", 339, 212, 34, 26, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 19, color: "#F2F5FA" });
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), fecha])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.juegoDeAgujas(imagenes, { hora, minuto }, { extra: "" })
    + T.xml.agujas([{ tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;
  imagenes.cristal = T.cristal(165, 0.06);
  return {
    ficha: { nombre: "Tapiz", descripcion: "Deportivo de lujo de los 70: bisel octogonal cepillado con ocho tornillos, esfera azul con relieve de cuadraditos, bastones aplicados y fecha.", estilo: "Analógica", acento: "#3F66AD" },
    tipo: "ANALOG", comentario: "Bisel octogonal y esfera de tapicería azul.",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
    fuentes: { numeros: { archivo: "inter600.ttf", texto: "0123456789" } },
  };
});
