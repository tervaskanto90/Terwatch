// Medusas: el tanque oscuro de un acuario. Laten, suben y bajan; de noche brillan más, el color sigue al día y
// el plancton aumenta con los pasos.
T.cara("medusas", () => {
  const imagenes = {}, X = T.xml, A = T.anim;
  const f = T.lienzo(), g = T.g(f); g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#0d4f86"], [0.35, "#08305f"], [0.75, "#051a3c"], [1, "#020a1c"]]); g.fillRect(0, 0, 450, 450);
  // haces de luz desde la superficie
  g.save(); g.filter = "blur(9px)"; for (const [x, w, a, i] of [[120, 34, 0.2, -30], [185, 20, 0.16, -10], [250, 46, 0.2, 14], [330, 26, 0.14, 50]]) { g.fillStyle = T.lineal(g, 0, 0, 0, 380, [[0, `rgba(150,225,255,${a})`], [1, "rgba(120,210,255,0)"]]); T.poligono(g, [[x - w * 0.4, -10], [x + w * 0.4, -10], [x + i * 2 + w, 390], [x + i * 2 - w, 390]]); g.fill(); } g.restore();
  imagenes.fondo = CL_P.redondo(f);
  const no = T.lienzo(40, 40), kn = T.g(no); kn.fillStyle = "#01040f"; kn.fillRect(0, 0, 40, 40); imagenes.noche = no;
  // ---------- medusa: n cuadros de la campana contrayéndose ----------
  const medusa = (S, W, H, [luz, medio, hondo], semilla, t) => {
    const c = T.lienzo(W, H), k = T.g(c), p = 0.5 - 0.5 * Math.cos(t * Math.PI * 2), rx = S * (1 - 0.2 * p), ry = S * (0.78 + 0.2 * p), cx = W / 2, cy = S * 1.28 - 5 * p, az = T.azar(semilla);
    k.fillStyle = T.radial(k, cx, cy - ry * 0.2, S * 1.24, [[0, `rgba(${medio},.5)`], [0.5, `rgba(${medio},.13)`], [1, `rgba(${medio},0)`]]); k.fillRect(0, 0, W, H);
    const borde = (u) => [cx + u * rx, cy + Math.sqrt(Math.max(0, 1 - u * u)) * ry * 0.16];
    // tentáculos finos
    k.lineCap = "round"; for (let i = 0; i < 17; i++) { const u = -0.93 + (i / 16) * 1.86, [x, y] = borde(u), L = (H - cy) * (0.62 + az() * 0.33), fa = az() * 6.28; k.beginPath(); k.moveTo(x, y); for (let j = 1; j <= 24; j++) { const q = j / 24; k.lineTo(x - u * rx * 0.3 * q + Math.sin(q * 6.5 - t * 6.283 + fa * 0.25) * S * 0.15 * q, y + L * q); } k.strokeStyle = T.lineal(k, 0, cy, 0, cy + L, [[0, `rgba(${luz},.75)`], [0.6, `rgba(${medio},.4)`], [1, `rgba(${medio},0)`]]); k.lineWidth = 1.1; k.stroke(); }
    // brazos con volados
    for (let b = 0; b < 4; b++) { const u = (b - 1.5) * 0.24, L = (H - cy) * 0.66, iz = [], de = []; for (let j = 0; j <= 40; j++) { const q = j / 40, x = cx + u * rx * (1 - q * 0.3) + Math.sin(q * 5 - t * 6.283 + b * 0.8) * S * 0.12 * q, w = S * 0.15 * (1 - q) * (0.72 + 0.4 * Math.sin(q * 34 + b * 2)); iz.push([x - w, cy + q * L]); de.unshift([x + w, cy + q * L]); } T.poligono(k, [...iz, ...de]); k.fillStyle = T.lineal(k, 0, cy, 0, cy + L, [[0, `rgba(${luz},.6)`], [0.6, `rgba(${luz},.28)`], [1, `rgba(${medio},0)`]]); k.fill(); }
    // campana
    const cam = () => { k.beginPath(); k.moveTo(cx - rx, cy); k.bezierCurveTo(cx - rx * 1.02, cy - ry * 0.72, cx - rx * 0.62, cy - ry, cx, cy - ry); k.bezierCurveTo(cx + rx * 0.62, cy - ry, cx + rx * 1.02, cy - ry * 0.72, cx + rx, cy); const N = 10; for (let i = 0; i < N; i++) { const u0 = 1 - (i / N) * 2, u1 = 1 - ((i + 1) / N) * 2, [x1, y1] = borde(u1), [xm, ym] = borde((u0 + u1) / 2); k.quadraticCurveTo(xm, ym + S * 0.1, x1, y1); } k.closePath(); };
    cam(); k.fillStyle = T.radial(k, cx, cy - ry * 0.3, rx * 1.15, [[0, `rgba(${medio},.42)`], [0.6, `rgba(${medio},.55)`], [0.88, `rgba(${luz},.75)`], [1, `rgba(${luz},.95)`]]); k.fill();
    k.save(); cam(); k.clip(); k.fillStyle = T.lineal(k, 0, cy - ry, 0, cy + 8, [[0, `rgba(${hondo},0)`], [1, `rgba(${hondo},.55)`]]); k.fillRect(0, 0, W, H);
    for (let i = -5; i <= 5; i++) { k.strokeStyle = `rgba(${luz},.34)`; k.lineWidth = 1; k.beginPath(); k.moveTo(cx + i * rx * 0.05, cy - ry); k.quadraticCurveTo(cx + i * rx * 0.2, cy - ry * 0.6, cx + i * rx * 0.19, cy + 6); k.stroke(); }
    // cuatro manchas del centro
    for (const [dx, dy, r] of [[-0.36, -0.46, 0], [0.36, -0.46, 1], [0, -0.6, 2], [0, -0.32, 3]]) { k.fillStyle = "rgba(255,255,255,.3)"; k.beginPath(); k.ellipse(cx + dx * rx, cy + dy * ry, (r > 1 ? 0.15 : 0.17) * rx, 0.085 * ry, 0, 0, 7); k.fill(); k.fillStyle = `rgba(${medio},.75)`; k.beginPath(); k.ellipse(cx + dx * rx, cy + dy * ry, 0.09 * rx, 0.045 * ry, 0, 0, 7); k.fill(); }
    k.filter = `blur(${S * 0.05}px)`; k.fillStyle = "rgba(255,255,255,.7)"; k.beginPath(); k.ellipse(cx - rx * 0.42, cy - ry * 0.66, rx * 0.22, ry * 0.1, -0.6, 0, 7); k.fill(); k.restore();
    return c;
  };
  const N = 10, ROSA = ["255,205,235", "240,90,170", "90,10,90"], CIAN = ["205,250,255", "60,190,235", "5,40,110"], AMBAR = ["255,232,190", "250,150,70", "110,30,30"];
  const DEF = [["ma", 64, 168, 310, ROSA, 3], ["mb", 45, 124, 236, CIAN, 7], ["mc", 32, 90, 172, AMBAR, 5]];
  for (const [n, S, W, H, col, s] of DEF) for (let q = 0; q < N; q++) imagenes[n + q] = medusa(S, W, H, col, s, q / N);
  // lejanas: una chica desenfocada
  const le = T.lienzo(60, 110), kl = T.g(le); kl.filter = "blur(2px)"; kl.globalAlpha = 0.6; kl.drawImage(imagenes.mb3, 0, 0, 54, 105); imagenes.lejos = le;
  // plancton: tres tandas que suben
  for (let i = 0; i < 3; i++) { const c = T.lienzo(450, 900), k = T.g(c), az = T.azar(40 + i); for (let j = 0; j < 46; j++) { const x = az() * 450, y = az() * 450, r = 0.7 + az() * 1.7; for (const o of [0, 450]) { k.fillStyle = T.radial(k, x, y + o, r * 2.2, [[0, "rgba(215,250,255,.9)"], [0.4, "rgba(150,230,255,.5)"], [1, "rgba(120,220,255,0)"]]); T.disco(k, x, y + o, r * 2.2); k.fill(); } } imagenes["pl" + i] = c; }
  // ambiente: contornos
  const a = T.lienzo(), ka = T.g(a); const sil = (x, y, S, col) => { ka.strokeStyle = col; ka.lineWidth = 1.5; ka.beginPath(); ka.moveTo(x - S, y); ka.bezierCurveTo(x - S, y - S * 1.1, x + S, y - S * 1.1, x + S, y); for (let i = 0; i < 6; i++) ka.quadraticCurveTo(x + S - (i + 0.5) * S / 3, y + S * 0.18, x + S - (i + 1) * S / 3, y); ka.stroke(); for (let i = -3; i <= 3; i++) { ka.beginPath(); for (let q = 0; q <= 1; q += 0.05) ka.lineTo(x + i * S * 0.24 + Math.sin(q * 6 + i) * S * 0.14 * q, y + q * S * 1.7); ka.stroke(); } }; sil(118, 300, 46, "#a8487e"); sil(338, 288, 32, "#2f86a6"); sil(236, 352, 23, "#a8703a"); imagenes.amb = a;
  const med = (i, x, y, sub, per, fas, fps) => { const [n, , W, H] = DEF[i]; return X.grupo(n + "_g", X.cuadros(n + "_", n, N, 0, 0, W, H, fps), { x, y, width: W, height: H, extra: X.transform("y", `${y} + ${A.onda(per, fas)} * ${sub}`) + X.transform("x", `${x} + ${A.onda(per * 1.5 === 30 ? 30 : 20, fas + 0.2)} * ${sub * 0.6}`) + X.transform("angle", `${A.onda(per, fas + 0.3)} * 5`) + X.gyro(0.16 + i * 0.07) }); };
  const S = "[STEP_COUNT]", partes = [
    X.imagen("fondo", "fondo"), X.imagen("noche", "noche", { alpha: 0, extra: X.transform("alpha", T.luz.noche(120)) }),
    X.imagen("lejos1", "lejos", { x: 300, y: 60, w: 60, h: 110, extra: X.transform("y", `70 + ${A.onda(20)} * 16`) }), X.imagen("lejos2", "lejos", { x: 70, y: 120, w: 48, h: 88, alpha: 170, extra: X.transform("y", `130 + ${A.onda(30, 0.4)} * 18`) }),
    ...[0, 1, 2].map((i) => X.cinta("pl" + i, "pl" + i, { y: 0, h: 900, dy: -450, ciclo: A.ciclo([30, 20, 60][i], i * 0.3), alpha: i ? 0 : 200 }).replace("</PartImage>", i ? X.transform("alpha", `clamp((${S} - ${i * 4000 - 2000}) / 2000, 0, 1) * 220`) + "</PartImage>" : "</PartImage>")),
    med(2, 200, 244, 14, 15, 0.1, 5), med(1, 276, 184, 16, 20, 0.45, 5), med(0, 34, 160, 13, 30, 0.7, 5),
    ...CL_P.hora("h", 45, 62, 360, 104, { fuente: "hora", tam: 98, alfaSombra: 110 }),
    ...CL_P.rotulo("fecha", 125, 44, 200, 26, X.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), { fuente: "letra", tam: 19, color: "#BFEFFF" }),
  ];
  return {
    ficha: { nombre: "Medusas", descripcion: "El tanque oscuro de un acuario: tres medusas de colores que laten, suben y bajan, y se corren al mover la muñeca. Cuanto más caminás, más puntitos de luz flotan alrededor.", estilo: "Animada", acento: "#F05AAA" },
    tipo: "DIGITAL", comentario: "Medusas en diez cuadros; plancton por pasos; todo se corre con la muñeca.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("hora_amb", 45, 62, 360, 104, X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "hora", tam: 98, color: "#BFE6F2" })]),
    fuentes: { hora: { archivo: "outfit300.ttf", texto: "0123456789:" }, letra: { archivo: "barlow500.ttf", texto: "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÑ. 0123456789" } },
  };
});
