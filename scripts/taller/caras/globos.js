// Globos: dos globos aerostáticos llevan la hora y los minutos sobre un valle. El quemador se prende cada tanto,
// el cielo sigue la hora y el clima, y el globo chiquito del fondo cruza el valle a lo largo del día.
T.cara("globos", () => {
  const imagenes = {}, X = T.xml, A = T.anim;
  const cielo = (par) => { const c = T.lienzo(225, 225), g = T.g(c); g.fillStyle = T.lineal(g, 0, 0, 0, 190, par); g.fillRect(0, 0, 225, 225); return c; };
  imagenes.dia = cielo([[0, "#3f8fd8"], [0.55, "#9ed3f0"], [1, "#fdeccb"]]); imagenes.ocaso = cielo([[0, "#4b3f86"], [0.4, "#c8628c"], [0.75, "#ff9f68"], [1, "#ffd98a"]]);
  const no = cielo([[0, "#050a24"], [0.6, "#14204e"], [1, "#2c3a6c"]]); CL_P.estrellas(T.g(no), 0, 0, 225, 150, 90, 5); imagenes.noche = no;
  imagenes.sol = CL_P.sol(120); imagenes.luna = CL_P.luna(96);
  imagenes.nubes = CL_P.cintaNubes(450, 120, [[70, 50, 22, { semilla: 3, alfa: 0.92 }], [250, 82, 16, { semilla: 8, alfa: 0.85 }], [380, 40, 18, { semilla: 5, alfa: 0.9 }]]);
  // ---------- valle: lomas con viñas y neblina ----------
  const v = T.lienzo(450, 200), g = T.g(v), az = T.azar(4);
  const loma = (y0, amp, fr, fa, c1, c2) => { g.beginPath(); g.moveTo(0, 200); for (let x = 0; x <= 450; x += 5) g.lineTo(x, y0 + Math.sin(x * fr + fa) * amp + Math.sin(x * fr * 2.3 + fa * 2) * amp * 0.35); g.lineTo(450, 200); g.closePath(); g.fillStyle = T.lineal(g, 0, y0 - amp, 0, y0 + 80, [[0, c1], [1, c2]]); g.fill(); };
  loma(52, 16, 0.018, 1, "#8fb0c9", "#a9c6cf"); loma(72, 13, 0.021, 3.4, "#6f9fa0", "#8dbb98"); loma(94, 12, 0.016, 5.2, "#5d9a62", "#7db764");
  g.save(); g.filter = "blur(7px)"; g.fillStyle = "rgba(255,250,235,.5)"; g.beginPath(); g.ellipse(150, 100, 170, 9, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(360, 84, 120, 7, 0, 0, 7); g.fill(); g.restore();
  loma(124, 9, 0.014, 0.6, "#4f8f45", "#2f6a34");
  g.save(); g.beginPath(); g.moveTo(0, 200); for (let x = 0; x <= 450; x += 5) g.lineTo(x, 125 + Math.sin(x * 0.014 + 0.6) * 9 + Math.sin(x * 0.0322 + 1.2) * 3.1); g.lineTo(450, 200); g.clip(); for (let i = -16; i <= 16; i++) { g.strokeStyle = i % 2 ? "rgba(25,70,30,.55)" : "rgba(165,205,95,.45)"; g.lineWidth = 2.6; g.beginPath(); g.moveTo(225 + i * 14, 112); g.lineTo(225 + i * 46, 205); g.stroke(); } g.restore();
  for (let i = 0; i < 46; i++) { const x = az() * 450, y = 96 + az() * 20 + Math.sin(x * 0.016 + 5.2) * 9, r = 2.4 + az() * 3.4; g.fillStyle = "rgba(20,50,30,.35)"; g.beginPath(); g.ellipse(x + 2, y + r, r * 1.3, r * 0.4, 0, 0, 7); g.fill(); g.fillStyle = T.radial(g, x, y, r * 1.3, [[0, "#8cc063"], [1, "#2c6a38"]], x - r * 0.4, y - r * 0.5); T.disco(g, x, y, r); g.fill(); }
  imagenes.valle = v; imagenes.valle_noche = CL_P.mitad(CL_P.silueta(v, "#070d2a", 0.74)); imagenes.valle_ocaso = CL_P.mitad(CL_P.silueta(v, "#c4506a", 0.24));
  // ---------- globos ----------
  const globo = (W, H, col, dib) => {
    const c = T.lienzo(W, H), k = T.g(c), cx = W / 2, R = W / 2 - 6, cy = R + 5, by = cy + R * 1.26, bw = R * 0.2;
    const env = () => { k.beginPath(); k.moveTo(cx - bw, by); k.bezierCurveTo(cx - R * 0.52, cy + R * 0.92, cx - R, cy + R * 0.55, cx - R, cy); k.arc(cx, cy, R, Math.PI, 0); k.bezierCurveTo(cx + R, cy + R * 0.55, cx + R * 0.52, cy + R * 0.92, cx + bw, by); k.closePath(); };
    env(); k.fillStyle = col[0]; k.fill(); k.save(); env(); k.clip();
    // gajos: meridianos proyectados
    const n = 12; for (let i = 0; i < n; i++) { const u0 = Math.sin(-Math.PI / 2 + (i / n) * Math.PI), u1 = Math.sin(-Math.PI / 2 + ((i + 1) / n) * Math.PI); k.beginPath(); for (const [u, d] of [[u0, 1], [u1, -1]]) for (let q = 0; q <= 1.001; q += 0.04) { const t = d > 0 ? q : 1 - q, y = cy - R + t * (by - cy + R), w = t < 0.44 ? Math.sqrt(Math.max(0, 1 - ((y - cy) / R) ** 2)) * R : R + (bw - R) * (1 - Math.cos(Math.min(1, (y - cy) / (by - cy)) * Math.PI * 0.5)) ; k.lineTo(cx + u * w, y); } k.closePath(); k.fillStyle = col[i % 2]; k.fill(); k.strokeStyle = "rgba(0,0,0,.16)"; k.lineWidth = 0.8; k.stroke(); }
    dib(k, cx, cy, R);
    k.fillStyle = T.radial(k, cx, cy, R * 1.5, [[0, "rgba(255,255,255,.4)"], [0.3, "rgba(255,255,255,.1)"], [0.62, "rgba(60,0,30,.05)"], [1, "rgba(40,0,40,.62)"]], cx - R * 0.4, cy - R * 0.45); k.fillRect(0, 0, W, H); k.restore();
    // falda, cuerdas y canasto
    const ky = by + R * 0.3, kw = R * 0.17; k.strokeStyle = "#4a3320"; k.lineWidth = 1; for (const u of [-1, -0.35, 0.35, 1]) { k.beginPath(); k.moveTo(cx + u * bw, by); k.lineTo(cx + u * kw, ky); k.stroke(); }
    k.fillStyle = col[2]; T.poligono(k, [[cx - bw - 1, by - 3], [cx + bw + 1, by - 3], [cx + bw * 0.8, by + 5], [cx - bw * 0.8, by + 5]]); k.fill();
    T.caja(k, cx - kw, ky, kw * 2, R * 0.26, 3); k.fillStyle = T.lineal(k, cx - kw, 0, cx + kw, 0, [[0, "#c98f4e"], [0.5, "#a86f34"], [1, "#6b4018"]]); k.fill(); k.strokeStyle = "rgba(50,25,5,.5)"; k.lineWidth = 0.8; for (let y = 4; y < R * 0.26; y += 4) { k.beginPath(); k.moveTo(cx - kw, ky + y); k.lineTo(cx + kw, ky + y); k.stroke(); } T.caja(k, cx - kw - 1.5, ky - 2, kw * 2 + 3, 4, 2); k.fillStyle = "#7a4a1e"; k.fill();
    return c;
  };
  // franja clara donde va el número
  const banda = (borde, tono) => (k, cx, cy, R) => { const b = (y0, y1, col) => { k.fillStyle = col; k.beginPath(); k.moveTo(cx - R, cy + y0 * R); k.quadraticCurveTo(cx, cy + (y0 + 0.14) * R, cx + R, cy + y0 * R); k.lineTo(cx + R, cy + y1 * R); k.quadraticCurveTo(cx, cy + (y1 + 0.14) * R, cx - R, cy + y1 * R); k.closePath(); k.fill(); }; b(-0.5, 0.44, borde); b(-0.43, 0.37, tono); };
  imagenes.ga = globo(196, 260, ["#e8413c", "#ffb52e", "#8a1c22"], banda("#ffffff", "#7c1230")); imagenes.gb = globo(176, 234, ["#1f8fa8", "#f4ead2", "#0f5366"], banda("#ffc94a", "#0d4458"));
  const gc = globo(60, 82, ["#8a5ad0", "#ffd24a", "#4a2a80"], () => 0); imagenes.gc = gc;
  imagenes.ga_n = CL_P.mitad(CL_P.silueta(imagenes.ga, "#080a30", 0.42)); imagenes.gb_n = CL_P.mitad(CL_P.silueta(imagenes.gb, "#080a30", 0.42)); 
  // fuego del quemador y su luz dentro de la tela
  const fu = T.lienzo(26, 34), kf = T.g(fu); for (const [w, h, col] of [[8, 30, "rgba(255,130,30,.9)"], [5.4, 22, "#ffd04a"], [3, 13, "#fffbe0"]]) { kf.beginPath(); kf.moveTo(13, 33 - h); kf.quadraticCurveTo(13 + w, 24, 13 + w * 0.5, 32); kf.lineTo(13 - w * 0.5, 32); kf.quadraticCurveTo(13 - w, 24, 13, 33 - h); kf.fillStyle = col; kf.fill(); } imagenes.fuego = fu;
  const lu = T.lienzo(100, 120), kq = T.g(lu); kq.fillStyle = T.radial(kq, 50, 96, 84, [[0, "rgba(255,225,130,.85)"], [0.5, "rgba(255,170,60,.3)"], [1, "rgba(255,150,50,0)"]]); kq.filter = "blur(7px)"; kq.beginPath(); kq.ellipse(50, 56, 34, 44, 0, 0, 7); kq.fill(); imagenes.brillo = lu;
  imagenes.lluvia = CL_P.lluvia(450, 450, 190, { semilla: 6, largo: 22, incl: 5, alfa: 0.5 }); imagenes.nieve = CL_P.nieve(450, 450, 120, { semilla: 5, rmax: 2.6 });
  // ---------- ambiente ----------
  const a = T.lienzo(), ka = T.g(a); const con = (cx, cy, R, col) => { const by = cy + R * 1.26, bw = R * 0.2; ka.strokeStyle = col; ka.lineWidth = 1.6; ka.beginPath(); ka.moveTo(cx - bw, by); ka.bezierCurveTo(cx - R * 0.52, cy + R * 0.92, cx - R, cy + R * 0.55, cx - R, cy); ka.arc(cx, cy, R, Math.PI, 0); ka.bezierCurveTo(cx + R, cy + R * 0.55, cx + R * 0.52, cy + R * 0.92, cx + bw, by); ka.closePath(); ka.stroke(); ka.strokeRect(cx - R * 0.17, by + R * 0.3, R * 0.34, R * 0.24); for (const s of [-1, 1]) { ka.beginPath(); ka.moveTo(cx + s * bw, by); ka.lineTo(cx + s * R * 0.17, by + R * 0.3); ka.stroke(); } }; con(134, 135, 92, "#b0463c"); con(320, 197, 82, "#2f8496"); imagenes.amb = a;
  const mal = [2, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA], nocheA = { alpha: 0, extra: X.transform("alpha", T.luz.noche()) };
  const rect = (n, col) => `<PartDraw name="${n}" x="0" y="0" width="450" height="450"><Rectangle x="0" y="0" width="450" height="450"><Fill color="${col}"/></Rectangle></PartDraw>`;
  const quema = (p, f) => `clamp(${A.onda(p, f)} * 6 - 4.2, 0, 1)`;
  const uno = (n, x, y, W, H, R, expr, tam, color, per, fas, q) => { const cx = W / 2, by = R + 5 + R * 1.26, t = X.plantilla("%02d", [expr]), T2 = (nn, dx, dy, col, al) => X.texto(nn, 0 + dx, Math.round(R + 9 - tam * 0.6) + dy, W, Math.round(tam * 1.2), t, { fuente: "hora", tam, color: col, alpha: al });
    return X.grupo(n + "_g", [X.imagen(n, n, { w: W, h: H }), X.imagen(n + "_n", n + "_n", { w: W, h: H, ...nocheA }), X.grupo(n + "_q", [X.imagen(n + "_b", "brillo", { x: Math.round(cx - R * 0.86), y: Math.round(R * 0.3), w: Math.round(R * 1.72), h: Math.round(R * 1.95) }), X.imagen(n + "_f", "fuego", { x: Math.round(cx - 11), y: Math.round(by - 9), w: 22, h: 28 })], { width: W, height: H, extra: X.transform("alpha", `${quema(...q)} * 255`) }), T2(n + "_s", 2, 3, "#000000", 110), T2(n + "_t", 0, 0, color)], { x, y, width: W, height: H, extra: X.transform("y", `${y} + ${A.onda(per, fas)} * 7`) + X.transform("angle", `${A.onda(per, fas + 0.25)} * 1.6`) + X.gyro(0.14) }); };
  const partes = [
    X.imagen("dia", "dia"), X.imagen("ocaso", "ocaso", { alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }), X.imagen("noche", "noche", nocheA),
    CL_P.astro("sol", "sol", 120, { x0: 30, x1: 420, base: 300, alto: 240, cuenta: T.luz.SOL, alfa: `clamp(${T.luz.DIA} + ${T.luz.CREPUSCULO}, 0, 1) * 255` }), CL_P.astro("luna", "luna", 96, { x0: 30, x1: 420, base: 300, alto: 240, cuenta: T.luz.LUNA, alfa: `${T.luz.LUNA} > 0.999 ? 0 : ${T.luz.noche()}` }),
    T.clima.capa("gris", mal, [rect("gris_r", "#A07A8494")]), X.grupo("gn", [T.clima.capa("gris_n", mal, [rect("gris_nr", "#900A0F22")])], nocheA),
    X.grupo("nubes_g", [X.cinta("nubes", "nubes", { x: -450, y: 40, w: 900, h: 120, dx: 450, ciclo: A.cicloLento(4) }), X.cinta("nubes2", "nubes", { x: -450, y: 190, w: 900, h: 120, dx: 450, ciclo: A.cicloLento(3, 0.4) })], { extra: X.transform("alpha", `235 - (1 - ${T.luz.DIA}) * 185`) }),
    X.imagen("valle", "valle", { y: 258, h: 200 }), X.imagen("valle_o", "valle_ocaso", { y: 258, h: 200, alpha: 0, extra: X.transform("alpha", T.luz.crepusculo()) }), X.imagen("valle_n", "valle_noche", { y: 258, h: 200, ...nocheA }),
    X.imagen("gc", "gc", { x: 40, y: 262, w: 42, h: 57, extra: X.transform("x", "40 + [HOUR_0_23_MINUTE] / 24 * 330") + X.transform("y", `262 + ${A.onda(20)} * 5`) }),
    `<PartDraw name="rayo" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#EAF1FF"/></Rectangle>${X.transform("alpha", CL_P.relampago(170))}</PartDraw>`,
    uno("gb", 232, 110, 176, 234, 82, "[MINUTE]", 84, "#FFF3D6", 15, 0.4, [20, 0.3]), uno("ga", 36, 38, 196, 260, 92, "[HOUR_0_23]", 98, "#FFFFFF", 20, 0, [20, 0.85]),
    T.clima.capa("lluvia_g", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { y: -450, h: 900, dy: 450, ciclo: A.ciclo(1) })]), T.clima.capa("nieve_g", [T.clima.NIEVE], [X.cinta("nieve", "nieve", { y: -450, h: 900, dy: 450, ciclo: A.ciclo(10) })]),
    ...CL_P.rotulo("fecha", 125, 404, 200, 26, X.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), { fuente: "letra", tam: 19, color: "#FFFFFF" }),
  ];
  return {
    ficha: { nombre: "Globos", descripcion: "Dos globos flotan sobre un valle de viñas: el rojo lleva la hora y el turquesa los minutos. Cada tanto prenden el fuego y se iluminan por dentro. El cielo sigue la hora y el clima de verdad.", estilo: "Animada", acento: "#E8413C" },
    tipo: "DIGITAL", comentario: "Dos globos con la hora; quemador por tandas, cielo por hora y clima, globo lejano que cruza en 24 h.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), X.texto("ha", 36, 81, 196, 118, X.plantilla("%02d", ["[HOUR_0_23]"]), { fuente: "hora", tam: 98, color: "#E0A79C" }), X.texto("ma", 232, 151, 176, 101, X.plantilla("%02d", ["[MINUTE]"]), { fuente: "hora", tam: 84, color: "#9CC9D2" })]),
    fuentes: { hora: { archivo: "bebas.ttf", texto: "0123456789" }, letra: { archivo: "barlow600.ttf", texto: "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÑ. 0123456789" } },
  };
});
