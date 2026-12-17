// Vinilo: una bandeja giradiscos vista desde arriba. El disco gira (la etiqueta y las marcas del vinilo dan una
// vuelta cada 3 segundos), los puntos del estroboscopio se arrastran en el borde del plato, el brazo va entrando
// hacia el centro a medida que pasa la hora y el brillo de los surcos se mueve con la muñeca. La hora está grabada
// en el peso de aluminio que sujeta el disco. De noche queda sólo la luz tibia de una lámpara.
T.cara("vinilo", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const O = { x: 205, y: 238 }, P = { x: 360, y: 112 };   // centro del disco y eje del brazo
  const R = { plato: 176, disco: 166, surco1: 160, surco0: 94, etiqueta: 88, peso: 64 };
  const az = T.azar(33);

  // ---------- mueble de madera, plato y disco quieto ----------
  const c = T.lienzo(), g = T.g(c);
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#8a5630"], [0.5, "#6b3d1e"], [1, "#4a2710"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (let i = 0; i < 520; i++) {   // veta
    const y = az() * 450, a = az() * 0.16, osc = az() < 0.6; g.strokeStyle = osc ? `rgba(40,18,4,${a})` : `rgba(230,170,110,${a * 0.6})`; g.lineWidth = 0.5 + az() * 1.6;
    g.beginPath(); const f = az() * 6, amp = 2 + az() * 7; for (let x = -10; x <= 460; x += 12) g[x < 0 ? "moveTo" : "lineTo"](x, y + Math.sin(x / 70 + f) * amp + Math.sin(x / 23 + f * 2) * 1.2); g.stroke();
  }
  for (const [nx, ny] of [[96, 396], [402, 208]]) { g.strokeStyle = "rgba(40,18,4,.22)"; for (let r = 3; r < 26; r += 3.4) { g.lineWidth = 1; g.beginPath(); g.ellipse(nx, ny, r * 1.9, r, 0.2, 0, 6.3); g.stroke(); } }
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,230,190,.20)"], [0.4, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.35)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // plato de aluminio
  T.conSombra(g, () => { T.disco(g, O.x, O.y, R.plato); g.fillStyle = "#000"; g.fill(); }, { blur: 14, dx: 5, dy: 8, color: "rgba(0,0,0,.7)" });
  T.cepilladoCircular(g, R.disco - 2, R.plato, { base: "#a9adb2", cx: O.x, cy: O.y, lineas: 26, contraste: 0.8 });
  g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1; T.disco(g, O.x, O.y, R.plato - 0.6); g.stroke();
  g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1.4; T.disco(g, O.x, O.y, R.disco + 1); g.stroke();
  // disco: negro, con los surcos y las separaciones entre temas
  T.disco(g, O.x, O.y, R.disco); g.fillStyle = T.radial(g, O.x, O.y, R.disco, [[0, "#0c0c0e"], [0.6, "#111114"], [1, "#060607"]]); g.fill();
  for (let r = R.surco0; r < R.surco1; r += 0.9) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${0.02 + az() * 0.05})` : `rgba(0,0,0,${0.2 + az() * 0.3})`; g.lineWidth = 0.6; T.disco(g, O.x, O.y, r); g.stroke(); }
  for (const r of [108, 121.5, 133, 147]) { g.strokeStyle = "rgba(0,0,0,.75)"; g.lineWidth = 2.2; T.disco(g, O.x, O.y, r); g.stroke(); g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 0.7; T.disco(g, O.x, O.y, r + 1.4); g.stroke(); }
  g.strokeStyle = "rgba(255,255,255,.10)"; g.lineWidth = 1; T.disco(g, O.x, O.y, R.disco - 1); g.stroke();
  // brillo fijo de los surcos (la luz viene de arriba a la izquierda)
  g.save(); T.aro(g, O.x, O.y, R.surco0, R.surco1); g.clip("evenodd");
  g.fillStyle = T.conico(g, O.x, O.y, -45, [[0, "rgba(255,255,255,.13)"], [0.06, "rgba(255,255,255,.03)"], [0.14, "rgba(255,255,255,0)"], [0.42, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.09)"], [0.58, "rgba(255,255,255,0)"], [0.86, "rgba(255,255,255,0)"], [0.94, "rgba(255,255,255,.03)"], [1, "rgba(255,255,255,.13)"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  // base del brazo, apoyo, palanca y botones
  const cromo = (x, y, r) => { T.conSombra(g, () => { T.disco(g, x, y, r); g.fillStyle = "#000"; g.fill(); }, { blur: 6, dx: 2, dy: 4 }); T.disco(g, x, y, r); g.fillStyle = T.conico(g, x, y, -45, [[0, "#f4f5f6"], [0.12, "#9aa0a6"], [0.25, "#e6e8ea"], [0.38, "#70777e"], [0.5, "#f0f1f2"], [0.62, "#8b9299"], [0.75, "#dfe2e4"], [0.88, "#6b727a"], [1, "#f4f5f6"]]); g.fill(); g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1; g.stroke(); };
  cromo(P.x, P.y, 27); T.disco(g, P.x, P.y, 19); g.fillStyle = "#1a1b1d"; g.fill();
  // apoyo del brazo
  T.conSombra(g, () => { T.caja(g, 388, 262, 18, 30, 5); g.fillStyle = "#18191b"; g.fill(); }, { blur: 5, dx: 2, dy: 3 });
  T.caja(g, 391, 266, 12, 8, 3); g.fillStyle = "#3a3c40"; g.fill();
  // botones 33 / 45 y luz de encendido
  [["33", 352, 356], ["45", 384, 328]].forEach(([n, x, y]) => {
    T.conSombra(g, () => { T.disco(g, x, y, 13); g.fillStyle = "#000"; g.fill(); }, { blur: 4, dx: 1.5, dy: 2.5 });
    T.disco(g, x, y, 13); g.fillStyle = T.radial(g, x, y, 14, [[0, "#3a3c40"], [1, "#101113"]], x - 4, y - 5); g.fill();
    g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 1; T.disco(g, x, y, 12.2); g.stroke();
    T.texto(g, n, x, y + 0.5, { fuente: "barlow600", tam: 10, color: n === "33" ? "#ffb36b" : "#8d9197" });
  });
  T.disco(g, 318, 392, 5.5); g.fillStyle = "#1a0503"; g.fill(); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 1; g.stroke();
  // chapa de bronce para la fecha
  T.conSombra(g, () => { T.caja(g, 78, 60, 76, 24, 3); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 2 });
  T.caja(g, 78, 60, 76, 24, 3); g.fillStyle = T.lineal(g, 78, 60, 154, 84, T.ORO); g.fill();
  T.caja(g, 80.5, 62.5, 71, 19, 2); g.strokeStyle = "rgba(60,35,0,.5)"; g.lineWidth = 0.8; g.stroke();
  for (const [x, y] of [[83, 72], [149, 72]]) { T.disco(g, x, y, 1.6); g.fillStyle = "rgba(60,35,0,.7)"; g.fill(); }
  T.grano(c, 2.2, 4);
  imagenes.fondo = c;

  // ---------- lo que gira ----------
  // marcas del vinilo: polvo, rayitas y una ondulación del prensado (sin esto no se nota que el disco gira)
  { const k = T.lienzo(332, 332), gk = T.g(k), r = T.azar(12), m = 166;
    gk.save(); T.aro(gk, m, m, R.surco0, R.surco1); gk.clip("evenodd");
    gk.fillStyle = T.conico(gk, m, m, 20, [[0, "rgba(255,255,255,.10)"], [0.05, "rgba(255,255,255,0)"], [0.30, "rgba(255,255,255,0)"], [0.34, "rgba(255,255,255,.07)"], [0.38, "rgba(255,255,255,0)"], [0.7, "rgba(255,255,255,0)"], [0.73, "rgba(255,255,255,.05)"], [0.76, "rgba(255,255,255,0)"], [0.95, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,.10)"]]);
    gk.fillRect(0, 0, 332, 332);
    for (let i = 0; i < 70; i++) { const a = r() * 6.28, rr = R.surco0 + r() * (R.surco1 - R.surco0); gk.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.4})`; gk.fillRect(m + Math.cos(a) * rr, m + Math.sin(a) * rr, 1, 1); }
    for (let i = 0; i < 9; i++) { const a = r() * 6.28, rr = R.surco0 + 6 + r() * 56, l = 0.05 + r() * 0.25; gk.strokeStyle = `rgba(255,255,255,${0.08 + r() * 0.12})`; gk.lineWidth = 0.7; gk.beginPath(); gk.arc(m, m, rr, a, a + l); gk.stroke(); }
    gk.restore(); imagenes.marcas = k; }
  // etiqueta: dos colores, aros y letras en arco
  { const t = 180, k = T.lienzo(t, t), gk = T.g(k), m = t / 2 + 0.6;
    T.disco(gk, m, m, R.etiqueta); gk.fillStyle = "#e8dcc0"; gk.fill();
    gk.save(); T.disco(gk, m, m, R.etiqueta); gk.clip();
    gk.fillStyle = "#d1432a"; gk.beginPath(); gk.moveTo(m, m); gk.arc(m, m, 100, T.rad(200), T.rad(340)); gk.closePath(); gk.fill();
    gk.fillStyle = "#1d6f7a"; gk.beginPath(); gk.moveTo(m, m); gk.arc(m, m, 100, T.rad(20), T.rad(160)); gk.closePath(); gk.fill();
    gk.fillStyle = T.lineal(gk, 0, 0, t, t, [[0, "rgba(255,255,255,.22)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.25)"]]); gk.fillRect(0, 0, t, t);
    gk.restore();
    gk.strokeStyle = "rgba(20,12,6,.75)"; gk.lineWidth = 1; T.disco(gk, m, m, R.etiqueta - 3); gk.stroke(); T.disco(gk, m, m, R.peso + 3); gk.stroke();
    T.textoArco(gk, "ALTA FIDELIDAD · ESTÉREO", 75, 0, { fuente: "barlow600", tam: 10.5, color: "#fff4dc", espaciado: 2.2, cx: m, cy: m });
    T.textoArco(gk, "LADO A · 33 ⅓ RPM", 75, 180, { fuente: "barlow600", tam: 10.5, color: "#fff4dc", espaciado: 2.6, abajo: true, cx: m, cy: m });
    T.grano(k, 3, 2); imagenes.etiqueta = k; }
  // puntos del estroboscopio en el canto del plato (uno cada 3°)
  { const t = 356, k = T.lienzo(t, t), gk = T.g(k), m = t / 2;
    for (let a = 0; a < 360; a += 3) { const [x, y] = T.pol(171.2, a, m, m); T.girado(gk, a, () => { gk.fillStyle = "rgba(20,22,26,.85)"; gk.fillRect(m - 1.8, m - 171.2 - 2.4, 3.6, 4.8); }, m, m); void x; void y; }
    imagenes.estrobo = k; }
  // brillo que se mueve con la muñeca
  { const k = T.lienzo(332, 332), gk = T.g(k), m = 166;
    gk.save(); T.aro(gk, m, m, R.surco0, R.surco1); gk.clip("evenodd");
    gk.fillStyle = T.conico(gk, m, m, -45, [[0, "rgba(255,255,255,.30)"], [0.035, "rgba(255,255,255,.08)"], [0.08, "rgba(255,255,255,0)"], [0.45, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.20)"], [0.55, "rgba(255,255,255,0)"], [0.92, "rgba(255,255,255,0)"], [0.965, "rgba(255,255,255,.08)"], [1, "rgba(255,255,255,.30)"]]);
    gk.fillRect(0, 0, 332, 332); gk.restore(); imagenes.brillo = k; }

  // ---------- peso de aluminio (quieto: es redondo, no se nota que gira) ----------
  { const t = 140, k = T.lienzo(t, t), gk = T.g(k), m = t / 2;
    T.conSombra(gk, () => { T.disco(gk, m, m, R.peso); gk.fillStyle = "#000"; gk.fill(); }, { blur: 5, dx: 2, dy: 3, color: "rgba(0,0,0,.6)" });
    T.cepilladoCircular(gk, 0, R.peso, { base: "#c3c7cb", cx: m, cy: m, lineas: 70, contraste: 0.55 });
    // canto moleteado
    for (let a = 0; a < 360; a += 4) T.girado(gk, a, () => { gk.fillStyle = a % 8 ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.4)"; gk.fillRect(m - 0.8, m - R.peso, 1.6, 5); }, m, m);
    gk.strokeStyle = "rgba(0,0,0,.4)"; gk.lineWidth = 1; T.disco(gk, m, m, R.peso - 6); gk.stroke();
    gk.strokeStyle = "rgba(255,255,255,.7)"; gk.lineWidth = 1; T.disco(gk, m, m, R.peso - 7.2); gk.stroke();
    imagenes.peso = k; }

  // ---------- brazo (apunta hacia abajo; gira sobre su eje) ----------
  const B = { w: 110, h: 270, px: 55, py: 60, largo: 188 };
  const brazo = T.lienzo(B.w, B.h), gb = T.g(brazo), bx = B.px;
  // contrapeso
  gb.fillStyle = T.lineal(gb, bx - 17, 0, bx + 17, 0, [[0, "#2a2c30"], [0.3, "#8d9399"], [0.5, "#d9dcdf"], [0.7, "#6b7178"], [1, "#1c1d20"]]); T.caja(gb, bx - 17, 16, 34, 30, 4); gb.fill();
  gb.fillStyle = "rgba(0,0,0,.4)"; for (let y = 19; y < 44; y += 3) gb.fillRect(bx - 17, y, 34, 0.8);
  // caño
  gb.fillStyle = T.lineal(gb, bx - 4, 0, bx + 4, 0, [[0, "#5d646b"], [0.35, "#f4f5f6"], [0.6, "#aeb4ba"], [1, "#3c4147"]]); gb.fillRect(bx - 3.5, 44, 7, 170);
  // eje
  T.disco(gb, bx, B.py, 15); gb.fillStyle = T.conico(gb, bx, B.py, -45, [[0, "#f4f5f6"], [0.25, "#8b9299"], [0.5, "#eef0f1"], [0.75, "#6b727a"], [1, "#f4f5f6"]]); gb.fill();
  gb.strokeStyle = "rgba(0,0,0,.5)"; gb.lineWidth = 1; gb.stroke(); T.disco(gb, bx, B.py, 6); gb.fillStyle = "#1c1d20"; gb.fill();
  // cabezal: girado para quedar tangente al surco
  gb.save(); gb.translate(bx, 212); gb.rotate(T.rad(20));
  gb.fillStyle = T.lineal(gb, -13, 0, 13, 0, [[0, "#15161a"], [0.4, "#4a4d53"], [1, "#0c0d0f"]]); gb.beginPath(); gb.moveTo(-5, -6); gb.lineTo(5, -6); gb.lineTo(12, 8); gb.lineTo(12, 44); gb.lineTo(-12, 44); gb.lineTo(-12, 8); gb.closePath(); gb.fill();
  gb.strokeStyle = "rgba(255,255,255,.25)"; gb.lineWidth = 0.8; gb.stroke();
  gb.fillStyle = "#c8452c"; gb.fillRect(-9, 26, 18, 14);   // cápsula
  gb.fillStyle = "rgba(255,255,255,.3)"; gb.fillRect(-9, 26, 18, 2);
  gb.strokeStyle = "#c9ced3"; gb.lineWidth = 2.4; gb.lineCap = "round"; gb.beginPath(); gb.moveTo(12, 14); gb.lineTo(26, 6); gb.stroke();   // uñero
  gb.restore();
  imagenes.brazo = brazo;
  { const s = T.lienzo(B.w, B.h), gs = T.g(s); gs.filter = "blur(4px)"; gs.drawImage(brazo, 0, 0); gs.filter = "none"; gs.globalCompositeOperation = "source-in"; gs.fillStyle = "rgba(0,0,0,.5)"; gs.fillRect(0, 0, B.w, B.h); imagenes.brazo_s = s; }

  // ---------- luz de encendido y lámpara de noche ----------
  { const k = T.lienzo(44, 44), gk = T.g(k); gk.fillStyle = T.radial(gk, 22, 22, 22, [[0, "rgba(255,120,60,1)"], [0.2, "rgba(255,70,30,.85)"], [0.5, "rgba(255,50,20,.25)"], [1, "rgba(255,40,10,0)"]]); gk.fillRect(0, 0, 44, 44); imagenes.led = k; }
  { const k = T.lienzo(), gk = T.g(k);
    T.disco(gk, C, C, 225); gk.fillStyle = T.radial(gk, 150, 130, 380, [[0, "rgba(40,18,0,.12)"], [0.35, "rgba(20,8,0,.45)"], [0.7, "rgba(8,3,0,.74)"], [1, "rgba(0,0,0,.9)"]]); gk.fill();
    gk.fillStyle = T.radial(gk, 150, 130, 230, [[0, "rgba(255,170,80,.16)"], [1, "rgba(255,170,80,0)"]]); gk.fill();
    imagenes.lampara = RT_tercio(k); }

  // ---------- escena ----------
  const GIRO = `360 * ${T.anim.ciclo(3)}`;
  const ANG = "5.5 + [MINUTE_SECOND] / 60 * 16.9";   // el brazo: de afuera (en punto) hacia la etiqueta (y 59)
  const centrada = (nombre, recurso, tam, extra, mas = {}) => X.imagen(nombre, recurso, { x: Math.round(O.x - tam / 2), y: Math.round(O.y - tam / 2), w: tam, h: tam, extra, ...mas });
  const brazoParte = (nombre, recurso, dx, dy) => X.imagen(nombre, recurso, { x: P.x - B.px + dx, y: P.y - B.py + dy, w: B.w, h: B.h, pivotX: 0.5, pivotY: (B.py / B.h).toFixed(4),
    extra: X.transform("angle", ANG) + X.transform("y", `${P.y - B.py + dy} + ${T.anim.onda(3)} * 0.7`) });
  const grabado = (nombre, x, y, w, h, contenido, tam, fuente) => [
    X.texto(nombre + "_l", x + 1, y + 1, w, h, contenido, { fuente, tam, color: "#FFFFFF", alinear: "CENTER", alpha: 190 }),
    X.texto(nombre, x, y, w, h, contenido, { fuente, tam, color: "#17181A", alinear: "CENTER" })];
  const partes = [X.imagen("fondo", "fondo"),
    centrada("estrobo", "estrobo", 356, X.transform("angle", `3 * ${T.anim.ciclo(1)}`)),
    centrada("marcas", "marcas", 332, X.transform("angle", GIRO)),
    centrada("etiqueta", "etiqueta", 180, X.transform("angle", GIRO)),
    centrada("brillo", "brillo", 332, `<Gyro angle="clamp([ACCELEROMETER_ANGLE_X], -40, 40) * 0.7"/>`),
    centrada("peso", "peso", 140, ""),
    ...grabado("hora", O.x - 62, O.y - 30, 124, 60, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), 50, "cifras"),
    ...grabado("fecha", 80, 62, 72, 20, X.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), 13, "chapa"),
    X.imagen("lampara", "lampara", { alpha: 0, extra: X.transform("alpha", T.luz.noche(255)) }),
    brazoParte("brazo_s", "brazo_s", 7, 11), brazoParte("brazo", "brazo", 0, 0),
    X.imagen("led", "led", { x: 296, y: 370, w: 44, h: 44, extra: X.transform("alpha", `185 + ${T.anim.onda(4)} * 70`) }),
  ];
  const aro = (nombre, r, color, grosor) => `<PartDraw ${X.attrs({ name: nombre, x: O.x - r - 2, y: O.y - r - 2, width: 2 * r + 4, height: 2 * r + 4 })}><Ellipse x="2" y="2" width="${2 * r}" height="${2 * r}"><Stroke color="${color}" thickness="${grosor}"/></Ellipse></PartDraw>`;
  const ambiente = [aro("disco_amb", R.disco, "#3A3A40", 2), aro("etiqueta_amb", R.etiqueta, "#5A3A30", 2), aro("peso_amb", R.peso, "#4A4C50", 1.5),
    X.texto("hora_amb", O.x - 62, O.y - 30, 124, 60, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "cifras", tam: 50, color: "#D8DCE0", alinear: "CENTER" })];
  return {
    ficha: { nombre: "Vinilo", descripcion: "Una bandeja giradiscos desde arriba: el disco gira, los puntos del estroboscopio se arrastran en el borde del plato y el brazo va entrando hacia el centro a medida que pasa la hora. El brillo de los surcos se mueve con la muñeca y de noche queda la luz tibia de una lámpara. La hora, grabada en el peso de aluminio del centro.", estilo: "Animada", acento: "#D1432A" },
    tipo: "DIGITAL", comentario: "Giradiscos: etiqueta y marcas que giran con el segundero fino, brazo que avanza con los minutos, brillo con giroscopio y lámpara de noche (Barlow Condensed, licencia OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { cifras: { archivo: "barlowcond600.ttf", texto: "0123456789:" }, chapa: { archivo: "barlow600.ttf", texto: "0123456789 .ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚabcdefghijklmnñopqrstuvwxyzáéíóú" } },
  };
});
