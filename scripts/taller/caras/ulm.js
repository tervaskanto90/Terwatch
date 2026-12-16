// Ulm: funcionalismo alemán de los 70. Negro mate, números blancos chicos, agujas blancas y el segundero amarillo.
// Menos, pero mejor.
T.cara("ulm", () => {
  const C = T.C, imagenes = {}, R = 204, blanco = "#f2f2ef";

  const impresion = (g, color, ambiente) => {
    for (let i = 0; i < 60; i++) {
      if (ambiente && i % 5) continue;
      T.girado(g, i * 6, () => { g.fillStyle = color; if (i % 5) g.fillRect(C - 0.6, C - 194, 1.2, 9); else g.fillRect(C - 1.3, C - 194, 2.6, 15); });
    }
    for (let h = 1; h <= 12; h++) {
      if (h === 3) continue;
      const [x, y] = T.pol(150, h * 30); T.texto(g, String(h), x, y + 1, { fuente: "inter500", tam: 25, color });
    }
    if (ambiente) return;
    // minutos chicos por fuera de los números, como en los relojes de mesa de la marca
    T.texto(g, "ulm", C, 158, { fuente: "inter600", tam: 15, color, espaciado: 0.6 });
    T.texto(g, "cuarzo", C, 302, { fuente: "inter500", tam: 8.5, color: "#b5b5b0", espaciado: 1.2 });
  };

  const c = T.lienzo(), g = T.g(c);
  // caja negra mate con un filo apenas brillante
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#3a3a3c"], [0.5, "#1b1b1c"], [1, "#0c0c0d"]]); g.fill();
  g.strokeStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.35)"], [0.5, "rgba(255,255,255,.03)"], [1, "rgba(255,255,255,.12)"]]); g.lineWidth = 1.2; T.disco(g, C, C, R + 1); g.stroke();
  T.disco(g, C, C, R); g.fillStyle = T.radial(g, C, C, R * 1.2, [[0, "#1c1c1d"], [0.7, "#131314"], [1, "#0b0b0c"]], C - 60, C - 70); g.fill();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 5, cx: C, cy: C, r: R });
  impresion(g, blanco, false);
  // fecha: ventana hundida, número blanco
  T.hundido(g, (m = 0) => T.caja(g, 355 - m, 211 - m, 34 + 2 * m, 28 + 2 * m, 2), { fondo: "#060606", prof: 2 });
  g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(355, 239.4); g.lineTo(389.4, 239.4); g.lineTo(389.4, 211); g.stroke();
  T.grano(c, 3.4, 44);
  imagenes.esfera = c;

  const a = T.lienzo(); impresion(T.g(a), "#85868a", true);
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const mate = (g2, w) => T.lineal(g2, C - w / 2, 0, C + w / 2, 0, [[0, "#ffffff"], [0.6, "#f0f0ec"], [1, "#c9c9c4"]]);
  const baston = (ancho, largo, cola) => T.aguja((g2) => {
    T.caja(g2, C - ancho / 2, C - largo, ancho, largo + cola, ancho / 2); g2.fillStyle = mate(g2, ancho); g2.fill();
  }, ancho, { sombraAlfa: 0.7 });
  const hora = baston(9, 100, 22), minuto = baston(6.5, 158, 24);
  const amarillo = (g2) => T.lineal(g2, C - 8, 0, C + 8, 0, [[0, "#ffe04a"], [0.5, "#f2c200"], [1, "#b98f00"]]);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = amarillo(g2);
    g2.fillRect(C - 1, C - 172, 2, 222);
    T.caja(g2, C - 2.6, C + 26, 5.2, 28, 2.6); g2.fill();
    T.disco(g2, C, C, 8.5); g2.fill();
    T.disco(g2, C, C, 2); g2.fillStyle = "rgba(0,0,0,.45)"; g2.fill();
  }, 20, { sombraAlfa: 0.7 });
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;

  const apagar = T.xml.ambiente("alpha", 0);
  const fecha = T.xml.texto("fecha", 355, 211, 34, 28, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 20, color: "#F2F2EF" });
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), fecha])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.juegoDeAgujas(imagenes, { hora, minuto })
    + T.xml.agujas([{ tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  imagenes.cristal = T.cristal(R, 0.05);
  return {
    ficha: { nombre: "Ulm", descripcion: "Funcionalismo alemán: negro mate, números blancos, agujas blancas y el segundero amarillo. Menos, pero mejor.", estilo: "Analógica", acento: "#F2C200" },
    tipo: "ANALOG", comentario: "Minimalista negro mate con segundero amarillo y fecha.",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
    fuentes: { numeros: { archivo: "inter500.ttf", texto: "0123456789" } },
  };
});
