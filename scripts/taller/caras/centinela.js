// Centinela: el ojo de una computadora de a bordo que todo lo mira con calma. Frente de aluminio negro cepillado, lente
// de vidrio con un núcleo rojo que respira, reflejos que se corren con la muñeca y una placa azul con la hora. Abajo,
// un renglón de estado: todo en orden, llueve afuera, meta cumplida o batería baja. De noche el brillo baja.
T.cara("centinela", () => {
  const C = T.C, imagenes = {}, X = T.xml, OX = 225, OY = 258;   // centro del lente

  // ---------- frente ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(17);
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#2b2d31"], [0.5, "#17181b"], [1, "#0b0c0e"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (let x = 0; x < 450; x += 0.55) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.075})` : `rgba(0,0,0,${az() * 0.28})`; g.lineWidth = 0.55; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 450); g.stroke(); }
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.13)"], [0.42, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.4)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // marco de aluminio claro
  T.cepilladoCircular(g, 211, 225, { base: "#a9aeb3", semilla: 4, lineas: 40 });
  g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1.2; T.disco(g, C, C, 210.5); g.stroke();
  g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 0.8; T.disco(g, C, C, 224); g.stroke();

  // rejilla: agujeros en arcos a los costados del lente
  for (let r = 128; r <= 164; r += 9) for (const lado of [-1, 1]) {
    const paso = (7.2 * 128) / r;
    for (let a = 52; a <= 128; a += paso) {
      const [x, y] = T.pol(r, a * lado, OX, OY); if (Math.hypot(x - C, y - C) > 203) continue;
      g.fillStyle = "#030304"; g.beginPath(); g.arc(x, y, 2.3, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "rgba(255,255,255,.2)"; g.lineWidth = 0.7; g.beginPath(); g.arc(x, y, 2.5, T.rad(20), T.rad(110)); g.stroke();
    }
  }

  // placa azul de la hora
  const P = { x: 133, y: 36, w: 184, h: 70 };
  T.conSombra(g, () => { T.caja(g, P.x - 3, P.y - 3, P.w + 6, P.h + 6, 5); g.fillStyle = "#000"; g.fill(); }, { blur: 5, dx: 2, dy: 3 });
  T.caja(g, P.x - 3, P.y - 3, P.w + 6, P.h + 6, 5); g.fillStyle = T.metal(g, P.x, P.y, P.w, P.h, T.ACERO); g.fill();
  T.caja(g, P.x, P.y, P.w, P.h, 3); g.fillStyle = T.lineal(g, 0, P.y, 0, P.y + P.h, [[0, "#1c3f8c"], [0.5, "#102a66"], [1, "#081a45"]]); g.fill();
  g.save(); T.caja(g, P.x, P.y, P.w, P.h, 3); g.clip();
  g.fillStyle = T.lineal(g, P.x, P.y, P.x + P.w * 0.7, P.y + P.h, [[0, "rgba(255,255,255,.2)"], [0.35, "rgba(255,255,255,.04)"], [0.36, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(P.x, P.y, P.w, P.h);
  g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 3; T.caja(g, P.x, P.y, P.w, P.h, 3); g.stroke();
  g.restore();
  for (const [x, y] of [[P.x + 8, P.y + P.h / 2], [P.x + P.w - 8, P.y + P.h / 2]]) { T.disco(g, x, y, 2.4); g.fillStyle = T.metal(g, x - 3, y - 3, 6, 6, T.ACERO); g.fill(); g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(x - 1.8, y - 0.4, 3.6, 0.8); }
  // rótulo grabado bajo la placa
  T.texto(g, "CENTINELA · UNIDAD 7", C + 0.6, 121.6, { fuente: "inter600", tam: 6.4, color: "rgba(0,0,0,.8)", espaciado: 2.6 });
  T.texto(g, "CENTINELA · UNIDAD 7", C, 121, { fuente: "inter600", tam: 6.4, color: "rgba(215,220,226,.82)", espaciado: 2.6 });

  // ---------- lente ----------
  T.conSombra(g, () => { T.disco(g, OX, OY, 112); g.fillStyle = "#000"; g.fill(); }, { blur: 14, dx: 4, dy: 7, color: "rgba(0,0,0,.85)" });
  T.chaflan(g, 0, 112, { cx: OX, cy: OY, paradas: T.ACERO });
  T.cepilladoCircular(g, 101, 110, { cx: OX, cy: OY, base: "#b9bec3", semilla: 8, lineas: 30 });
  g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 1; T.disco(g, OX, OY, 110.5); g.stroke();
  T.disco(g, OX, OY, 100); g.fillStyle = T.lineal(g, OX - 100, OY - 100, OX + 100, OY + 100, [[0, "#050506"], [0.5, "#1a1b1e"], [1, "#3a3c40"]]); g.fill();
  T.disco(g, OX, OY, 91); g.fillStyle = T.radial(g, OX, OY, 91, [[0, "#7a0f05"], [0.2, "#4a0703"], [0.45, "#220302"], [0.75, "#0b0101"], [1, "#020000"]]); g.fill();
  g.save(); T.disco(g, OX, OY, 91); g.clip();
  // elementos del lente: aros concéntricos con un filo de luz
  for (const [r, a] of [[80, 0.22], [66, 0.18], [52, 0.2], [38, 0.26], [25, 0.3]]) {
    g.strokeStyle = `rgba(0,0,0,.7)`; g.lineWidth = 2.4; T.disco(g, OX, OY, r); g.stroke();
    g.strokeStyle = T.conico(g, OX, OY, -45, [[0, `rgba(255,120,90,${a})`], [0.2, "rgba(255,90,60,0)"], [0.5, `rgba(255,80,50,${a * 0.5})`], [0.75, "rgba(255,90,60,0)"], [1, `rgba(255,120,90,${a})`]]);
    g.lineWidth = 1; T.disco(g, OX, OY, r - 1.4); g.stroke();
  }
  // sombra interior del vidrio (es una cúpula)
  g.strokeStyle = "rgba(0,0,0,.9)"; g.lineWidth = 14; g.shadowColor = "rgba(0,0,0,.9)"; g.shadowBlur = 16; T.disco(g, OX, OY, 98); g.stroke();
  g.restore();
  // brasa fija del centro
  T.disco(g, OX, OY, 15); g.fillStyle = T.radial(g, OX, OY, 15, [[0, "#fffbe0"], [0.3, "#ffd24a"], [0.6, "#ff5a1c"], [1, "rgba(200,20,5,0)"]]); g.fill();
  T.grano(c, 2.5, 6);
  imagenes.fondo = c;

  // ---------- núcleo que respira ----------
  const n = T.lienzo(210, 210), gn = T.g(n);
  gn.fillStyle = T.radial(gn, 105, 105, 105, [[0, "rgba(255,240,190,1)"], [0.07, "rgba(255,170,60,.98)"], [0.2, "rgba(255,50,20,.85)"], [0.45, "rgba(220,15,5,.42)"], [0.75, "rgba(160,5,0,.12)"], [1, "rgba(120,0,0,0)"]]);
  gn.beginPath(); gn.arc(105, 105, 105, 0, Math.PI * 2); gn.fill();
  imagenes.nucleo = n;
  // halo rojo que tiñe el aro y el frente alrededor
  const h = T.lienzo(150, 150), gh = T.g(h);
  gh.fillStyle = T.radial(gh, 75, 75, 75, [[0, "rgba(255,40,20,0)"], [0.52, "rgba(255,40,20,0)"], [0.64, "rgba(255,40,20,.3)"], [0.8, "rgba(255,30,15,.1)"], [1, "rgba(255,30,15,0)"]]); gh.fillRect(0, 0, 150, 150);
  imagenes.halo = h;

  // ---------- reflejos del vidrio (se corren con la muñeca) ----------
  const r = T.lienzo(200, 200), gr = T.g(r);
  gr.save(); gr.beginPath(); gr.arc(100, 100, 91, 0, Math.PI * 2); gr.clip();
  // ventana reflejada arriba a la izquierda (curvada por la cúpula)
  gr.fillStyle = T.lineal(gr, 40, 30, 90, 90, [[0, "rgba(255,255,255,.55)"], [1, "rgba(255,255,255,.04)"]]);
  gr.beginPath(); gr.moveTo(46, 56); gr.quadraticCurveTo(58, 34, 84, 27); gr.quadraticCurveTo(92, 44, 88, 62); gr.quadraticCurveTo(64, 62, 52, 78); gr.quadraticCurveTo(44, 68, 46, 56); gr.fill();
  gr.strokeStyle = "rgba(20,0,0,.55)"; gr.lineWidth = 2; gr.beginPath(); gr.moveTo(66, 36); gr.quadraticCurveTo(68, 52, 70, 65); gr.moveTo(48, 60); gr.quadraticCurveTo(68, 48, 90, 46); gr.stroke();
  // arco de luz abajo a la derecha y dos destellos
  gr.strokeStyle = T.lineal(gr, 110, 150, 170, 110, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.28)"], [1, "rgba(255,255,255,0)"]]); gr.lineWidth = 5; gr.lineCap = "round";
  gr.beginPath(); gr.arc(100, 100, 76, T.rad(20), T.rad(70)); gr.stroke();
  gr.fillStyle = "rgba(255,255,255,.8)"; gr.beginPath(); gr.ellipse(128, 70, 5, 2.6, T.rad(-40), 0, Math.PI * 2); gr.fill();
  gr.fillStyle = "rgba(255,255,255,.35)"; gr.beginPath(); gr.ellipse(70, 140, 9, 3.4, T.rad(-40), 0, Math.PI * 2); gr.fill();
  gr.restore();
  imagenes.reflejos = r;
  // gotas sobre el vidrio cuando llueve
  const go = T.lienzo(200, 200), gg = T.g(go), azg = T.azar(77);
  for (let i = 0; i < 46; i++) {
    const a = azg() * Math.PI * 2, rr = Math.sqrt(azg()) * 84, x = 100 + Math.cos(a) * rr, y = 100 + Math.sin(a) * rr, t = 1.6 + azg() * 4.2;
    gg.fillStyle = T.radial(gg, x, y, t, [[0, "rgba(255,90,70,.05)"], [0.7, "rgba(255,120,100,.22)"], [1, "rgba(0,0,0,.5)"]], x - t * 0.3, y - t * 0.3); gg.beginPath(); gg.ellipse(x, y, t, t * 1.15, 0, 0, Math.PI * 2); gg.fill();
    gg.fillStyle = "rgba(255,255,255,.85)"; gg.beginPath(); gg.arc(x - t * 0.35, y - t * 0.45, Math.max(0.6, t * 0.22), 0, Math.PI * 2); gg.fill();
  }
  imagenes.gotas = go;

  // ---------- escena ----------
  const baja = "([BATTERY_PERCENT] < 20)", llueve = T.clima.es(T.clima.LLUVIA, T.clima.TORMENTA), meta = "([STEP_PERCENT] >= 100)";
  const fuerza = `(0.62 + 0.38 * ${T.luz.DIA})`;   // de noche respira más bajito
  const resp = T.anim.onda(5);
  const partes = [
    X.imagen("fondo", "fondo"),
    X.imagen("halo", "halo", { x: OX - 150, y: OY - 150, w: 300, h: 300, extra: X.transform("alpha", `(150 + ${resp} * 100) * ${fuerza}`) }),
    X.imagen("nucleo", "nucleo", { x: OX - 92, y: OY - 92, w: 184, h: 184,
      extra: X.transform("alpha", `${baja} ? (floor([SECOND_MILLISECOND]) % 2 == 0 ? 235 : 70) : (185 + ${resp} * 70) * ${fuerza}`) + X.transform("scaleX", `1 + ${resp} * 0.07`) + X.transform("scaleY", `1 + ${resp} * 0.07`) }),
    T.clima.capa("mojado", [T.clima.LLUVIA, T.clima.TORMENTA], [X.imagen("gotas", "gotas", { x: OX - 100, y: OY - 100, w: 200, h: 200 })]),
    X.imagen("reflejos", "reflejos", { x: OX - 100, y: OY - 100, w: 200, h: 200, extra: X.gyro(0.22) + X.transform("angle", `${T.anim.onda(20)} * 5`) }),
    X.texto("hora", P.x, P.y + 4, P.w, 46, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "placa", tam: 44, color: "#FFFFFF", espaciado: 0.02 }),
    X.texto("fecha", P.x, P.y + 50, P.w, 14, X.plantilla("%s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), { fuente: "placa", tam: 10.5, color: "#BFD3FF", espaciado: 0.22 }),
  ];
  const estado = (nombre, s, color, expr) => partes.push(X.texto(nombre, 95, 388, 260, 16, s, { fuente: "placa", tam: 11, color, espaciado: 0.3, alpha: 0, extra: X.transform("alpha", expr) }));
  estado("e_ok", "TODO EN ORDEN", "#C9CED4", `${baja} || ${llueve} || ${meta} ? 0 : 255`);
  estado("e_meta", "META CUMPLIDA", "#9FE8B0", `${meta} && !${baja} && !${llueve} ? 255 : 0`);
  estado("e_llueve", "LLUEVE AFUERA", "#9CC4FF", `${llueve} && !${baja} ? 255 : 0`);
  estado("e_baja", "BATERÍA BAJA", "#FF6A5C", `${baja} ? 255 : 0`);
  partes.push(X.texto("datos", 115, 405, 220, 14, X.plantilla("%d%% · %d PASOS", ["[BATTERY_PERCENT]", "[STEP_COUNT]"]), { fuente: "placa", tam: 9.5, color: "#7E848B", espaciado: 0.18 }));

  const ambiente = [
    `<PartDraw name="aro_amb" x="${OX - 92}" y="${OY - 92}" width="184" height="184"><Ellipse x="1" y="1" width="182" height="182"><Stroke color="#5A1410" thickness="2"/></Ellipse><Ellipse x="82" y="82" width="20" height="20"><Fill color="#B02A18"/></Ellipse></PartDraw>`,
    X.texto("hora_amb", P.x, P.y + 4, P.w, 46, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "placa", tam: 44, color: "#B8BCC2", espaciado: 0.02 }),
  ];
  const LETRAS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜabcdefghijklmnñopqrstuvwxyzáéíóú0123456789:.%· ";
  return {
    ficha: { nombre: "Centinela", descripcion: "El ojo de una computadora de a bordo: un lente con un núcleo rojo que respira despacio, reflejos que se corren al inclinar la muñeca y la hora en su placa azul. Avisa si llueve (y se moja el vidrio), si cumpliste la meta de pasos o si queda poca batería; de noche baja el brillo.", estilo: "Animada", acento: "#FF3B1F" },
    tipo: "DIGITAL", comentario: "Ojo de cámara: núcleo que late con sin([SECOND_MILLISECOND]) en alpha y escala, reflejos con Gyro, estado según clima, pasos y batería. Tipografía Inter (OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { placa: { archivo: "inter600.ttf", texto: LETRAS } },
  };
});
