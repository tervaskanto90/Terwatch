// Portilla: deportivo de lujo de los 70 con forma de ojo de buey. Bisel octogonal de esquinas redondeadas, cepillado
// en vertical y con el canto pulido, las dos "orejas" a los costados y esfera azul con estrías horizontales en relieve
// que se va a negro hacia abajo.
T.cara("portilla", () => {
  const C = T.C, imagenes = {};
  const c = T.lienzo(), g = T.g(c), az = T.azar(14);
  // Octógono de lados planos arriba, abajo y a los costados, con las esquinas redondeadas.
  const octo = (ctx, rc, radio) => {
    const v = Array.from({ length: 8 }, (_, i) => T.pol(rc, 22.5 + i * 45));
    ctx.beginPath(); ctx.moveTo((v[7][0] + v[0][0]) / 2, (v[7][1] + v[0][1]) / 2);
    for (let i = 0; i < 8; i++) { const a = v[i], b = v[(i + 1) % 8]; ctx.arcTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, radio); }
    ctx.closePath();
  };
  const cepillar = (dir, fuerza = 0.2) => { // rayitas finas: "v" verticales, "h" horizontales
    for (let t = 0; t < 450; t += 0.6) {
      g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * fuerza})` : `rgba(0,0,0,${az() * fuerza})`; g.lineWidth = 0.6;
      g.beginPath(); if (dir === "v") { g.moveTo(t, 0); g.lineTo(t, 450); } else { g.moveTo(0, t); g.lineTo(450, t); } g.stroke();
    }
  };

  // ---------- caja y orejas ----------
  T.disco(g, C, C, 225); g.fillStyle = "#050506"; g.fill();
  for (const k of [-1, 1]) {
    const x = k < 0 ? -6 : 412, w = 44, y = 150, h = 150;
    T.caja(g, x, y, w, h, 12); g.fillStyle = T.lineal(g, 0, y, 0, y + h, [[0, "#f2f4f5"], [0.08, "#c9ced2"], [0.5, "#9aa1a7"], [0.92, "#6b7278"], [1, "#3e4348"]]); g.fill();
    g.save(); T.caja(g, x, y, w, h, 12); g.clip(); cepillar("h", 0.22); g.restore();
    g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x + 6, y + 1); g.lineTo(x + w - 6, y + 1); g.stroke();
    g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + 6, y + h - 0.6); g.lineTo(x + w - 6, y + h - 0.6); g.stroke();
  }

  // ---------- bisel ----------
  T.conSombra(g, () => { octo(g, 223, 120); g.fillStyle = "#000"; g.fill(); }, { blur: 8, dx: 2, dy: 4, color: "rgba(0,0,0,.85)" });
  octo(g, 223, 120); g.fillStyle = T.lineal(g, 30, 30, 420, 420, [[0, "#ffffff"], [0.28, "#c5cacf"], [0.52, "#70777e"], [0.78, "#e4e7ea"], [1, "#5f666d"]]); g.fill(); // canto pulido
  octo(g, 216.5, 114); g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#dfe2e5"], [0.5, "#b7bdc2"], [1, "#8d949a"]]); g.fill();
  g.save(); octo(g, 216.5, 114); g.clip(); cepillar("v", 0.22);
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.24)"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.3)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // pendiente interior pulida
  octo(g, 181, 81); g.fillStyle = T.lineal(g, 60, 60, 390, 390, [[0, "#5d646b"], [0.3, "#b9bfc4"], [0.5, "#f4f5f6"], [0.75, "#8a9197"], [1, "#ffffff"]]); g.fill();
  octo(g, 176.5, 77); g.fillStyle = "#0a0f1c"; g.fill();

  // ---------- esfera ----------
  const RC = 175, RR = 76; // octógono de la esfera
  g.save(); octo(g, RC, RR); g.clip();
  g.fillStyle = T.lineal(g, 0, 60, 0, 390, [[0, "#3f77c2"], [0.35, "#255392"], [0.7, "#0f274c"], [1, "#04080f"]]); g.fillRect(0, 0, 450, 450);
  // estrías horizontales: cada una con la cara de arriba iluminada y la de abajo en sombra
  const paso = 12.5;
  for (let y = 62; y < 392; y += paso) {
    g.fillStyle = T.lineal(g, 0, y, 0, y + paso, [[0, "rgba(255,255,255,.26)"], [0.18, "rgba(255,255,255,.10)"], [0.55, "rgba(0,0,0,0)"], [0.86, "rgba(0,0,0,.30)"], [1, "rgba(0,0,0,.62)"]]);
    g.fillRect(0, y, 450, paso);
    g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(0, y, 450, 0.8);
  }
  // el azul vive en el centro; hacia los bordes se oscurece
  g.fillStyle = T.radial(g, C, C - 30, 210, [[0, "rgba(90,150,240,.20)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.55)"]]); g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.lineal(g, 70, 60, 380, 400, [[0, "rgba(150,195,255,.16)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.3)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  g.save(); octo(g, RC, RR); g.clip();
  g.shadowColor = "rgba(0,0,0,.9)"; g.shadowBlur = 9; g.shadowOffsetX = 3; g.shadowOffsetY = 4; g.lineWidth = 6; g.strokeStyle = "#000"; octo(g, RC + 4, RR + 2); g.stroke();
  g.restore();

  // minutería: puntitos blancos
  for (let i = 0; i < 60; i++) if (i % 5) { const [x, y] = T.pol(150, i * 6); T.disco(g, x, y, 1.05); g.fillStyle = "#eef2f8"; g.fill(); }
  // textos
  T.texto(g, "PORTILLA", C, 140, { fuente: "jost400", tam: 14, color: "#f3f5f9", espaciado: 5 });
  T.texto(g, "AUTOMÁTICO", C, 155, { fuente: "inter500", tam: 6.2, color: "#dfe5f0", espaciado: 2 });

  // índices: bastones redondeados aplicados
  for (let h = 0; h < 12; h++) {
    if (h === 3) continue;
    T.girado(g, h * 30, () => {
      if (h === 0) { T.apliqueBarra(g, C - 10, C - 152, 8.5, 30, { marco: 1.9 }, 4); T.apliqueBarra(g, C + 1.5, C - 152, 8.5, 30, { marco: 1.9 }, 4); }
      else T.apliqueBarra(g, C - 5, C - 152, 10, h % 3 === 0 ? 30 : 26, { marco: 2 }, 5);
    });
  }
  // fecha
  T.ventana(g, 340, 212, 36, 26, { fondo: "#f7f6f1", grosor: 2.4 });
  T.grano(c, 2, 51);
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => {
    ga.strokeStyle = "#7f8ba0"; ga.lineWidth = 1.4;
    if (h === 0) { ga.beginPath(); ga.roundRect(C - 9.5, C - 151, 7.5, 28, 3.5); ga.stroke(); ga.beginPath(); ga.roundRect(C + 2, C - 151, 7.5, 28, 3.5); ga.stroke(); }
    else { ga.beginPath(); ga.roundRect(C - 4.5, C - 151, 9, 24, 4.5); ga.stroke(); }
  });
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  const mano = (ancho, largo) => T.aguja((g2) => {
    const x = C - ancho / 2;
    T.caja(g2, x, C - largo, ancho, largo + 16, ancho / 2); g2.fillStyle = T.lineal(g2, x, 0, x + ancho, 0, [[0, "#ffffff"], [0.45, "#cfd4d8"], [0.55, "#8b9299"], [1, "#5d646b"]]); g2.fill();
    T.caja(g2, x + 2.4, C - largo + 4, ancho - 4.8, largo - 34, (ancho - 4.8) / 2); g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C, [[0, "#fbfcf7"], [1, "#dfe5d8"]]); g2.fill();
    g2.strokeStyle = "rgba(0,0,0,.3)"; g2.lineWidth = 0.8; g2.stroke();
  }, ancho);
  const hora = mano(12, 96), minuto = mano(10, 140);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = T.lineal(g2, C - 2, 0, C + 2, 0, [[0, "#ffffff"], [1, "#9aa1a8"]]);
    g2.fillRect(C - 0.8, C - 152, 1.6, 190);
    T.caja(g2, C - 2.4, C + 20, 4.8, 22, 2); g2.fill();
    T.eje(g2, 6.5);
  }, 14, { sombraAlfa: 0.5 });
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;

  const apagar = T.xml.ambiente("alpha", 0);
  const fecha = T.xml.texto("fecha", 340, 212, 36, 26, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 19, color: "#15171A" });
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), fecha])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.juegoDeAgujas(imagenes, { hora, minuto })
    + T.xml.agujas([{ tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  // cristal recortado a la forma de la esfera
  const v = T.cristal(170, 0.06), gv = T.g(v);
  gv.globalCompositeOperation = "destination-in"; octo(gv, RC, RR); gv.fill();
  imagenes.cristal = v;
  return {
    ficha: { nombre: "Portilla", descripcion: "Deportivo de lujo de los 70 con forma de ojo de buey: bisel octogonal redondeado, orejas a los costados y esfera azul con estrías en relieve que se va a negro.", estilo: "Analógica", acento: "#3F77C2" },
    tipo: "ANALOG", comentario: "Ojo de buey: bisel octogonal redondeado y esfera azul con estrías horizontales.",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
    fuentes: { numeros: { archivo: "inter600.ttf", texto: "0123456789" } },
  };
});
