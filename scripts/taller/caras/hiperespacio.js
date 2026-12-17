// Hiperespacio: el salto a velocidad luz visto desde la cabina de una nave propia. Las estelas de estrellas salen del
// centro y se agrandan hasta pasar de largo, el túnel late y la consola muestra la hora, el rumbo (huso horario) y la
// distancia (pasos). De día el túnel es más blanco; con lluvia o tormenta hay turbulencia y se prende una alarma.
T.cara("hiperespacio", () => {
  const C = T.C, imagenes = {}, X = T.xml;

  // ---------- túnel (a media resolución: son degradés) ----------
  const t = T.lienzo(245, 245), gt = T.g(t);
  gt.fillStyle = T.radial(gt, 122, 108, 150, [[0, "#eaf6ff"], [0.06, "#9fd2ff"], [0.15, "#3474dc"], [0.34, "#10296c"], [0.62, "#060e33"], [1, "#01030f"]]); gt.fillRect(0, 0, 245, 245);
  // anillos tenues del túnel
  for (let k = 1; k < 7; k++) { gt.strokeStyle = `rgba(150,200,255,${0.1 - k * 0.012})`; gt.lineWidth = 0.6 + k * 0.5; gt.beginPath(); gt.arc(122, 108, 9 * k * k * 0.55 + 8, 0, Math.PI * 2); gt.stroke(); }
  imagenes.tunel = t;
  const b = T.lienzo(150, 150), gb = T.g(b);
  gb.fillStyle = T.radial(gb, 75, 75, 75, [[0, "rgba(255,255,255,1)"], [0.12, "rgba(215,238,255,.85)"], [0.4, "rgba(120,180,255,.3)"], [1, "rgba(60,120,255,0)"]]); gb.fillRect(0, 0, 150, 150);
  imagenes.nucleo = b;
  const d = T.lienzo(150, 150), gd = T.g(d);
  gd.fillStyle = T.radial(gd, 75, 75, 75, [[0, "rgba(255,255,255,.9)"], [0.3, "rgba(235,245,255,.5)"], [0.7, "rgba(200,225,255,.16)"], [1, "rgba(200,225,255,0)"]]); gd.fillRect(0, 0, 150, 150);
  imagenes.dia = d;

  // ---------- estelas: tres dibujos de rayas radiales que se agrandan ----------
  const estelas = (semilla, n) => {
    const c = T.lienzo(300, 300), g = T.g(c), az = T.azar(semilla);
    for (let i = 0; i < n; i++) {
      const a = az() * Math.PI * 2, r0 = 14 + Math.pow(az(), 0.8) * 120, largo = r0 * (0.22 + az() * 0.5), w = 0.5 + (r0 / 140) * (0.8 + az() * 1.8);
      const tono = az(), col = tono < 0.5 ? "255,255,255" : tono < 0.85 ? "160,205,255" : "120,235,255";
      const x0 = 150 + Math.cos(a) * r0, y0 = 150 + Math.sin(a) * r0, x1 = 150 + Math.cos(a) * (r0 + largo), y1 = 150 + Math.sin(a) * (r0 + largo);
      const nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
      g.fillStyle = T.lineal(g, x0, y0, x1, y1, [[0, `rgba(${col},0)`], [0.7, `rgba(${col},${0.5 + az() * 0.4})`], [1, `rgba(${col},1)`]]);
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.closePath(); g.fill();
      if (az() < 0.3) { g.fillStyle = "#fff"; g.shadowColor = `rgba(${col},1)`; g.shadowBlur = 4; g.beginPath(); g.arc(x1, y1, w * 0.9, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0; }
    }
    return c;
  };
  for (let k = 0; k < 3; k++) imagenes["estela" + k] = estelas(41 + k * 13, 70);

  // ---------- cabina: parabrisas, parantes y consola (por delante de todo) ----------
  const cab = T.lienzo(), g = T.g(cab), az = T.azar(9);
  g.save(); T.disco(g, C, C, 225); g.clip();
  const borde = () => { g.moveTo(-5, 262); g.quadraticCurveTo(225, 224, 455, 262); };
  // consola
  g.beginPath(); borde(); g.lineTo(455, 455); g.lineTo(-5, 455); g.closePath();
  g.fillStyle = T.lineal(g, 0, 232, 0, 450, [[0, "#454d5c"], [0.07, "#232832"], [0.45, "#14171d"], [1, "#07080b"]]); g.fill();
  g.save(); g.clip();
  for (let y = 236; y < 450; y += 0.7) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.035})` : `rgba(0,0,0,${az() * 0.12})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); }
  // luz azul del túnel sobre el borde de la consola
  g.fillStyle = T.lineal(g, 0, 226, 0, 292, [[0, "rgba(140,195,255,.55)"], [0.35, "rgba(90,150,255,.16)"], [1, "rgba(90,150,255,0)"]]); g.fillRect(0, 226, 450, 70);
  g.restore();
  g.strokeStyle = "rgba(190,225,255,.95)"; g.lineWidth = 1.6; g.beginPath(); borde(); g.stroke();
  // parantes del parabrisas
  const parante = (xt, xb, lado) => {
    const p = [[xt - 5, -5], [xt + 5, -5], [xb + 9, 262], [xb - 9, 262]];
    T.poligono(g, p); g.fillStyle = T.lineal(g, xb - 9, 0, xb + 9, 0, lado < 0 ? [[0, "#0a0c10"], [0.6, "#2b313c"], [1, "#6c7c96"]] : [[0, "#6c7c96"], [0.4, "#2b313c"], [1, "#0a0c10"]]); g.fill();
    g.strokeStyle = "rgba(170,210,255,.8)"; g.lineWidth = 1.1; g.beginPath();
    if (lado < 0) { g.moveTo(xt + 5, -5); g.lineTo(xb + 9, 262); } else { g.moveTo(xt - 5, -5); g.lineTo(xb - 9, 262); } g.stroke();
    for (let k = 0; k < 5; k++) { const f = 0.2 + k * 0.17, x = xt + (xb - xt) * f, y = 262 * f; g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.arc(x, y, 1.6, 0, Math.PI * 2); g.fill(); g.fillStyle = "rgba(200,220,255,.35)"; g.beginPath(); g.arc(x - 0.4, y - 0.4, 0.7, 0, Math.PI * 2); g.fill(); }
  };
  parante(158, 96, -1); parante(292, 354, 1);
  // marco del parabrisas (aro) sólo arriba de la consola
  g.save(); g.beginPath(); g.rect(0, 0, 450, 262); g.clip();
  T.aro(g, C, C, 208, 226); g.fillStyle = T.lineal(g, 0, 0, 450, 260, [[0, "#3d4553"], [0.5, "#171a21"], [1, "#2a303b"]]); g.fill("evenodd");
  g.strokeStyle = "rgba(170,210,255,.7)"; g.lineWidth = 1.2; T.disco(g, C, C, 208); g.stroke();
  for (let a = -78; a <= 78; a += 12) { const [x, y] = T.pol(216.5, a); g.fillStyle = "rgba(0,0,0,.7)"; g.beginPath(); g.arc(x, y, 2, 0, Math.PI * 2); g.fill(); g.fillStyle = "rgba(190,215,255,.4)"; g.beginPath(); g.arc(x - 0.5, y - 0.5, 0.8, 0, Math.PI * 2); g.fill(); }
  g.restore();

  // pantallas de la consola
  const pantalla = (x, y, w, h, r, tinte) => {
    T.caja(g, x - 4, y - 4, w + 8, h + 8, r + 3); g.fillStyle = T.lineal(g, x, y - 4, x, y + h + 4, [[0, "#596273"], [0.5, "#1c2028"], [1, "#3a414d"]]); g.fill();
    T.hundido(g, (m = 0) => T.caja(g, x - m, y - m, w + 2 * m, h + 2 * m, r), { fondo: "#01060d", prof: 3 });
    g.save(); T.caja(g, x, y, w, h, r); g.clip();
    g.fillStyle = T.radial(g, x + w / 2, y + h / 2, w * 0.7, [[0, tinte], [1, "rgba(0,0,0,0)"]]); g.fillRect(x, y, w, h);
    g.fillStyle = "rgba(0,0,0,.22)"; for (let yy = y; yy < y + h; yy += 3) g.fillRect(x, yy, w, 1);
    g.fillStyle = T.lineal(g, x, y, x + w * 0.6, y + h, [[0, "rgba(255,255,255,.10)"], [0.3, "rgba(255,255,255,.02)"], [0.31, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(x, y, w, h);
    g.restore();
  };
  pantalla(128, 268, 194, 74, 8, "rgba(40,120,220,.34)");
  pantalla(42, 282, 74, 48, 6, "rgba(40,160,150,.26)");
  pantalla(334, 282, 74, 48, 6, "rgba(40,160,150,.26)");
  const rotulo = (s, x, y, o = {}) => T.texto(g, s, x, y, { fuente: "orbitron600", tam: 6.5, color: "rgba(190,215,245,.8)", espaciado: 1.4, ...o });
  rotulo("RUMBO", 79, 274); rotulo("DISTANCIA", 371, 274);
  // fila de teclas y luces
  const tecla = (x, y, w, h, color) => {
    T.conSombra(g, () => { T.caja(g, x, y, w, h, 2.5); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 2 });
    T.caja(g, x, y, w, h, 2.5); g.fillStyle = T.lineal(g, x, y, x, y + h, [[0, "#4a5260"], [0.5, "#252a33"], [1, "#15181e"]]); g.fill();
    T.caja(g, x + 2, y + 2, w - 4, h - 4, 1.5); g.fillStyle = color; g.fill();
    g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(x + 2, y + 2, w - 4, 1.2);
  };
  const TECLAS = [[134, "#3a1414"], [158, "#3a2c10"], [182, "#123018"], [254, "#10283e"], [278, "#3a2c10"], [302, "#3a1414"]];
  TECLAS.forEach(([x, col]) => tecla(x, 352, 18, 12, col));
  // rejilla de ventilación y tornillos
  for (let k = 0; k < 6; k++) { g.fillStyle = "rgba(0,0,0,.7)"; T.caja(g, 190 + k * 12, 418, 8, 2.4, 1); g.fill(); g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(190 + k * 12, 420.6, 8, 0.6); }
  for (const [x, y] of [[62, 345], [388, 345], [120, 392], [330, 392]]) { g.fillStyle = "#07080a"; g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill(); g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x - 2, y - 1); g.lineTo(x + 2, y + 1); g.stroke(); }
  // líneas de panel
  g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(122, 262); g.lineTo(112, 450); g.moveTo(328, 262); g.lineTo(338, 450); g.moveTo(112, 372); g.lineTo(338, 372); g.stroke();
  g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 0.7; g.beginPath(); g.moveTo(123.5, 262); g.lineTo(113.5, 450); g.moveTo(329.5, 262); g.lineTo(339.5, 450); g.moveTo(112, 373.3); g.lineTo(338, 373.3); g.stroke();
  // sombra general hacia el borde
  g.fillStyle = T.radial(g, C, 215, 240, [[0, "rgba(0,0,0,0)"], [0.78, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.6)"]]); g.beginPath(); borde(); g.lineTo(455, 455); g.lineTo(-5, 455); g.closePath(); g.fill();
  g.restore();
  T.grano(cab, 3, 4);
  imagenes.cabina = cab;

  // reflejo del parabrisas
  const r = T.lienzo(), gr = T.g(r);
  gr.save(); T.disco(gr, C, C, 207); gr.clip(); gr.beginPath(); gr.rect(0, 0, 450, 240); gr.clip();
  gr.fillStyle = T.lineal(gr, 60, 0, 300, 300, [[0, "rgba(255,255,255,.12)"], [0.2, "rgba(255,255,255,.03)"], [0.21, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,0)"], [0.52, "rgba(255,255,255,.05)"], [0.62, "rgba(255,255,255,0)"]]); gr.fillRect(0, 0, 450, 240);
  gr.restore();
  imagenes.reflejo = r;

  // ---------- escena ----------
  const turb = T.clima.es(T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE), baja = "[BATTERY_PERCENT] < 20";
  // una capa de estelas: crece desde el centro acelerando y se apaga al salir
  const estela = (nombre, recurso, periodo, fase, giro) => {
    const c = T.anim.ciclo(periodo, fase), s = `0.22 + 2.9 * (${c}) * (${c})`;
    return X.imagen(nombre, recurso, { x: 0, y: -30, w: 450, h: 450, angle: giro, alpha: 0,
      extra: X.transform("scaleX", s) + X.transform("scaleY", s) + X.transform("alpha", `clamp((${c}) * 5, 0, 1) * clamp((1 - (${c})) * 2.5, 0, 1) * 255`) });
  };
  const fuera = [
    X.imagen("tunel", "tunel", { x: -20, y: -20, w: 490, h: 490 }),
    T.luz.capaDia("de_dia", [X.imagen("dia", "dia", { x: -15, y: -45, w: 480, h: 480 })], 215),
    X.imagen("nucleo", "nucleo", { x: 115, y: 85, w: 220, h: 220, extra: X.transform("alpha", `205 + ${T.anim.onda(2)} * 50`) + X.transform("scaleX", `1 + ${T.anim.onda(2)} * 0.08`) + X.transform("scaleY", `1 + ${T.anim.onda(2)} * 0.08`) }),
    estela("e0", "estela0", 3, 0, 0), estela("e1", "estela1", 3, 0.3333, 0), estela("e2", "estela2", 3, 0.6667, 0),
    estela("e3", "estela2", 2, 0.15, 97), estela("e4", "estela0", 2, 0.65, 201), estela("e5", "estela1", 4, 0.4, 143),
  ];
  const partes = [
    X.grupo("espacio", fuera, { extra: X.gyro(-0.3) + X.transform("x", `${turb} ? ${T.anim.onda(1)} * 2.5 + ${T.anim.onda(0.5, 0.3)} * 1.5 : 0`) + X.transform("y", `${turb} ? ${T.anim.onda(1, 0.25)} * 2 : 0`) }),
    X.imagen("reflejo", "reflejo", { extra: X.gyro(0.25) }),
    X.imagen("cabina", "cabina"),
  ];
  const glow = (s, c = "#C03C9BFF") => `<OutGlow color="${c}" radius="7">${s}</OutGlow>`;
  partes.push(X.texto("hora", 128, 272, 194, 52, glow(X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"])), { fuente: "nave", tam: 46, color: "#D8F2FF" }));
  partes.push(X.texto("fecha", 128, 322, 194, 16, X.plantilla("%s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), { fuente: "nave", tam: 11, color: "#7FC4FF", espaciado: 0.12 }));
  partes.push(X.texto("rumbo", 42, 290, 74, 34, glow(X.plantilla("%s", ["[TIMEZONE_ABB]"]), "#A028D8C0"), { fuente: "nave", tam: 17, color: "#B6FFF0" }));
  partes.push(X.texto("distancia", 334, 290, 74, 34, glow(X.plantilla("%d", ["[STEP_COUNT]"]), "#A028D8C0"), { fuente: "nave", tam: 17, color: "#B6FFF0" }));
  // teclas que parpadean, cada una a su ritmo
  const luz = (nombre, x, color, expr) => partes.push(`<PartDraw name="${nombre}" x="${x + 2}" y="354" width="14" height="8"><Rectangle x="0" y="0" width="14" height="8"><Fill color="${color}"/></Rectangle>${X.transform("alpha", expr)}</PartDraw>`);
  luz("t0", 134, "#FF4A3C", `${turb} ? floor([SECOND_MILLISECOND] * 4) % 2 * 255 : 40`);
  luz("t1", 158, "#FFB43C", `${baja} ? floor([SECOND_MILLISECOND] * 2) % 2 * 255 : 60`);
  luz("t2", 182, "#4CFF7A", `150 + ${T.anim.onda(3)} * 100`);
  luz("t3", 254, "#4CB8FF", `floor([SECOND_MILLISECOND] / 2) % 2 * 200 + 55`);
  luz("t4", 278, "#FFB43C", `floor([SECOND_MILLISECOND] + 0.5) % 3 == 0 ? 255 : 50`);
  luz("t5", 302, "#FF4A3C", `${turb} ? floor([SECOND_MILLISECOND] * 4 + 1) % 2 * 255 : 40`);
  // barra de energía (batería) y renglón de estado
  for (let k = 0; k < 8; k++) partes.push(`<PartDraw name="en${k}" x="${206 + k * 5}" y="354" width="4" height="8" alpha="40"><Rectangle x="0" y="0" width="4" height="8"><Fill color="#7FD8FF"/></Rectangle>${X.transform("alpha", `[BATTERY_PERCENT] >= ${k * 12.5 + 6} ? 255 : 40`)}</PartDraw>`);
  const estado = (nombre, s, color, expr) => partes.push(X.texto(nombre, 125, 380, 200, 18, s, { fuente: "nave", tam: 11, color, espaciado: 0.14, alpha: 0, extra: X.transform("alpha", expr) }));
  estado("st_ok", "VELOCIDAD LUZ", "#7FC4FF", `(${turb}) || (${baja}) ? 0 : 255`);
  estado("st_turb", "TURBULENCIA", "#FF6A5C", `(${turb}) && !(${baja}) ? 255 : 0`);
  estado("st_baja", "ENERGÍA BAJA", "#FFB43C", `${baja} ? 255 : 0`);
  partes.push(X.texto("clima", 150, 397, 150, 16, X.plantilla("EXT. %d°", ["[WEATHER.TEMPERATURE]"]), { fuente: "nave", tam: 10, color: "#5C8FC4", espaciado: 0.12, extra: X.transform("alpha", "[WEATHER.IS_AVAILABLE] == 1 ? 255 : 0") }));

  const ambiente = [
    X.texto("hora_amb", 75, 190, 300, 70, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "nave", tam: 64, color: "#6FB2F0" }),
    X.texto("fecha_amb", 100, 268, 250, 20, X.plantilla("%s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), { fuente: "nave", tam: 13, color: "#3F6C9C", espaciado: 0.12 }),
  ];
  const LETRAS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜabcdefghijklmnñopqrstuvwxyzáéíóú0123456789:.+-°/ ";
  return {
    ficha: { nombre: "Hiperespacio", descripcion: "El salto a velocidad luz desde la cabina: las estelas de estrellas salen del centro y pasan de largo, el túnel late y la consola da la hora, el rumbo (tu huso horario) y la distancia (tus pasos). De día el túnel es más blanco; con lluvia o tormenta hay turbulencia y se prende la alarma.", estilo: "Animada", acento: "#6FB8FF" },
    tipo: "DIGITAL", comentario: "Túnel de estelas: capas radiales que escalan y se funden en ciclos desfasados (Transform en scaleX/scaleY/alpha), cabina por delante, Gyro, turbulencia según el clima. Tipografía Orbitron (OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { nave: { archivo: "orbitron600.ttf", texto: LETRAS } },
  };
});
