// Robot: un robotito de chapa que mira. Un ojo es la hora y el otro los minutos; parpadea, sigue la muñeca, tiene sueño
// de noche y se le nota la batería en la boca y en la cara.
T.cara("robot", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(27);
  const c = T.lienzo(), g = T.g(c);
  // fondo: taller con chapas y herramientas en penumbra
  g.fillStyle = T.radial(g, C, 200, 250, [[0, "#3a4d6b"], [0.6, "#1c2840"], [1, "#0a0f1c"]]); g.fillRect(0, 0, 450, 450);
  g.strokeStyle = "rgba(150,190,240,.09)"; g.lineWidth = 1; for (let i = 0; i <= 450; i += 30) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 450); g.moveTo(0, i); g.lineTo(450, i); g.stroke(); }
  g.strokeStyle = "rgba(170,205,250,.16)"; g.lineWidth = 1.4; for (const [x, y, r, n] of [[52, 128, 26, 10], [396, 120, 32, 12], [410, 332, 24, 9], [36, 326, 30, 11]]) { g.beginPath(); for (let i = 0; i < n * 4; i++) { const q = i % 4 < 2 ? r : r * 0.8, [px, py] = T.pol(q, (i * 360) / (n * 4), x, y); g[i ? "lineTo" : "moveTo"](px, py); } g.closePath(); g.stroke(); T.disco(g, x, y, r * 0.35); g.stroke(); }
  const chapa = (trazo, [x, y, w, h], cols, { sombra = true } = {}) => {
    if (sombra) T.conSombra(g, () => { trazo(); g.fillStyle = "#000"; g.fill(); }, { blur: 14, dx: 5, dy: 9, color: "rgba(0,0,0,.65)" });
    trazo(); g.fillStyle = T.lineal(g, x, y, x + w * 0.7, y + h, [[0, cols[0]], [0.4, cols[1]], [1, cols[2]]]); g.fill();
    g.save(); trazo(); g.clip(); g.shadowColor = "rgba(255,255,255,.7)"; g.shadowBlur = 8; g.shadowOffsetX = 4; g.shadowOffsetY = 5; g.strokeStyle = cols[1]; g.lineWidth = 3; trazo(); g.stroke(); g.shadowColor = "rgba(0,0,0,.6)"; g.shadowOffsetX = -5; g.shadowOffsetY = -7; g.shadowBlur = 12; trazo(); g.stroke(); g.restore();
  };
  const TURQ = ["#8feadd", "#3fb5ac", "#1a6a70"], CREMA = ["#fff8e4", "#e9d9b4", "#a78f62"], NAR = ["#ffc07a", "#ee7f3a", "#9c4212"];
  const tornillo = (x, y, r = 4) => { T.disco(g, x, y, r); g.fillStyle = T.radial(g, x, y, r, [[0, "#fff"], [0.6, "#b9c2ca"], [1, "#59636c"]], x - 1.4, y - 1.4); g.fill(); g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1; const a = az() * 3; g.beginPath(); g.moveTo(x - Math.cos(a) * r * 0.7, y - Math.sin(a) * r * 0.7); g.lineTo(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7); g.stroke(); };
  // cuello de resorte y hombros
  chapa(() => { g.beginPath(); g.moveTo(66, 460); g.bezierCurveTo(74, 398, 130, 386, C, 386); g.bezierCurveTo(320, 386, 376, 398, 384, 460); g.closePath(); }, [66, 386, 318, 70], TURQ);
  for (let i = 0; i < 5; i++) { T.caja(g, 186, 350 + i * 9, 78, 10, 5); g.fillStyle = T.lineal(g, 186, 0, 264, 0, [[0, "#6b757e"], [0.25, "#f3f6f8"], [0.6, "#98a2aa"], [1, "#363e46"]]); g.fill(); }
  // antena (la lamparita va aparte)
  g.fillStyle = T.lineal(g, C - 4, 0, C + 4, 0, [[0, "#f3f6f8"], [1, "#59636c"]]); g.fillRect(C - 3, 44, 6, 42); chapa(() => T.caja(g, C - 24, 74, 48, 18, 7), [C - 24, 74, 48, 18], NAR);
  // orejas
  for (const s of [-1, 1]) { const x = C + s * 183; chapa(() => T.caja(g, x - 20, 180, 40, 82, 14), [x - 20, 180, 40, 82], NAR); g.fillStyle = "rgba(60,20,0,.45)"; for (let i = 0; i < 4; i++) { T.caja(g, x - 11, 196 + i * 14, 22, 5, 2.5); g.fill(); } }
  // cabeza
  const cab = () => T.caja(g, 52, 88, 346, 272, 84);
  chapa(cab, [52, 88, 346, 272], TURQ);
  g.save(); cab(); g.clip(); g.fillStyle = "rgba(255,255,255,.2)"; g.beginPath(); g.ellipse(160, 108, 92, 17, -0.08, 0, 7); g.fill(); for (let i = 0; i < 90; i++) { const x = 60 + az() * 330, y = 92 + az() * 262, l = 3 + az() * 13; g.strokeStyle = `rgba(255,255,255,${az() * 0.14})`; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y - l * 0.3); g.stroke(); } g.restore();
  for (const [x, y] of [[104, 122], [346, 122], [104, 328], [346, 328]]) tornillo(x, y, 5);
  // máscara crema con los dos ojos y la boca
  const mas = () => T.caja(g, 74, 122, 302, 206, 66); T.caja(g, 71, 119, 308, 212, 69); g.fillStyle = "rgba(4,40,44,.75)"; g.fill(); chapa(mas, [74, 122, 302, 206], CREMA, { sombra: false });
  const OJO = [{ x: 153, y: 198 }, { x: 297, y: 198 }], RO = 62;
  for (const o of OJO) { T.conSombra(g, () => { T.disco(g, o.x, o.y, RO + 7); g.fillStyle = "#000"; g.fill(); }, { blur: 7, dx: 2, dy: 4, color: "rgba(60,40,10,.7)" }); T.disco(g, o.x, o.y, RO + 7); g.fillStyle = T.conico(g, o.x, o.y, -45, [[0, "#fff"], [0.2, "#9aa4ac"], [0.45, "#4b545c"], [0.55, "#eef2f4"], [0.8, "#59636c"], [1, "#fff"]]); g.fill(); T.hundido(g, () => T.disco(g, o.x, o.y, RO), { fondo: "#03141c", prof: 4, cx: o.x, cy: o.y, r: RO }); }
  // cachetes
  for (const x of [104, 346]) { g.fillStyle = T.radial(g, x, 276, 21, [[0, "rgba(240,110,90,.62)"], [1, "rgba(240,110,90,0)"]]); T.disco(g, x, 276, 21); g.fill(); }
  // boca hundida
  T.hundido(g, (m = 0) => T.caja(g, 153 - m, 278 - m, 144 + 2 * m, 34 + 2 * m, 17), { fondo: "#07161c", prof: 3 }); T.caja(g, 153, 278, 144, 34, 17); g.strokeStyle = "rgba(90,70,30,.7)"; g.lineWidth = 2; g.stroke();
  // chapita del pecho para la fecha
  T.caja(g, 175, 403, 100, 30, 7); g.fillStyle = "#0a1f26"; g.fill(); g.strokeStyle = "#d9e2e6"; g.lineWidth = 1.6; g.stroke();
  imagenes.robot = CL_P.redondo(c);
  // ---------- ojo: iris de luz (se mueve con la muñeca) y vidrio ----------
  const iris = (h) => { const p = T.lienzo(124, 124), k = T.g(p); T.disco(k, 62, 62, 58); k.fillStyle = T.radial(k, 62, 62, 58, [[0, `hsl(${h} 90% 34%)`], [0.62, `hsl(${h} 95% 24%)`], [0.86, `hsl(${h} 100% 46%)`], [0.93, `hsl(${h} 100% 68%)`], [1, `hsla(${h} 100% 50% / 0)`]]); k.fill(); k.strokeStyle = `hsla(${h} 100% 70% / .16)`; k.lineWidth = 1; for (let i = 0; i < 60; i++) { k.beginPath(); k.moveTo(...T.pol(36, i * 6, 62, 62)); k.lineTo(...T.pol(53, i * 6, 62, 62)); k.stroke(); } return p; };
  imagenes.iris = iris(188); imagenes.iris_bajo = iris(8);
  const vi = T.lienzo(130, 130), kv = T.g(vi); T.disco(kv, 65, 65, 61); kv.save(); kv.clip(); kv.fillStyle = "rgba(255,255,255,.2)"; kv.beginPath(); kv.ellipse(50, 28, 34, 15, -0.45, 0, 7); kv.fill(); kv.fillStyle = "rgba(0,0,0,.1)"; for (let y = 4; y < 130; y += 3) kv.fillRect(0, y, 130, 1); kv.fillStyle = "rgba(255,255,255,.9)"; kv.beginPath(); kv.ellipse(34, 32, 8, 5, -0.7, 0, 7); kv.fill(); T.disco(kv, 95, 100, 3); kv.fillStyle = "rgba(255,255,255,.5)"; kv.fill(); kv.restore(); imagenes.vidrio = vi;
  // párpado de chapa: cinco posiciones (0 abierto … 4 cerrado), recortado al ojo
  for (let i = 1; i <= 4; i++) { const p = T.lienzo(130, 130), k = T.g(p); T.disco(k, 65, 65, 62); k.save(); k.clip(); const h = [0, 31, 66, 96, 134][i]; k.fillStyle = T.lineal(k, 0, 0, 0, h, [[0, "#1f7d80"], [0.7, "#49c2b8"], [1, "#8feadd"]]); k.beginPath(); k.moveTo(0, 0); k.lineTo(130, 0); k.lineTo(130, h - 8); k.quadraticCurveTo(65, h + 10, 0, h - 8); k.fill(); k.strokeStyle = "rgba(4,40,44,.85)"; k.lineWidth = 2.6; k.beginPath(); k.moveTo(0, h - 8); k.quadraticCurveTo(65, h + 10, 130, h - 8); k.stroke(); k.restore(); imagenes["parp" + i] = p; }
  // cejas de chapa: contentas o preocupadas
  const ceja = (inv) => { const p = T.lienzo(110, 44), k = T.g(p); if (inv) { k.translate(110, 0); k.scale(-1, 1); } k.lineCap = "round"; k.strokeStyle = "rgba(60,40,10,.4)"; k.lineWidth = 9; k.beginPath(); k.moveTo(16, 31); k.quadraticCurveTo(54, 8, 94, 27); k.stroke(); k.strokeStyle = "#1c4d55"; k.beginPath(); k.moveTo(14, 28); k.quadraticCurveTo(52, 5, 92, 24); k.stroke(); k.strokeStyle = "rgba(170,240,235,.55)"; k.lineWidth = 2; k.beginPath(); k.moveTo(15, 25.5); k.quadraticCurveTo(52, 3, 91, 21.5); k.stroke(); return p; };
  imagenes.ceja_i = ceja(0); imagenes.ceja_d = ceja(1);
  // boca: diez barritas de batería; y la lamparita de la antena según el clima
  const lampara = (h, s = 95, l = 58) => { const p = T.lienzo(80, 80), k = T.g(p); k.fillStyle = T.radial(k, 40, 40, 40, [[0, `hsla(${h} ${s}% ${l}% / .85)`], [0.35, `hsla(${h} ${s}% ${l}% / .4)`], [1, `hsla(${h} ${s}% ${l}% / 0)`]]); k.fillRect(0, 0, 80, 80); T.disco(k, 40, 40, 13); k.fillStyle = T.radial(k, 40, 40, 14, [[0, "#fff"], [0.4, `hsl(${h} ${s}% ${l + 12}%)`], [1, `hsl(${h} ${s}% ${l - 28}%)`]], 36, 35); k.fill(); return p; };
  imagenes.lamp = lampara(35); imagenes.lamp_agua = lampara(205); imagenes.lamp_nieve = lampara(195, 40, 80); imagenes.lamp_rayo = lampara(285);
  // zetas de sueño
  const ze = T.lienzo(70, 70), kz = T.g(ze); T.texto(kz, "z", 16, 52, { fuente: "fredoka600", tam: 22, color: "#bfeaf0" }); T.texto(kz, "z", 34, 36, { fuente: "fredoka600", tam: 28, color: "#d9f4f7" }); T.texto(kz, "Z", 54, 16, { fuente: "fredoka600", tam: 30, color: "#ffffff" }); imagenes.zeta = ze;
  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.lineWidth = 1.6; ga.strokeStyle = "#3d8f8c"; T.caja(ga, 52, 88, 346, 272, 84); ga.stroke(); ga.strokeStyle = "#6fc6cc"; for (const o of OJO) { T.disco(ga, o.x, o.y, RO); ga.stroke(); } ga.strokeStyle = "#8a7a58"; T.caja(ga, 153, 278, 144, 34, 17); ga.stroke(); ga.strokeStyle = "#a8683c"; T.disco(ga, C, 36, 9); ga.stroke(); ga.beginPath(); ga.moveTo(C, 45); ga.lineTo(C, 88); ga.stroke(); imagenes.amb = a;

  const B = "[BATTERY_PERCENT]", H = "[HOUR_0_23]", sueno = `(${H} >= 23 || ${H} == 0 || 6 > ${H})`, s = "[SECOND_MILLISECOND]";
  // parpadeo: cada 5 s, 0,3 s; y uno doble cada 15
  const f = `fract(${s} / 5) * 5`, f2 = `fract(${s} / 15) * 15`;
  const tri = (v, t0) => `clamp(1 - abs(${v} - ${t0}) / 0.16, 0, 1)`;
  const cierre = `clamp(${tri(f, 3)} + ${tri(f2, 8.45)}, 0, 1)`, base = `((${sueno} || 16 > ${B}) ? 0.25 : 0)`;
  const nivel = `floor(clamp(${base} + ${cierre}, 0, 1) * 4 + 0.4)`;
  const mira = X.gyro(0.22, 0.22);
  const ojo = (i, expr) => { const o = OJO[i], n = "o" + i; return [
    X.grupo(n + "_g", [X.imagen(n + "_iris", "iris", { x: 3, y: 3, w: 124, h: 124 }), X.imagen(n + "_rojo", "iris_bajo", { x: 3, y: 3, w: 124, h: 124, alpha: 0, extra: X.transform("alpha", `${B} > 15 ? 0 : 255`) }),
      X.texto(n + "_t", 0, 22, 130, 86, `<OutGlow color="#AA6FF3FF" radius="8">${X.plantilla("%02d", [expr])}</OutGlow>`, { fuente: "letra", tam: 76, color: "#F2FEFF" })], { x: o.x - 65, y: o.y - 65, width: 130, height: 130, extra: mira }),
    X.imagen(n + "_v", "vidrio", { x: o.x - 65, y: o.y - 65, w: 130, h: 130 }),
    ...[1, 2, 3, 4].map((k) => X.imagen(n + "_p" + k, "parp" + k, { x: o.x - 65, y: o.y - 65, w: 130, h: 130, alpha: 0, extra: X.transform("alpha", `${nivel} == ${k} ? 255 : 0`) }))]; };
  const barra = (i) => { const ref = `(${B} > ${i * 10} ? 1 : 0)`, x = 164 + i * 12.6; return `<PartDraw name="b${i}" x="${Math.round(x)}" y="283" width="9" height="24"><RoundRectangle x="0" y="0" width="9" height="24" cornerRadiusX="3" cornerRadiusY="3"><Fill color="${i < 2 ? "#FFFF6A4A" : i < 4 ? "#FFFFC24A" : "#FF6FF3C0"}"/></RoundRectangle>${X.transform("alpha", `${ref} * (215 + ${T.anim.onda(3, i / 10)} * 40)`)}</PartDraw>`; };
  const lamp = (n, r, si) => X.imagen(n, r, { x: C - 40, y: -4, w: 80, h: 80, alpha: 0, extra: X.transform("alpha", `${si} ? 175 + ${T.anim.onda(2)} * 80 : 0`) });
  const agua = T.clima.es(T.clima.LLUVIA), nieve = T.clima.es(T.clima.NIEVE), rayo = T.clima.es(T.clima.TORMENTA);
  const cejaY = `${T.anim.onda(6)} * 2 - ${tri(f, 1)} * 6`;
  const partes = [
    X.imagen("robot", "robot"), lamp("l0", "lamp", `!(${agua} || ${nieve} || ${rayo})`), lamp("l1", "lamp_agua", agua), lamp("l2", "lamp_nieve", nieve), lamp("l3", "lamp_rayo", rayo),
    ...ojo(0, "[HOUR_0_23]"), ...ojo(1, "[MINUTE]"),
    X.imagen("ceja_i", "ceja_i", { x: 98, y: 100, w: 110, h: 44, extra: X.transform("y", `100 + ${cejaY}`) + X.transform("angle", `${B} > 15 ? 0 : -16`) }), X.imagen("ceja_d", "ceja_d", { x: 242, y: 100, w: 110, h: 44, extra: X.transform("y", `100 + ${cejaY}`) + X.transform("angle", `${B} > 15 ? 0 : 16`) }),
    ...Array.from({ length: 10 }, (_, i) => barra(i)),
    X.texto("fecha", 175, 403, 100, 30, X.plantilla("%d/%d", ["[DAY]", "[MONTH]"]), { fuente: "letra", tam: 22, color: "#8FEADD" }),
    X.imagen("zeta", "zeta", { x: 318, y: 60, w: 70, h: 70, alpha: 0, extra: X.transform("alpha", `${sueno} ? (1 - ${T.anim.ciclo(5)}) * 255 : 0`) + X.transform("y", `70 - (${T.anim.ciclo(5)}) * 34`) + X.transform("x", `316 + ${T.anim.onda(5)} * 6`) }),
  ];
  const ta = (i, e) => X.texto("a" + i, OJO[i].x - 65, OJO[i].y - 43, 130, 86, X.plantilla("%02d", [e]), { fuente: "letra", tam: 76, color: "#BFEFF3" });
  return {
    ficha: { nombre: "Robot", descripcion: "Un robotito de chapa que te mira: un ojo es la hora y el otro los minutos. Parpadea, sigue tu muñeca, se duerme de noche y la boca muestra la batería; la lamparita cambia de color con el clima.", estilo: "Animada", acento: "#3FB5AC" },
    tipo: "DIGITAL", comentario: "Ojos con la hora, párpados por cuadros, mirada con Gyro y boca de batería.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), ta(0, "[HOUR_0_23]"), ta(1, "[MINUTE]")]),
    fuentes: { letra: { archivo: "fredoka600.ttf", texto: "0123456789/" } },
  };
});
