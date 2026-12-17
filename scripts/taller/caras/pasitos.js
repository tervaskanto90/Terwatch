// Pasitos: una pantalla de bolsa donde lo que cotiza son tus pasos. Si vas bien, gráfico verde y "PASITOS"; si no,
// rojo y "NO PASITOS". La hora es el precio, la cinta de cotizaciones corre abajo y el precio actual sigue tus pasos.
T.cara("pasitos", () => {
  const C = T.C, imagenes = {};
  const VERDE = "#22E07E", ROJO = "#FF4A5E", G = { x: 62, y: 172, w: 300, h: 150 };   // el gráfico

  // ---------- pantalla ----------
  const c = T.lienzo(), g = T.g(c);
  g.save(); T.disco(g, C, C, 225); g.clip();
  g.fillStyle = T.radial(g, C, 200, 300, [[0, "#111c26"], [0.7, "#0a1118"], [1, "#05080c"]]); g.fillRect(0, 0, 450, 450);
  // grilla del gráfico
  g.strokeStyle = "rgba(120,170,200,.10)"; g.lineWidth = 1;
  for (let x = G.x; x <= G.x + G.w + 1; x += 30) { g.beginPath(); g.moveTo(x + 0.5, G.y); g.lineTo(x + 0.5, G.y + G.h); g.stroke(); }
  for (let k = 0; k <= 4; k++) { const y = G.y + (G.h * k) / 4; g.strokeStyle = k === 2 ? "rgba(120,170,200,.22)" : "rgba(120,170,200,.10)"; g.beginPath(); g.moveTo(G.x, y + 0.5); g.lineTo(G.x + G.w, y + 0.5); g.stroke();
    T.texto(g, `${100 - k * 25}`, G.x + G.w + 8, y, { fuente: "sharetech", tam: 11, color: "rgba(150,190,215,.6)", alinear: "left" }); }
  // rótulos fijos
  T.texto(g, "EN VIVO", 172, 52, { fuente: "sairacond600", tam: 13, color: "#d8e6ee", espaciado: 2.2, alinear: "left" });
  T.texto(g, "PASITOS S.A.", 244, 52, { fuente: "sairacond600", tam: 13, color: "rgba(150,190,215,.7)", espaciado: 1.6, alinear: "left" });
  // renglón de la cinta
  g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, 366, 450, 28);
  g.fillStyle = "rgba(120,170,200,.25)"; g.fillRect(0, 365.5, 450, 1); g.fillRect(0, 394, 450, 1);
  // líneas de pantalla y viñeta
  for (let y = 0; y < 450; y += 3) { g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(0, y, 450, 1); }
  MM_vineta(g, 0.55, 0.6);
  g.restore();
  imagenes.fondo = c;

  // ---------- los dos gráficos ----------
  const grafico = (sube, semilla) => {
    const k = T.lienzo(), q = T.g(k), az = T.azar(semilla), color = sube ? VERDE : ROJO;
    const n = 15, paso = G.w / n, velas = [];
    let v = sube ? 0.2 : 0.8;
    for (let i = 0; i < n; i++) {
      const tend = (sube ? 1 : -1) * 0.034, d = tend + (az() - 0.5) * 0.13, a = v, cierre = Math.min(0.94, Math.max(0.06, v + d));
      velas.push({ a, c: cierre, alto: Math.max(a, cierre) + az() * 0.06, bajo: Math.min(a, cierre) - az() * 0.06 }); v = cierre;
    }
    const y = (p) => G.y + G.h * (1 - p);
    // área bajo el promedio
    const pts = velas.map((w, i) => [G.x + paso * (i + 0.5), y((w.a + w.c) / 2)]);
    q.beginPath(); q.moveTo(pts[0][0], G.y + G.h); pts.forEach(([x, yy]) => q.lineTo(x, yy)); q.lineTo(pts[n - 1][0], G.y + G.h); q.closePath();
    q.fillStyle = T.lineal(q, 0, G.y, 0, G.y + G.h, [[0, sube ? "rgba(34,224,126,.30)" : "rgba(255,74,94,.30)"], [1, "rgba(0,0,0,0)"]]); q.fill();
    // velas
    velas.forEach((w, i) => {
      const x = G.x + paso * (i + 0.5), col = w.c >= w.a ? VERDE : ROJO;
      q.save(); q.shadowColor = col; q.shadowBlur = 7;
      q.strokeStyle = col; q.lineWidth = 1.6; q.beginPath(); q.moveTo(x, y(w.alto)); q.lineTo(x, y(w.bajo)); q.stroke();
      const y0 = y(Math.max(w.a, w.c)), hh = Math.max(3, Math.abs(y(w.a) - y(w.c)));
      q.fillStyle = T.lineal(q, x - 5, 0, x + 5, 0, [[0, col], [1, sube === (w.c >= w.a) ? col : col]]); q.fillRect(x - 6, y0, 12, hh);
      q.restore();
      q.fillStyle = "rgba(255,255,255,.35)"; q.fillRect(x - 6, y0, 2, hh);
    });
    // promedio
    q.save(); q.strokeStyle = "rgba(255,255,255,.75)"; q.lineWidth = 1.4; q.setLineDash([2, 3]); q.beginPath(); pts.forEach(([x, yy], i) => q[i ? "lineTo" : "moveTo"](x, yy)); q.stroke(); q.restore();
    // cartel y flecha
    const texto = sube ? "PASITOS" : "NO PASITOS";
    q.save(); q.shadowColor = color; q.shadowBlur = 12;
    q.font = '27px "anton"'; q.letterSpacing = "1.5px"; const ancho = q.measureText(texto).width, x0 = C - (ancho + 44) / 2, fx = x0 + ancho + 26, fy = 147;
    T.texto(q, texto, x0, 148, { fuente: "anton", tam: 27, color, espaciado: 1.5, alinear: "left" });
    q.translate(fx, fy); q.rotate(sube ? -Math.PI / 4 : Math.PI / 4);
    q.fillStyle = color; q.beginPath(); q.moveTo(-15, -3.5); q.lineTo(3, -3.5); q.lineTo(3, -11); q.lineTo(17, 0); q.lineTo(3, 11); q.lineTo(3, 3.5); q.lineTo(-15, 3.5); q.closePath(); q.fill();
    q.restore();
    return k;
  };
  imagenes.sube = grafico(true, 6);
  imagenes.baja = grafico(false, 19);

  // ---------- cinta de cotizaciones: se repite cada 900 px ----------
  const cinta = T.lienzo(1800, 24), gc = T.g(cinta);
  const papeles = [["PASO", 2.4], ["MATE", 0.8], ["SIESTA", -1.2], ["ASADO", 5.1], ["LUNES", -3.0], ["FINDE", 9.9], ["ALARMA", -6.2]];
  gc.font = '15px "sharetech"';
  const valor = (v) => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(1).replace(".", ",")} %`;
  const anchos = papeles.map(([n, v]) => gc.measureText(n).width + 23 + gc.measureText(valor(v)).width);
  const hueco = (900 - anchos.reduce((a, b) => a + b, 0)) / papeles.length;
  for (const base of [0, 900]) { let x = base + hueco / 2;
    papeles.forEach(([n, v], i) => {
      const col = v >= 0 ? VERDE : ROJO;
      T.texto(gc, n, x, 13, { fuente: "sharetech", tam: 15, color: "#d8e6ee", alinear: "left" });
      const xn = x + gc.measureText(n).width + 8;
      gc.fillStyle = col; gc.beginPath(); if (v >= 0) { gc.moveTo(xn, 17); gc.lineTo(xn + 5, 8); gc.lineTo(xn + 10, 17); } else { gc.moveTo(xn, 8); gc.lineTo(xn + 5, 17); gc.lineTo(xn + 10, 8); } gc.fill();
      T.texto(gc, valor(v), xn + 15, 13, { fuente: "sharetech", tam: 15, color: col, alinear: "left" });
      x += anchos[i] + hueco;
    }); }
  imagenes.cinta = cinta;

  // barrido de luz sobre el gráfico
  const b = T.lienzo(60, G.h), gb = T.g(b);
  gb.fillStyle = T.lineal(gb, 0, 0, 60, 0, [[0, "rgba(160,220,255,0)"], [0.85, "rgba(160,220,255,.045)"], [0.97, "rgba(200,240,255,.10)"], [1, "rgba(220,245,255,.22)"]]); gb.fillRect(0, 0, 60, G.h);
  imagenes.barrido = b;
  // línea del precio actual
  const l = T.lienzo(G.w + 4, 3), gl = T.g(l);
  gl.strokeStyle = "#ffffff"; gl.lineWidth = 1.4; gl.setLineDash([5, 4]); gl.beginPath(); gl.moveTo(0, 1.5); gl.lineTo(G.w + 4, 1.5); gl.stroke();
  imagenes.linea = l;
  // carteles de mercado
  const cartel = (texto, color) => { const k = T.lienzo(190, 20), q = T.g(k);
    T.disco(q, 10, 10, 4); q.fillStyle = color; q.fill(); T.texto(q, texto, 100, 10.5, { fuente: "sairacond600", tam: 13, color, espaciado: 1.8 }); return k; };
  imagenes.abierto = cartel("MERCADO ABIERTO", VERDE);
  imagenes.cerrado = cartel("MERCADO CERRADO", "#8aa0b0");
  // gráfico en líneas para el ambiente
  const am = T.lienzo(300, 80), ga = T.g(am), az = T.azar(6);
  ga.strokeStyle = "#1c7a4a"; ga.lineWidth = 2; ga.lineJoin = "round"; ga.beginPath(); let v = 62;
  for (let i = 0; i <= 20; i++) { ga[i ? "lineTo" : "moveTo"](4 + i * 14.6, v); v = Math.min(74, Math.max(6, v - 2.6 + (az() - 0.5) * 16)); }
  ga.stroke();
  imagenes.linea_amb = am;

  // ---------- la escena ----------
  const va = "[STEP_PERCENT] >= 50", pct = "clamp([STEP_PERCENT], 0, 100)";
  const yPrecio = `${G.y + G.h} - ${pct} * ${G.h / 100} + ${T.anim.onda(2)} * 1.5`;
  const pl = T.xml.plantilla, brillo = (color, s) => `<OutGlow color="${color}" radius="9">${s}</OutGlow>`;
  const hora = pl("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const partes = [
    T.xml.imagen("fondo", "fondo"),
    T.xml.imagen("sube", "sube", { alpha: 0, extra: T.xml.transform("alpha", `${va} ? 255 : 0`) }),
    T.xml.imagen("baja", "baja", { alpha: 0, extra: T.xml.transform("alpha", `${va} ? 0 : 255`) }),
    T.xml.cinta("barrido", "barrido", { x: G.x - 60, y: G.y, w: 60, h: G.h, dx: G.w, ciclo: T.anim.ciclo(6) }),
    // precio actual: línea punteada y etiqueta que suben y bajan con el porcentaje de pasos
    T.xml.grupo("precio", [
      T.xml.imagen("linea", "linea", { x: G.x - 2, y: 9, w: G.w + 4, h: 3 }),
      `<PartDraw name="etiqueta" x="${G.x + G.w + 4}" y="0" width="52" height="21"><RoundRectangle x="0" y="0" width="52" height="21" cornerRadiusX="4" cornerRadiusY="4"><Fill color="#FFFFFF"/></RoundRectangle></PartDraw>`,
      T.xml.texto("etiqueta_t", G.x + G.w + 4, 0, 52, 21, pl("%d %%", ["[STEP_PERCENT]"]), { fuente: "mono", tam: 15, color: "#0A1118" }),
    ], { y: 200, height: 21, extra: T.xml.transform("y", `${yPrecio} - 10`) }),
    // punto de "en vivo" y aviso de batería baja, que parpadean
    `<PartDraw name="vivo" x="152" y="46" width="12" height="12"><Ellipse x="1" y="1" width="10" height="10"><Fill color="${ROJO}"/></Ellipse>${T.xml.transform("alpha", MM_parpadeo(1))}</PartDraw>`,
    T.xml.texto("margen", 125, 20, 200, 20, "BATERÍA EN ROJO", { fuente: "mono", tam: 14, color: ROJO, alpha: 0, espaciado: 0.08, extra: T.xml.transform("alpha", `[BATTERY_PERCENT] <= 15 ? (${MM_parpadeo(2)}) : 0`) }),
    // la hora es el precio: verde o roja según cómo vengas
    T.xml.texto("hora_v", 75, 58, 300, 76, brillo("#A022E07E", hora), { fuente: "mono", tam: 78, color: VERDE, alpha: 0, extra: T.xml.transform("alpha", `${va} ? 255 : 0`) }),
    T.xml.texto("hora_r", 75, 58, 300, 76, brillo("#A0FF4A5E", hora), { fuente: "mono", tam: 78, color: ROJO, alpha: 0, extra: T.xml.transform("alpha", `${va} ? 0 : 255`) }),
    T.xml.texto("pasos", 75, 336, 300, 26, pl("%d PASOS DE %d", ["[STEP_COUNT]", "[STEP_GOAL]"]), { fuente: "mono", tam: 17, color: "#D8E6EE", espaciado: 0.04 }),
    T.xml.cinta("cinta", "cinta", { x: 0, y: 368, w: 1800, h: 24, dx: -900, ciclo: T.anim.ciclo(30) }),
    T.xml.texto("clima", 115, 398, 220, 20, pl("%s %d° · %s", ["[DAY_OF_WEEK_S]", "[WEATHER.TEMPERATURE]", "[WEATHER.CONDITION_NAME]"], true), { fuente: "SYNC_TO_DEVICE", tam: 13, color: "#9FB8C8", alpha: 0, extra: T.xml.transform("alpha", "[WEATHER.IS_AVAILABLE] ? 255 : 0") }),
    T.xml.imagen("abierto", "abierto", { x: 130, y: 418, w: 190, h: 20, extra: T.xml.transform("alpha", T.luz.dia()) }),
    T.xml.imagen("cerrado", "cerrado", { x: 130, y: 418, w: 190, h: 20, alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    // de noche la pantalla baja el brillo
    `<PartDraw name="atenuar" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#000814"/></Rectangle>${T.xml.transform("alpha", T.luz.noche(70))}</PartDraw>`,
  ];
  const ambiente = [
    T.xml.imagen("linea_amb", "linea_amb", { x: 75, y: 250, w: 300, h: 80 }),
    T.xml.texto("hora_amb", 75, 150, 300, 76, hora, { fuente: "mono", tam: 78, color: "#1FA864" }),
    T.xml.texto("pasos_amb", 125, 340, 200, 22, pl("%d PASOS", ["[STEP_COUNT]"]), { fuente: "mono", tam: 16, color: "#5A7080" }),
  ];
  return {
    ficha: { nombre: "Pasitos", descripcion: "Una pantalla de bolsa donde lo que cotiza son tus pasos: gráfico verde y PASITOS si llegaste a la mitad de la meta, rojo y NO PASITOS si no. La hora es el precio, la cinta de cotizaciones corre abajo, el precio actual sube con cada paso y de noche el mercado cierra.", estilo: "Animada", acento: "#22E07E" },
    tipo: "DIGITAL", comentario: "Homenaje al formato de meme, con dibujo propio. Dos gráficos que se alternan por [STEP_PERCENT], cinta de cotizaciones, barrido de luz, punto en vivo y cursor que parpadean.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { mono: { archivo: "sharetech.ttf", texto: "0123456789:%+-., ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ" } },
  };
});
