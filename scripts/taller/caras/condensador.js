// Condensador: el tablero de una máquina del tiempo casera. Tres renglones de LED con su cinta rotulada: DESTINO (rojo:
// el próximo sábado a las 00:00), PRESENTE (verde: fecha y hora de ahora) y ÚLTIMA SALIDA (ámbar: hace un año exacto).
// Los dos puntos parpadean, por los tres tubos de luz corren pulsos hacia el centro, y hay lecturas de temperatura
// exterior, batería y pasos. De noche el panel queda en penumbra; con lluvia y con poca batería se prenden sus testigos.
T.cara("condensador", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const med = T.g(T.lienzo(10, 10));
  const ancho = (fuente, tam, s) => { med.font = `${tam}px "${fuente}"`; return med.measureText(s).width; };

  // ---------- disposición de los renglones ----------
  const FILAS = [
    { id: "dest", rotulo: "DESTINO", y: 104, h: 40, x: 76, w: 298, tf: 21, th: 21, color: "#FF4636", glow: "#C8FF1A08", cinta: ["#d8342a", "#8f1710"] },
    { id: "pres", rotulo: "PRESENTE", y: 185, h: 56, x: 38, w: 374, tf: 24, th: 41, color: "#6BFF7A", glow: "#C818FF40", cinta: ["#2f9e48", "#17642a"] },
    { id: "sal", rotulo: "ÚLTIMA SALIDA", y: 282, h: 40, x: 76, w: 298, tf: 21, th: 21, color: "#FFB733", glow: "#C8FF8A00", cinta: ["#d99a1c", "#93620a"] },
  ];
  for (const f of FILAS) {
    const a = ancho("dseg7", f.tf, "8"), ah = ancho("dseg7", f.th, "8"), dp = ancho("dseg7", f.th, ":"), sep = f.id === "pres" ? 12 : 10;
    const campos = [["mes", 3 * a, f.tf], ["dia", 2 * a, f.tf], ["anio", 4 * a, f.tf], ["hh", 2 * ah, f.th], ["dp", dp, f.th], ["mm", 2 * ah, f.th]];
    const total = campos.reduce((s, c) => s + c[1], 0) + sep * 3 + 4;
    let x = f.x + (f.w - total) / 2; f.campos = {};
    for (const [n, w, tam] of campos) { f.campos[n] = { x: Math.round(x), w: Math.ceil(w) + 2, tam }; x += w + (n === "hh" || n === "dp" ? 2 : n === "mm" ? 0 : sep); }
  }

  // ---------- panel ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(31);
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#565c63"], [0.5, "#383d43"], [1, "#22262b"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (let y = 0; y < 450; y += 0.6) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.11})` : `rgba(0,0,0,${az() * 0.2})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); }
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.16)"], [0.4, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.35)"]]); g.fillRect(0, 0, 450, 450);
  // manchas y rayones de taller
  for (let i = 0; i < 26; i++) { const x = az() * 450, y = az() * 450, l = 8 + az() * 40, a = az() * 6; g.strokeStyle = `rgba(255,255,255,${0.03 + az() * 0.05})`; g.lineWidth = 0.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.restore();
  g.strokeStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.75)"], [0.5, "rgba(110,115,120,.5)"], [1, "rgba(10,12,14,.9)"]]); g.lineWidth = 3; T.disco(g, C, C, 222.5); g.stroke();
  g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1; T.disco(g, C, C, 219.5); g.stroke();

  // cables por detrás de los marcos
  const cable = (pts, color, claro) => {
    const traza = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i += 3) g.bezierCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], pts[i + 2][0], pts[i + 2][1]); };
    g.save(); g.lineCap = "round"; g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 4; g.shadowOffsetX = 2; g.shadowOffsetY = 3;
    g.strokeStyle = color; g.lineWidth = 4.2; traza(); g.stroke(); g.restore();
    g.save(); g.lineCap = "round"; g.strokeStyle = claro; g.lineWidth = 1.1; g.translate(-0.8, -0.9); traza(); g.stroke(); g.restore();
  };
  cable([[180, 52], [120, 40], [52, 120], [58, 200], [62, 260], [40, 330], [112, 366]], "#b3261c", "rgba(255,170,160,.7)");
  cable([[180, 62], [130, 70], [66, 130], [72, 205], [78, 280], [70, 340], [132, 366]], "#d2a416", "rgba(255,240,170,.7)");
  cable([[270, 52], [330, 40], [398, 120], [392, 200], [388, 260], [410, 330], [338, 366]], "#1f5fb0", "rgba(170,205,255,.7)");
  cable([[270, 62], [320, 70], [384, 130], [378, 205], [372, 280], [380, 340], [318, 366]], "#1c1d20", "rgba(170,175,185,.5)");

  const grabado = (s, x, y, o) => { T.texto(g, s, x + 0.6, y + 0.7, { ...o, color: "rgba(255,255,255,.22)" }); T.texto(g, s, x, y, { ...o, color: o.color || "#0c0d0f" }); };
  const tornillo = (x, y, r = 4.2, giro = 30) => {
    T.conSombra(g, () => { T.disco(g, x, y, r); g.fillStyle = "#000"; g.fill(); }, { blur: 2.5, dx: 1, dy: 1.5 });
    T.disco(g, x, y, r); g.fillStyle = T.metal(g, x - r, y - r, 2 * r, 2 * r, T.ACERO); g.fill();
    g.save(); g.translate(x, y); g.rotate(T.rad(giro)); g.fillStyle = "rgba(0,0,0,.7)"; g.fillRect(-r * 0.75, -0.7, r * 1.5, 1.4); g.restore();
  };
  // marco de una ventana de LED: chapa atornillada, vidrio hundido
  const ventana = (x, y, w, h, r = 4, tinte = "rgba(255,255,255,.03)") => {
    T.conSombra(g, () => { T.caja(g, x - 7, y - 7, w + 14, h + 14, r + 4); g.fillStyle = "#000"; g.fill(); }, { blur: 6, dx: 2, dy: 3 });
    T.caja(g, x - 7, y - 7, w + 14, h + 14, r + 4); g.fillStyle = T.lineal(g, x, y - 7, x, y + h + 7, [[0, "#5f666e"], [0.12, "#2c3035"], [0.85, "#1b1e22"], [1, "#3c4147"]]); g.fill();
    g.strokeStyle = "rgba(255,255,255,.28)"; g.lineWidth = 0.8; T.caja(g, x - 6.5, y - 6.5, w + 13, h + 13, r + 4); g.stroke();
    T.hundido(g, (m = 0) => T.caja(g, x - m, y - m, w + 2 * m, h + 2 * m, r), { fondo: "#050404", prof: 3 });
    g.save(); T.caja(g, x, y, w, h, r); g.clip(); g.fillStyle = T.radial(g, x + w / 2, y + h / 2, w * 0.6, [[0, tinte], [1, "rgba(0,0,0,0)"]]); g.fillRect(x, y, w, h); g.restore();
  };
  for (const f of FILAS) {
    const tinte = f.id === "dest" ? "rgba(255,40,20,.13)" : f.id === "pres" ? "rgba(40,255,80,.11)" : "rgba(255,160,20,.12)";
    ventana(f.x, f.y, f.w, f.h, 4, tinte);
    // separadores entre campos y rótulos de columna
    const k = f.campos, tam = f.id === "pres" ? 6.6 : 5.8, yy = f.y - 12.5;
    for (const [n, s] of [["mes", "MES"], ["dia", "DÍA"], ["anio", "AÑO"], ["hh", "HORA"], ["mm", "MIN"]]) {
      const cx = k[n].x + k[n].w / 2 - 1;
      T.caja(g, cx - 13, yy - 4.6, 26, 9.2, 1.5); g.fillStyle = "#101113"; g.fill();
      T.texto(g, s, cx, yy + 0.4, { fuente: "inter600", tam, color: "#e9e6da", espaciado: 0.8 });
    }
    // cinta rotulada (relieve): debajo, centrada
    const wc = ancho("barlowcond600", 11.5, f.rotulo) + f.rotulo.length * 2.2 + 18, xc = C - wc / 2, yc = f.y + f.h + 2;
    T.conSombra(g, () => { T.caja(g, xc, yc, wc, 14, 1.2); g.fillStyle = "#000"; g.fill(); }, { blur: 2.5, dx: 1, dy: 1.5 });
    T.caja(g, xc, yc, wc, 14, 1.2); g.fillStyle = T.lineal(g, 0, yc, 0, yc + 14, [[0, f.cinta[0]], [1, f.cinta[1]]]); g.fill();
    g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(xc, yc, wc, 1.2); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(xc, yc + 12.8, wc, 1.2);
    T.texto(g, f.rotulo, C + 0.7, yc + 8.2, { fuente: "barlowcond600", tam: 11.5, color: "rgba(0,0,0,.45)", espaciado: 2.2 });
    T.texto(g, f.rotulo, C, yc + 7.4, { fuente: "barlowcond600", tam: 11.5, color: "#fbf7ee", espaciado: 2.2 });
  }
  tornillo(52, 213, 3.2, 70); tornillo(398, 213, 3.2, -20);

  // caja de los tubos de luz (arriba) y lecturas chicas a los lados
  const TB = { x: 178, y: 20, w: 94, h: 57 };
  ventana(TB.x, TB.y, TB.w, TB.h, 6, "rgba(120,170,255,.10)");
  ventana(98, 50, 62, 24, 3, "rgba(255,160,20,.10)"); ventana(290, 50, 62, 24, 3, "rgba(255,160,20,.10)");
  grabado("EXTERIOR °", 129, 37, { fuente: "inter600", tam: 5.6, espaciado: 0.9, color: "#e9e6da" });
  grabado("ENERGÍA %", 321, 37, { fuente: "inter600", tam: 5.6, espaciado: 0.9, color: "#e9e6da" });
  // tubos apagados (vidrio) dentro de la caja: dos brazos y un tallo que se juntan
  const NUDO = [TB.x + TB.w / 2, TB.y + 34], PUNTAS = [[TB.x + 12, TB.y + 9], [TB.x + TB.w - 12, TB.y + 9], [TB.x + TB.w / 2, TB.y + TB.h - 5]];
  for (const [px, py] of PUNTAS) {
    g.save(); g.lineCap = "round";
    g.strokeStyle = "rgba(190,215,255,.16)"; g.lineWidth = 7; g.beginPath(); g.moveTo(px, py); g.lineTo(NUDO[0], NUDO[1]); g.stroke();
    g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 1; g.beginPath(); g.moveTo(px - 1.5, py - 1.5); g.lineTo(NUDO[0] - 1.5, NUDO[1] - 1.5); g.stroke();
    g.fillStyle = T.metal(g, px - 5, py - 5, 10, 10, T.ACERO); g.beginPath(); g.arc(px, py, 4.6, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.arc(px, py, 1.6, 0, Math.PI * 2); g.fill(); g.restore();
  }
  g.fillStyle = T.metal(g, NUDO[0] - 6, NUDO[1] - 6, 12, 12, T.ORO); g.beginPath(); g.arc(NUDO[0], NUDO[1], 5.5, 0, Math.PI * 2); g.fill();

  // abajo: pasos y testigos
  ventana(172, 354, 106, 26, 3, "rgba(255,160,20,.10)");
  grabado("PASOS", C, 392, { fuente: "inter600", tam: 6, espaciado: 1.6, color: "#e9e6da" });
  const TEST = [{ x: 136, s: "LLUVIA" }, { x: 314, s: "ENERGÍA" }];
  for (const t of TEST) {
    T.conSombra(g, () => { T.disco(g, t.x, 367, 9.5); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 2 });
    T.disco(g, t.x, 367, 9.5); g.fillStyle = T.metal(g, t.x - 9, 358, 19, 19, T.ACERO); g.fill();
    T.disco(g, t.x, 367, 6.8); g.fillStyle = "#0a0a0b"; g.fill();
    grabado(t.s, t.x, 384.5, { fuente: "inter600", tam: 5.6, espaciado: 1, color: "#e9e6da" });
  }
  // llaves de palanca y tornillos de abajo
  for (const [x, arriba] of [[196, 1], [225, 0], [254, 1]]) {
    T.disco(g, x, 414, 6.5); g.fillStyle = T.metal(g, x - 7, 407, 14, 14, T.ACERO); g.fill(); T.disco(g, x, 414, 4); g.fillStyle = "#17181a"; g.fill();
    T.conSombra(g, () => { g.strokeStyle = "#cfd3d7"; g.lineWidth = 3.4; g.lineCap = "round"; g.beginPath(); g.moveTo(x, 414); g.lineTo(x + 1, arriba ? 404 : 423); g.stroke(); }, { blur: 2, dx: 1.5, dy: 2 });
    g.fillStyle = "#f3f4f5"; g.beginPath(); g.arc(x + 1, arriba ? 404 : 423, 2.3, 0, Math.PI * 2); g.fill();
  }
  tornillo(96, 330, 3.6, 60); tornillo(354, 330, 3.6, -40);
  T.grano(c, 3, 8);
  imagenes.fondo = c;

  // ---------- pulsos de los tubos: 5 cuadros, la luz corre de las puntas al nudo ----------
  for (let k = 0; k < 5; k++) {
    const p = T.lienzo(TB.w, TB.h), gp = T.g(p), f = k / 4;
    gp.translate(-TB.x, -TB.y); gp.lineCap = "round";
    for (const [px, py] of PUNTAS) {
      const dx = NUDO[0] - px, dy = NUDO[1] - py, a = Math.max(0, f - 0.3), b = Math.min(1, f + 0.12);
      const x0 = px + dx * a, y0 = py + dy * a, x1 = px + dx * b, y1 = py + dy * b;
      gp.shadowColor = "rgba(120,190,255,1)"; gp.shadowBlur = 9;
      gp.strokeStyle = T.lineal(gp, x0, y0, x1, y1, [[0, "rgba(140,200,255,0)"], [0.6, "rgba(190,225,255,.9)"], [1, "#ffffff"]]); gp.lineWidth = 4.6;
      gp.beginPath(); gp.moveTo(x0, y0); gp.lineTo(x1, y1); gp.stroke();
    }
    if (k >= 3) { gp.shadowColor = "#bfe0ff"; gp.shadowBlur = k === 4 ? 18 : 10; gp.fillStyle = "#fff"; gp.beginPath(); gp.arc(NUDO[0], NUDO[1], k === 4 ? 7 : 4.5, 0, Math.PI * 2); gp.fill(); gp.fill(); }
    imagenes["pulso" + k] = p;
  }
  // testigos prendidos y reflejo de los vidrios
  const lampara = (rgb) => { const l = T.lienzo(34, 34), gl = T.g(l); gl.fillStyle = T.radial(gl, 17, 17, 17, [[0, "#ffffff"], [0.22, `rgba(${rgb},1)`], [0.45, `rgba(${rgb},.55)`], [1, `rgba(${rgb},0)`]]); gl.fillRect(0, 0, 34, 34); return l; };
  imagenes.luz_azul = lampara("70,160,255"); imagenes.luz_roja = lampara("255,60,40"); imagenes.luz_verde = lampara("70,255,110");
  const v = T.lienzo(), gv = T.g(v);
  for (const f of [...FILAS, TB]) {
    gv.save(); T.caja(gv, f.x, f.y, f.w, f.h, 4); gv.clip();
    gv.fillStyle = T.lineal(gv, f.x, f.y, f.x + f.w * 0.5, f.y + f.h * 2.2, [[0, "rgba(255,255,255,.16)"], [0.3, "rgba(255,255,255,.04)"], [0.31, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); gv.fillRect(f.x, f.y, f.w, f.h);
    gv.restore();
  }
  imagenes.vidrio = v;

  // ---------- lo que se prende ----------
  const partes = [X.imagen("fondo", "fondo"),
    T.luz.capaNoche("penumbra", [`<PartDraw name="velo" x="0" y="0" width="450" height="450"><Ellipse x="0" y="0" width="450" height="450"><Fill color="#02040A"/></Ellipse></PartDraw>`], 125)];
  const led = (nombre, x, y, w, tam, contenido, lleno, f, fuente = "segmentos", extra = "", alfa) => {
    if (lleno) partes.push(X.texto(nombre + "_f", x, y, w, tam + 4, lleno, { fuente, tam, color: f.color, alinear: "START", alpha: 24 }));
    partes.push(X.texto(nombre, x, y, w, tam + 4, `<OutGlow color="${f.glow}" radius="5">${contenido}</OutGlow>`, { fuente, tam, color: f.color, alinear: "START", alpha: alfa, extra }));
  };
  const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  // Destino: el próximo sábado (hoy, si es sábado). d = día de hoy + los que faltan; si se pasa del mes, es del mes que viene.
  const D = "([DAY] + 7 - [DAY_OF_WEEK])", pasa = `(${D} > [DAYS_IN_MONTH])`;
  const DATOS = {
    dest: { mes: `${pasa} ? [MONTH] % 12 + 1 : [MONTH]`, dia: `${pasa} ? ${D} - [DAYS_IN_MONTH] : ${D}`, anio: `(${pasa} && [MONTH] == 12) ? [YEAR] + 1 : [YEAR]`, hh: "0", mm: "0" },
    pres: { mes: "[MONTH]", dia: "[DAY]", anio: "[YEAR]", hh: "[HOUR_0_23]", mm: "[MINUTE]" },
    sal: { mes: "[MONTH]", dia: "([MONTH] == 2 && [DAY] == 29) ? 28 : [DAY]", anio: "[YEAR] - 1", hh: "[HOUR_0_23]", mm: "[MINUTE]" },
  };
  for (const f of FILAS) {
    const k = f.campos, d = DATOS[f.id], yf = Math.round(f.y + (f.h - f.tf - 4) / 2), yh = Math.round(f.y + (f.h - f.th - 4) / 2);
    partes.push(X.texto(`${f.id}_mes_f`, k.mes.x, yf, k.mes.w, f.tf + 4, "~~~", { fuente: "letras", tam: f.tf, color: f.color, alinear: "START", alpha: 24 }));
    MESES.forEach((m, i) => led(`${f.id}_mes${i + 1}`, k.mes.x, yf, k.mes.w, f.tf, m, null, f, "letras", X.transform("alpha", `(${d.mes}) == ${i + 1} ? 255 : 0`), i === 11 ? 255 : 0));
    led(`${f.id}_dia`, k.dia.x, yf, k.dia.w, f.tf, X.plantilla("%02d", [d.dia]), "88", f);
    led(`${f.id}_anio`, k.anio.x, yf, k.anio.w, f.tf, X.plantilla("%04d", [d.anio]), "8888", f);
    led(`${f.id}_hh`, k.hh.x, yh, k.hh.w, f.th, X.plantilla("%02d", [d.hh]), "88", f);
    led(`${f.id}_mm`, k.mm.x, yh, k.mm.w, f.th, X.plantilla("%02d", [d.mm]), "88", f);
    led(`${f.id}_dp`, k.dp.x, yh, k.dp.w + 2, f.th, ":", null, f, "segmentos", X.transform("alpha", "floor([SECOND_MILLISECOND] * 2) % 2 == 0 ? 255 : 40"));
  }
  const AMBAR = FILAS[2];
  led("ext", 107, 53, 46, 17, X.plantilla("%2d", ["[WEATHER.TEMPERATURE]"]), "88", AMBAR, "segmentos", X.transform("alpha", "[WEATHER.IS_AVAILABLE] == 1 ? 255 : 0"));
  led("bat", 295, 53, 54, 17, X.plantilla("%3d", ["[BATTERY_PERCENT]"]), "888", AMBAR);
  led("pasos", 180, 358, 94, 18, X.plantilla("%05d", ["[STEP_COUNT]"]), "88888", AMBAR);
  const baja = "[BATTERY_PERCENT] < 20";
  partes.push(X.grupo("tubos", X.cuadros("pulso", "pulso", 5, TB.x, TB.y, TB.w, TB.h, 5), { extra: X.transform("alpha", `${baja} ? 110 : 255`) }));
  partes.push(X.imagen("t_lluvia", "luz_azul", { x: 119, y: 350, w: 34, h: 34, alpha: 0, extra: X.transform("alpha", T.clima.alfa([T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE])) }));
  partes.push(X.imagen("t_ok", "luz_verde", { x: 297, y: 350, w: 34, h: 34, extra: X.transform("alpha", `${baja} ? 0 : 200 + ${T.anim.onda(4)} * 40`) }));
  partes.push(X.imagen("t_baja", "luz_roja", { x: 297, y: 350, w: 34, h: 34, alpha: 0, extra: X.transform("alpha", `${baja} ? floor([SECOND_MILLISECOND] * 2) % 2 * 255 : 0`) }));
  partes.push(X.imagen("vidrio", "vidrio", { extra: X.gyro(0.3) }));

  const P = FILAS[1], kp = P.campos, yh = Math.round(P.y + (P.h - P.th - 4) / 2);
  const ambiente = [
    X.texto("amb_hh", kp.hh.x - 60, yh, kp.hh.w, P.th + 4, X.plantilla("%02d", ["[HOUR_0_23]"]), { fuente: "segmentos", tam: P.th, color: "#3FA94C", alinear: "START" }),
    X.texto("amb_dp", kp.dp.x - 60, yh, kp.dp.w + 2, P.th + 4, ":", { fuente: "segmentos", tam: P.th, color: "#3FA94C", alinear: "START" }),
    X.texto("amb_mm", kp.mm.x - 60, yh, kp.mm.w, P.th + 4, X.plantilla("%02d", ["[MINUTE]"]), { fuente: "segmentos", tam: P.th, color: "#3FA94C", alinear: "START" }),
    X.texto("amb_r", 125, 252, 200, 16, "PRESENTE", { fuente: "rotulo", tam: 12, color: "#2C6E36", espaciado: 0.25 }),
  ];
  return {
    ficha: { nombre: "Condensador", descripcion: "El tablero de una máquina del tiempo: tres renglones de LED (destino: el próximo sábado; presente: ahora; última salida: hace un año), dos puntos que parpadean y pulsos de luz que corren por los tubos. Lee la temperatura de afuera, la batería y los pasos; de noche queda en penumbra y avisa si llueve.", estilo: "Animada", acento: "#6BFF7A" },
    tipo: "DIGITAL", comentario: "Tablero de LED: texto vivo con segmentos DSEG (OFL) sobre un panel dibujado; fechas calculadas con [DAYS_IN_MONTH]; pulsos por cuadros, clima y batería por alpha.",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { segmentos: { archivo: "dseg7.ttf", texto: "0123456789: " }, letras: { archivo: "dseg14.ttf", texto: "ENFBMARYJULGOSPCTVDI~" }, rotulo: { archivo: "barlowcond600.ttf", texto: "PRESNT" } },
  };
});
