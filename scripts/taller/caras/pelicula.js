// Película: la cola de cuenta regresiva de un rollo viejo. Cuadro sepia con los dos círculos y la cruz, un barrido
// que gira como en el cine, la hora en un número enorme y el cartel con la hora completa. El cuadro tiembla, parpadea
// y se raya; las perforaciones corren a los costados. De noche se cierra la viñeta, con lluvia "llueve" en la película
// y con poca batería avisa que se acaba el rollo.
T.cara("pelicula", () => {
  const C = T.C, imagenes = {}, X = T.xml, R1 = 140, R2 = 118;
  const TINTA = "#231e16";

  // ---------- el cuadro ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(19);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C - 20, C - 30, 300, [[0, "#d9cfb8"], [0.45, "#bdb199"], [0.8, "#8f846d"], [1, "#5b5242"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  // manchas de la emulsión
  for (let i = 0; i < 90; i++) { const x = az() * 450, y = az() * 450, r = 6 + az() * 46; g.fillStyle = T.radial(g, x, y, r, [[0, `rgba(${az() < 0.5 ? "255,246,220" : "70,55,35"},${0.03 + az() * 0.05})`], [1, "rgba(0,0,0,0)"]]); g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  // fuga de luz anaranjada a la derecha
  g.fillStyle = T.radial(g, 470, 150, 220, [[0, "rgba(255,150,60,.42)"], [0.5, "rgba(255,120,50,.12)"], [1, "rgba(255,120,50,0)"]]); g.fillRect(0, 0, 450, 450);
  // líneas de cuadro arriba y abajo
  g.fillStyle = "#0e0c09"; g.fillRect(0, 0, 450, 30); g.fillRect(0, 420, 450, 30);
  g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, 30, 450, 3); g.fillRect(0, 417, 450, 3);
  // cruz y círculos
  g.strokeStyle = TINTA; g.lineWidth = 1.6; g.beginPath(); g.moveTo(62, C); g.lineTo(388, C); g.moveTo(C, 33); g.lineTo(C, 417); g.stroke();
  g.lineWidth = 3.4; T.disco(g, C, C, R1); g.stroke(); g.lineWidth = 2.2; T.disco(g, C, C, R2); g.stroke();
  // marcas de la cola: rayitas de segundos y escuadras
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = TINTA; g.fillRect(C - (i % 5 ? 0.6 : 1.3), C - R1 - (i % 5 ? 7 : 12), i % 5 ? 1.2 : 2.6, i % 5 ? 5 : 10); });
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = C + sx * 128, y = C + sy * 150; g.strokeStyle = TINTA; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - sy * 14); g.lineTo(x, y); g.lineTo(x - sx * 14, y); g.stroke(); }
  // viñeta quemada
  g.fillStyle = T.radial(g, C, C, 228, [[0, "rgba(0,0,0,0)"], [0.62, "rgba(20,12,4,0)"], [0.86, "rgba(20,12,4,.38)"], [1, "rgba(8,4,0,.82)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.grano(c, 13, 3);
  imagenes.fondo = c;
  const K = { x: 112, y: 312, w: 226, h: 66 };
  const ct = T.lienzo(), gct = T.g(ct);
  ((g) => {
  // el cartel con la hora (negro, con filete doble)
  T.conSombra(g, () => { T.caja(g, K.x, K.y, K.w, K.h, 3); g.fillStyle = "#000"; g.fill(); }, { blur: 6, dx: 2, dy: 3 });
  T.caja(g, K.x, K.y, K.w, K.h, 3); g.fillStyle = T.lineal(g, 0, K.y, 0, K.y + K.h, [[0, "#1a1713"], [1, "#070605"]]); g.fill();
  g.strokeStyle = "rgba(236,226,200,.85)"; g.lineWidth = 1.2; T.caja(g, K.x + 4.5, K.y + 4.5, K.w - 9, K.h - 9, 1.5); g.stroke();
  g.strokeStyle = "rgba(236,226,200,.4)"; g.lineWidth = 0.7; T.caja(g, K.x + 7.5, K.y + 7.5, K.w - 15, K.h - 15, 1); g.stroke();
  for (const [x, y] of [[K.x + 14, K.y + 14], [K.x + K.w - 14, K.y + 14], [K.x + 14, K.y + K.h - 14], [K.x + K.w - 14, K.y + K.h - 14]]) { g.fillStyle = "rgba(236,226,200,.7)"; g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-1.8, -1.8, 3.6, 3.6); g.restore(); }
  })(gct);
  imagenes.cartel = ct;

  // ---------- el barrido: una línea que gira con su sombra detrás ----------
  const b = T.lienzo(300, 300), gb = T.g(b);
  gb.save(); gb.beginPath(); gb.arc(150, 150, 148, 0, Math.PI * 2); gb.clip();
  gb.fillStyle = T.conico(gb, 150, 150, 0, [[0, "rgba(20,14,6,0)"], [0.55, "rgba(20,14,6,0)"], [0.8, "rgba(20,14,6,.16)"], [0.995, "rgba(20,14,6,.5)"], [1, "rgba(20,14,6,0)"]]); gb.fillRect(0, 0, 300, 300);
  gb.strokeStyle = "rgba(25,18,8,.95)"; gb.lineWidth = 2.2; gb.beginPath(); gb.moveTo(150, 150); gb.lineTo(150, 2); gb.stroke();
  gb.restore();
  imagenes.barrido = b;

  // ---------- rayas y polvo: 6 cuadros a media resolución ----------
  for (let k = 0; k < 6; k++) {
    const r = T.lienzo(225, 225), gr = T.g(r), a = T.azar(100 + k * 7);
    for (let i = 0; i < 3 + Math.floor(a() * 3); i++) { const x = a() * 225, y0 = a() * 120, l = 60 + a() * 165; gr.strokeStyle = a() < 0.6 ? `rgba(255,250,235,${0.35 + a() * 0.4})` : `rgba(15,10,5,${0.4 + a() * 0.4})`; gr.lineWidth = 0.5 + a() * 0.5; gr.beginPath(); gr.moveTo(x, y0); gr.lineTo(x + (a() - 0.5) * 3, y0 + l); gr.stroke(); }
    for (let i = 0; i < 16; i++) { const x = a() * 225, y = a() * 225; gr.fillStyle = a() < 0.5 ? `rgba(255,250,235,${0.4 + a() * 0.5})` : `rgba(10,7,3,${0.5 + a() * 0.4})`; gr.beginPath(); gr.ellipse(x, y, 0.4 + a() * 1.5, 0.4 + a() * 1.1, a() * 3, 0, Math.PI * 2); gr.fill(); }
    if (k % 2 === 0) { const x = 30 + a() * 165, y = 30 + a() * 165; gr.strokeStyle = "rgba(10,7,3,.75)"; gr.lineWidth = 0.7; gr.beginPath(); gr.moveTo(x, y); gr.bezierCurveTo(x + 12 * (a() - 0.5) * 2, y + 8, x - 10, y + 16 * a(), x + 14 * (a() - 0.5) * 2, y + 22); gr.stroke(); }
    imagenes["raya" + k] = r;
  }
  // "lluvia" de la película gastada (con lluvia de verdad): muchas rayas verticales que corren
  const ll = T.lienzo(225, 375), gl = T.g(ll), al = T.azar(55);
  for (let i = 0; i < 40; i++) { const x = al() * 225, y = al() * 150, l = 20 + al() * 70, col = al() < 0.7 ? `rgba(255,250,235,${0.25 + al() * 0.35})` : `rgba(15,10,5,${0.3 + al() * 0.3})`; for (const o of [0, 150, 300]) { gl.strokeStyle = col; gl.lineWidth = 0.5; gl.beginPath(); gl.moveTo(x, y + o); gl.lineTo(x, y + o + l); gl.stroke(); } }
  imagenes.lluvia = ll;

  // ---------- perforaciones: una banda que corre (se repite cada 34 px) ----------
  const banda = T.lienzo(46, 450 + 34), gp = T.g(banda);
  gp.fillStyle = T.lineal(gp, 0, 0, 46, 0, [[0, "#0b0907"], [0.5, "#1c1712"], [1, "#0b0907"]]); gp.fillRect(0, 0, 46, 484);
  for (let y = -17; y < 500; y += 34) {
    gp.fillStyle = "#e3d9c2"; T.caja(gp, 11, y + 8, 24, 18, 4); gp.fill();
    gp.fillStyle = "rgba(0,0,0,.35)"; T.caja(gp, 11, y + 8, 24, 3, 2); gp.fill();
    gp.fillStyle = "rgba(230,215,180,.5)"; gp.fillRect(3, y + 14, 3, 6);
  }
  gp.fillStyle = "rgba(255,240,200,.18)"; gp.fillRect(44.5, 0, 1.5, 484); gp.fillRect(0, 0, 1.5, 484);
  imagenes.banda = banda;
  // viñeta de noche (a media resolución)
  const v = T.lienzo(225, 225), gv = T.g(v);
  gv.fillStyle = T.radial(gv, 112, 112, 114, [[0, "rgba(8,5,2,.12)"], [0.45, "rgba(8,5,2,.3)"], [0.85, "rgba(4,2,0,.78)"], [1, "rgba(0,0,0,.92)"]]); gv.fillRect(0, 0, 225, 225);
  imagenes.noche = v;

  // ---------- escena ----------
  const baja = "([BATTERY_PERCENT] < 20)", cuadro = "floor([SECOND_MILLISECOND] * 12)";
  const negro = (nombre, expr) => `<PartDraw name="${nombre}" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#0A0704"/></Rectangle>${X.transform("alpha", expr)}</PartDraw>`;
  const proyectado = [
    X.imagen("fondo", "fondo"),
    X.imagen("barrido", "barrido", { x: C - 150, y: C - 150, w: 300, h: 300, extra: X.transform("angle", `${T.anim.ciclo(2)} * 360`) }),
    // los segundos: un arco que se va cerrando sobre el círculo de afuera
    `<PartDraw name="segundos" x="0" y="0" width="450" height="450"><Arc centerX="225" centerY="225" width="${R1 * 2}" height="${R1 * 2}" startAngle="0" endAngle="6" direction="CLOCKWISE"><Stroke color="#D8FFF6E0" thickness="3"/>${X.transform("endAngle", "[SECOND_MILLISECOND] * 6 + 0.5")}</Arc></PartDraw>`,
    X.texto("numero", 75, 122, 300, 196, X.plantilla("%d", ["[HOUR_0_23]"]), { fuente: "cartel", tam: 176, color: "#1E1912", alpha: 235 }),
    X.texto("pasos_r", 100, 64, 118, 18, "PASOS", { fuente: "maquina", tam: 13, color: "#231E16", alinear: "END" }),
    X.texto("pasos", 232, 64, 118, 18, X.plantilla("%d", ["[STEP_COUNT]"]), { fuente: "maquina", tam: 13, color: "#231E16", alinear: "START" }),
    ...X.cuadros("raya", "raya", 6, 0, 0, 450, 450, 12),
    T.clima.capa("llueve", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { y: -300, h: 750, dy: 300, ciclo: T.anim.ciclo(1) })]),
  ];
  const temblor = X.transform("y", `(${cuadro} % 6 == 0 ? 2 : 0) + (${cuadro} % 10 == 3 ? -1.5 : 0) + ${T.anim.onda(1)} * 0.6`) + X.transform("x", `${cuadro} % 15 == 7 ? 1.5 : 0`);
  const partes = [
    // el cuadro proyectado tiembla: un salto cada medio segundo y otro más chico cada tanto
    X.grupo("cuadro", proyectado, { extra: temblor }),
    X.cinta("banda_izq", "banda", { x: 14, y: -34, w: 46, h: 484, dy: 34, ciclo: T.anim.ciclo(1) }),
    X.cinta("banda_der", "banda", { x: 390, y: -34, w: 46, h: 484, dy: 34, ciclo: T.anim.ciclo(1, 0.5) }),
    T.luz.capaNoche("de_noche", [X.imagen("noche", "noche")], 215),
    // parpadeo del proyector (más fuerte con poca batería)
    negro("parpadeo", `(${cuadro} % 4 == 0 ? 20 : 0) + (${cuadro} % 9 == 5 ? 34 : 0) + (${baja} ? 55 + ${T.anim.onda(3)} * 25 : 0)`),
    // el cartel va por encima del parpadeo para que la hora se lea siempre
    X.grupo("cartel_g", [X.imagen("cartel", "cartel"),
    X.texto("hora", 112, 316, 226, 40, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "titulo", tam: 38, color: "#F7F0DC" }),
    X.texto("fecha", 112, 354, 226, 15, X.plantilla("%s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), { fuente: "maquina", tam: 10.5, color: "#CFC5AC", extra: X.transform("alpha", `${baja} || [WEATHER.IS_AVAILABLE] == 1 ? 0 : 255`) }),
    X.texto("fecha_t", 112, 354, 226, 15, X.plantilla("%s %d %s · %d°", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]", "[WEATHER.TEMPERATURE]"], true), { fuente: "maquina", tam: 10.5, color: "#CFC5AC", alpha: 0, extra: X.transform("alpha", `!${baja} && [WEATHER.IS_AVAILABLE] == 1 ? 255 : 0`) }),
    X.texto("aviso", 112, 354, 226, 15, "SE ACABA EL ROLLO", { fuente: "maquina", tam: 10.5, color: "#FFB07A", alpha: 0, extra: X.transform("alpha", `${baja} ? 255 : 0`) })], { extra: temblor }),
  ];
  const ambiente = [
    `<PartDraw name="aro_amb" x="0" y="0" width="450" height="450"><Ellipse x="${C - R1}" y="${C - R1}" width="${R1 * 2}" height="${R1 * 2}"><Stroke color="#4A4438" thickness="2"/></Ellipse><Line startX="${C - R1}" startY="225" endX="${C + R1}" endY="225"><Stroke color="#2E2A22" thickness="1"/></Line><Line startX="225" startY="${C - R1}" endX="225" endY="${C + R1}"><Stroke color="#2E2A22" thickness="1"/></Line></PartDraw>`,
    `<PartDraw name="tapa_amb" x="112" y="190" width="226" height="70"><Rectangle x="0" y="0" width="226" height="70"><Fill color="#000000"/></Rectangle></PartDraw>`,
    X.texto("hora_amb", 75, 190, 300, 70, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "titulo", tam: 60, color: "#C9BFA8" }),
  ];
  const LETRAS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚabcdefghijklmnñopqrstuvwxyzáéíóú0123456789:.·° ";
  return {
    ficha: { nombre: "Película", descripcion: "La cuenta regresiva de un rollo de cine viejo: el barrido gira, el cuadro tiembla, parpadea y se raya, las perforaciones corren a los costados y un arco marca los segundos. La hora va en un número enorme y completa en el cartel. De noche se cierra la viñeta, si llueve se llena de rayas y con poca batería se acaba el rollo.", estilo: "Animada", acento: "#D9CFB8" },
    tipo: "DIGITAL", comentario: "Cola de película: barrido con Transform en angle, rayas por cuadros, perforaciones en cinta, temblor y parpadeo con [SECOND_MILLISECOND]. Tipografías Anton, Oswald y Special Elite (OFL/Apache).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { cartel: { archivo: "anton.ttf", texto: "0123456789" }, titulo: { archivo: "oswald500.ttf", texto: "0123456789:" }, maquina: { archivo: "maquina.ttf", texto: LETRAS } },
  };
});
