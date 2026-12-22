// Cancha: un partido visto desde arriba. El tablero marca la hora (hora contra minutos), la pelota va de pase en pase,
// la tribuna hace la ola y salta en cada hora en punto. De noche se prenden las torres de luz.
T.cara("cancha", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(19), K = { x: 82, y: 162, w: 286, h: 178 };
  // ---------- tribuna: gradas en anillo ----------
  const c = T.lienzo(), g = T.g(c);
  g.fillStyle = "#20242e"; T.disco(g, C, C, 225); g.fill();
  const oval = (k, d) => T.caja(k, K.x - d, K.y - d, K.w + 2 * d, K.h + 2 * d, 26 + d * 0.95);
  for (let d = 150; d >= 26; d -= 8.6) { oval(g, d); g.fillStyle = d % 17 < 8.6 ? "#363c4a" : "#2c313d"; g.fill(); g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1.4; g.stroke(); oval(g, d - 1.4); g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1; g.stroke(); }
  // punto a "d" del borde de la cancha, a lo largo del contorno (t de 0 a 1)
  const contorno = (d, t) => { const r = 26 + d * 0.95, w = K.w + 2 * d - 2 * r, h = K.h + 2 * d - 2 * r, arco = (Math.PI * r) / 2, P = 2 * w + 2 * h + 4 * arco, x0 = K.x - d, y0 = K.y - d; let s = ((t % 1) + 1) % 1 * P;
    const tramos = [[w, (u) => [x0 + r + u * w, y0]], [arco, (u) => T.pol(r, u * 90, x0 + r + w, y0 + r)], [h, (u) => [x0 + 2 * r + w, y0 + r + u * h]], [arco, (u) => T.pol(r, 90 + u * 90, x0 + r + w, y0 + r + h)], [w, (u) => [x0 + r + w - u * w, y0 + 2 * r + h]], [arco, (u) => T.pol(r, 180 + u * 90, x0 + r, y0 + r + h)], [h, (u) => [x0, y0 + r + h - u * h]], [arco, (u) => T.pol(r, 270 + u * 90, x0 + r, y0 + r)]];
    for (const [l, f] of tramos) { if (s <= l) return [...f(s / l), P]; s -= l; } return [x0, y0, P]; };
  const ROPA = ["#f3f0e6", "#5cb2e0", "#e8c23c", "#d8463a", "#2f62b0", "#e6e9ee", "#3f9a5c", "#f08a3c"], PIEL = ["#f0c49a", "#d9a171", "#a86f48", "#e6b48a"];
  const hincha = (k, x, y, s, arriba) => { k.fillStyle = "rgba(0,0,0,.4)"; T.disco(k, x + 0.9, y + 1.4, 3.1 * s); k.fill(); k.fillStyle = ROPA[Math.floor(az() * ROPA.length)]; T.caja(k, x - 3.1 * s, y - 1.4 * s, 6.2 * s, 4.6 * s, 2); k.fill(); if (arriba) { k.strokeStyle = PIEL[Math.floor(az() * 4)]; k.lineWidth = 1.5; k.beginPath(); k.moveTo(x - 2.6 * s, y); k.lineTo(x - 4.2 * s, y - 5 * s); k.moveTo(x + 2.6 * s, y); k.lineTo(x + 4.2 * s, y - 5 * s); k.stroke(); } k.fillStyle = PIEL[Math.floor(az() * 4)]; T.disco(k, x, y - 1.8 * s, 2 * s); k.fill(); k.fillStyle = ["#2a1c14", "#4b2f1c", "#111116", "#b98a3c"][Math.floor(az() * 4)]; k.beginPath(); k.arc(x, y - 2.3 * s, 2 * s, Math.PI, 0); k.fill(); };
  const ola = T.lienzo(), go = T.g(ola);
  for (let d = 144; d >= 30; d -= 8.6) { const P = contorno(d, 0)[2], n = Math.floor(P / 7.6); for (let i = 0; i < n; i++) { const [x, y] = contorno(d, (i + az() * 0.35) / n); if (Math.hypot(x - C, y - C) > 222) continue; if (az() < 0.93) hincha(g, x, y, 1, false); if (az() < 0.62) hincha(go, x + az() * 2 - 1, y - 2.4, 1.05, true); } }
  // banderas largas en la baranda
  for (const [t, w, a, b] of [[0.61, 60, "#5cb2e0", "#ffffff"], [0.72, 44, "#e8c23c", "#2f62b0"], [0.5, 40, "#d8463a", "#ffffff"]]) { const [x, y] = contorno(27, t); g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(x - w / 2 + 2, y - 3, w, 13); for (let i = 0; i < 3; i++) { g.fillStyle = i === 1 ? b : a; g.fillRect(x - w / 2, y - 6 + i * 4, w, 4.2); } }
  // foso y césped
  oval(g, 24); g.fillStyle = "#14171e"; g.fill(); oval(g, 21); g.fillStyle = "#8a4a3a"; g.fill(); oval(g, 13); g.fillStyle = "#2f7a3a"; g.fill();
  g.save(); oval(g, 13); g.clip(); for (let i = -1; i < 13; i++) { g.fillStyle = i % 2 ? "#3c9447" : "#2f7f3b"; g.fillRect(K.x + i * (K.w / 11), K.y - 20, K.w / 11 + 0.5, K.h + 40); } for (let i = 0; i < 5200; i++) { g.fillStyle = az() < 0.5 ? "rgba(170,230,120,.13)" : "rgba(8,40,14,.2)"; g.fillRect(K.x - 14 + az() * (K.w + 28), K.y - 14 + az() * (K.h + 28), 1, 2.4); } g.restore();
  g.strokeStyle = "rgba(255,255,255,.88)"; g.lineWidth = 2; g.strokeRect(K.x, K.y, K.w, K.h); g.beginPath(); g.moveTo(C, K.y); g.lineTo(C, K.y + K.h); g.stroke(); const my = K.y + K.h / 2; T.disco(g, C, my, 27); g.stroke(); T.disco(g, C, my, 2.4); g.fillStyle = "#fff"; g.fill();
  for (const s of [-1, 1]) { const bx = s < 0 ? K.x : K.x + K.w, q = (w, h) => g.strokeRect(s < 0 ? bx : bx - w, my - h / 2, w, h); q(43, 104); q(16, 50); T.disco(g, bx - s * 30, my, 1.9); g.fill(); g.save(); g.beginPath(); g.rect(s < 0 ? bx + 43 : bx - 83, my - 40, 40, 80); g.clip(); T.disco(g, bx - s * 30, my, 26); g.stroke(); g.restore(); for (const y of [K.y, K.y + K.h]) { g.beginPath(); g.arc(bx, y, 6, 0, 7); g.save(); g.beginPath(); g.rect(K.x, K.y, K.w, K.h); g.clip(); T.disco(g, bx, y, 6); g.stroke(); g.restore(); }
    // arco con red
    const ax = s < 0 ? bx - 11 : bx; g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(ax, my - 17, 11, 34); g.lineWidth = 0.6; g.strokeStyle = "rgba(255,255,255,.65)"; for (let i = 0; i <= 11; i += 2.75) { g.beginPath(); g.moveTo(ax + i, my - 17); g.lineTo(ax + i, my + 17); g.stroke(); } for (let i = -17; i <= 17; i += 3.4) { g.beginPath(); g.moveTo(ax, my + i); g.lineTo(ax + 11, my + i); g.stroke(); } g.lineWidth = 2.2; g.strokeStyle = "#fff"; g.strokeRect(ax, my - 17, 11, 34); g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,.88)"; }
  g.fillStyle = T.radial(g, C, C, 226, [[0, "rgba(0,0,0,0)"], [0.7, "rgba(0,0,0,.05)"], [1, "rgba(0,0,0,.6)"]]); T.disco(g, C, C, 225); g.fill();
  // ---------- tablero ----------
  const BX = 97, BY = 30, BW = 256, BH = 102;
  for (const x of [BX + 34, BX + BW - 42]) { g.fillStyle = "#4b515e"; g.fillRect(x, BY + BH - 4, 8, 22); }
  T.conSombra(g, () => { T.caja(g, BX, BY, BW, BH, 10); g.fillStyle = "#000"; g.fill(); }, { blur: 14, dx: 4, dy: 8, color: "rgba(0,0,0,.8)" });
  T.caja(g, BX, BY, BW, BH, 10); g.fillStyle = T.lineal(g, BX, BY, BX + BW, BY + BH, [[0, "#7a8494"], [0.5, "#3a414d"], [1, "#1d2129"]]); g.fill(); T.caja(g, BX + 4, BY + 4, BW - 8, BH - 8, 7); g.fillStyle = "#07090d"; g.fill();
  g.fillStyle = "rgba(255,255,255,.045)"; for (let y = BY + 6; y < BY + BH - 6; y += 3) for (let x = BX + 6; x < BX + BW - 6; x += 3) g.fillRect(x, y, 1.4, 1.4);
  T.texto(g, "LOCAL", BX + 67, BY + 17, { fuente: "barlowcond600", tam: 16, color: "#6cc4f0", espaciado: 3 }); T.texto(g, "VISITA", BX + BW - 67, BY + 17, { fuente: "barlowcond600", tam: 16, color: "#ff8a6a", espaciado: 3 });
  imagenes.estadio = c;
  T.recortarDisco(ola, 222); go.globalCompositeOperation = "destination-out"; oval(go, 26); go.fill(); T.caja(go, BX - 3, BY - 3, BW + 6, BH + 6, 10); go.fill();
  // la ola: ocho gajos de tribuna que se paran por turno
  for (let i = 0; i < 8; i++) { const p = T.lienzo(), k = T.g(p); k.drawImage(ola, 0, 0); k.globalCompositeOperation = "destination-in"; k.beginPath(); k.moveTo(C, C); k.arc(C, C, 230, T.rad(i * 45 - 90), T.rad(i * 45 - 44.5)); k.closePath(); k.fill(); imagenes["ola" + i] = p; }
  // ---------- jugadores y pelota ----------
  const jug = (cam, cam2, pant) => { const p = T.lienzo(26, 30), k = T.g(p); k.save(); k.filter = "blur(1px)"; k.fillStyle = "rgba(0,0,0,.42)"; k.beginPath(); k.ellipse(17, 20, 7.5, 4, 0.5, 0, 7); k.fill(); k.restore(); k.fillStyle = "#e0ac7c"; T.disco(k, 5.8, 15.5, 2); k.fill(); T.disco(k, 18.2, 15.5, 2); k.fill(); k.fillStyle = pant; T.caja(k, 7.6, 15, 8.8, 6.6, 2.4); k.fill(); k.fillStyle = "#1a1a1e"; k.fillRect(8.6, 21, 2.4, 3); k.fillRect(13, 21, 2.4, 3); T.caja(k, 4.4, 8.6, 15.2, 8.4, 4); k.fillStyle = cam; k.fill(); if (cam2) { k.save(); k.clip(); k.fillStyle = cam2; for (const x of [6.2, 10.8, 15.4]) k.fillRect(x, 8, 2.4, 10); k.restore(); } T.caja(k, 4.4, 8.6, 15.2, 8.4, 4); k.strokeStyle = "rgba(0,0,0,.4)"; k.lineWidth = 0.7; k.stroke(); k.fillStyle = "#e0ac7c"; T.disco(k, 12, 8.6, 3.9); k.fill(); k.fillStyle = "#2a1a12"; T.disco(k, 12, 7.8, 3.7); k.fill(); k.fillStyle = "rgba(255,255,255,.25)"; T.disco(k, 10.8, 6.5, 1.2); k.fill(); return p; };
  imagenes.loc = jug("#6cc4f0", "#ffffff", "#16181f"); imagenes.vis = jug("#e2472f", null, "#f3f3f0"); imagenes.arq = jug("#f0d23c", null, "#1c1c22");
  const pe = T.lienzo(16, 16), kp = T.g(pe); T.disco(kp, 8, 8, 6); kp.fillStyle = T.radial(kp, 8, 8, 6.4, [[0, "#fff"], [0.7, "#e4e6ea"], [1, "#9aa0a8"]], 6, 6); kp.fill(); kp.fillStyle = "#1c1e24"; for (const [r, a] of [[0, 0], [5, 0], [5, 72], [5, 144], [5, 216], [5, 288]]) { const [x, y] = T.pol(r, a, 8, 8); T.disco(kp, x, y, r ? 1.3 : 1.9); kp.fill(); } imagenes.pelota = pe;
  const so = T.lienzo(16, 10), ks = T.g(so); ks.fillStyle = T.radial(ks, 8, 5, 7, [[0, "rgba(0,0,0,.6)"], [1, "rgba(0,0,0,0)"]]); ks.fillRect(0, 0, 16, 10); imagenes.sombra = so;
  // noche: sombra general y cuatro torres de luz
  const n = T.lienzo(225, 225), kn = T.g(n); kn.scale(0.5, 0.5); kn.fillStyle = "rgba(4,8,28,.7)"; kn.fillRect(0, 0, 450, 450); kn.globalCompositeOperation = "destination-out"; kn.filter = "blur(9px)"; oval(kn, 10); kn.fillStyle = "rgba(0,0,0,.86)"; kn.fill(); kn.filter = "none"; kn.fillStyle = "#000"; T.caja(kn, BX, BY, BW, BH, 10); kn.fill(); imagenes.noche = n;
  const to = T.lienzo(), kt = T.g(to); for (const [x, y, a] of [[52, 128, 60], [398, 128, 120], [56, 360, -50], [394, 360, -130]]) { kt.fillStyle = T.radial(kt, x, y, 58, [[0, "rgba(240,250,255,.95)"], [0.2, "rgba(210,232,255,.5)"], [1, "rgba(190,220,255,0)"]]); kt.fillRect(x - 58, y - 58, 116, 116); kt.fillStyle = "#fff"; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { T.disco(kt, x + i * 6, y + j * 5, 2.2); kt.fill(); } } imagenes.luces = CL_P.mitad(to);
  imagenes.lluvia = CL_P.lluvia(450, 450, 200, { semilla: 6, largo: 18, incl: 4, alfa: 0.45 });
  // papelitos: se repiten cada 450 px
  const pa = T.lienzo(450, 900), kq = T.g(pa); for (let i = 0; i < 150; i++) { const x = az() * 450, y = az() * 450, a = az() * 6, cl = ["#fff", "#6cc4f0", "#e8f4fa", "#ffd95e"][i % 4]; for (const o of [0, 450]) { kq.save(); kq.translate(x, y + o); kq.rotate(a); kq.fillStyle = cl; kq.fillRect(-3, -1.8, 6, 3.6); kq.restore(); } } imagenes.papelitos = pa;
  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#4f8a58"; ga.lineWidth = 1.4; ga.strokeRect(K.x, K.y, K.w, K.h); ga.beginPath(); ga.moveTo(C, K.y); ga.lineTo(C, K.y + K.h); ga.stroke(); T.disco(ga, C, my, 27); ga.stroke(); ga.strokeRect(K.x, my - 52, 43, 104); ga.strokeRect(K.x + K.w - 43, my - 52, 43, 104); ga.strokeRect(K.x, my - 25, 16, 50); ga.strokeRect(K.x + K.w - 16, my - 25, 16, 50); T.caja(ga, BX + 2, BY + 2, BW - 4, BH - 4, 8); ga.strokeStyle = "#4b5563"; ga.stroke(); imagenes.amb = a;

  // ---------- partido: la pelota va de jugador a jugador (12 pases en 60 s, llega y espera) ----------
  const L = [[96, 251, "arq"], [136, 196, "loc"], [132, 300, "loc"], [172, 226, "loc"], [186, 312, "loc"], [214, 188, "loc"], [262, 292, "loc"], [282, 208, "loc"], [318, 264, "loc"]];
  const VI = [[354, 251, "arq"], [312, 196, "vis"], [316, 306, "vis"], [272, 246, "vis"], [240, 214, "vis"], [232, 304, "vis"], [196, 262, "vis"], [160, 180, "vis"], [152, 262, "vis"]];
  const PASES = [1, 3, 5, 7, 8, 6, 4, 2, 0, 3, 6, 7], t = "[SECOND_MILLISECOND]";
  // movimiento de cada jugador: vaivén propio
  const mov = (i) => [`${T.anim.onda(i % 2 ? 6 : 10, (i * 0.37) % 1)} * 7`, `${T.anim.onda(i % 3 ? 10 : 12, (i * 0.61) % 1)} * 6`];
  const coord = (k) => { let e = String(L[PASES[0]][k]); PASES.forEach((p, i) => { const q = L[PASES[(i + 1) % PASES.length]][k], d = q - L[p][k]; if (d) e += ` + clamp((${t} - ${i * 5 + 3.4}) / 1.2, 0, 1) * ${d}`; }); return e; };
  const salto = `abs(sin(clamp((fract(${t} / 5) * 5 - 3.4) / 1.2, 0, 1) * 3.14159))`;
  const jugador = ([x, y, r], i, pre) => { const [mx, my_] = r === "arq" ? ["0", `${T.anim.onda(4, i * 0.1)} * 9`] : pre === "l" ? ["0", "0"] : mov(i); const quieto = pre === "l" && r !== "arq"; return X.imagen(pre + i, r, { x: x - 13, y: y - 14, w: 26, h: 30, extra: quieto ? X.transform("y", `${y - 14} + ${T.anim.onda(1, (i * 0.23) % 1)} * 1.6`) : X.transform("x", `${x - 13} + ${mx}`) + X.transform("y", `${y - 14} + ${my_}`) }); };
  const gol = "([MINUTE] == 0 && 30 > [SECOND])", canta = `(${gol} && floor(${t} / 3) % 2 == 0)`, fuente = { fuente: "letra", tam: 74 };
  const led = (n, x, w, f, col, extra) => [X.texto(n, x, BY + 24, w, 76, `<OutGlow color="${col}" radius="7">${X.plantilla("%02d", [f])}</OutGlow>`, { ...fuente, color: "#FFE9B0", extra })];
  const siGol = (si) => X.transform("alpha", `${canta} ? ${si ? 255 : 0} : ${si ? 0 : 255}`);
  const partes = [
    X.imagen("estadio", "estadio"),
    ...Array.from({ length: 8 }, (_, i) => X.imagen("ola" + i, "ola" + i, { alpha: 0, extra: X.transform("alpha", `${gol} ? clamp(${T.anim.onda(1, (i % 2) * 0.5)} * 5, 0, 1) * 255 : clamp(${T.anim.onda(10, 1 - i / 8)} * 9 - 6, 0, 1) * 255`) + X.transform("y", `0 - clamp(${T.anim.onda(1, i / 8)}, 0, 1) * 3`) })),
    ...VI.map((j, i) => jugador(j, i, "v")), ...L.map((j, i) => jugador(j, i, "l")),
    X.imagen("sombra", "sombra", { x: 0, y: 0, w: 16, h: 10, extra: X.transform("x", `${coord(0)} - 2`) + X.transform("y", `${coord(1)} + 8`) }),
    X.imagen("pelota", "pelota", { x: 0, y: 0, w: 14, h: 14, extra: X.transform("x", `${coord(0)} - 4`) + X.transform("y", `${coord(1)} + 3 - ${salto} * 16`) + X.transform("angle", `${t} * 180`) }),
    X.imagen("noche", "noche", { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }), X.imagen("luces", "luces", { alpha: 0, extra: X.transform("alpha", T.luz.noche()) }),
    ...led("hora", BX + 12, 110, "[HOUR_0_23]", "#CCFFB030", siGol(false)), ...led("min", BX + BW - 122, 110, "[MINUTE]", "#CCFFB030", siGol(false)),
    X.texto("guion", BX + 108, BY + 24, 40, 76, ":", { ...fuente, tam: 56, color: "#FFCF6A", extra: siGol(false) }),
    X.texto("gol", BX + 6, BY + 24, BW - 12, 76, `<OutGlow color="#CCFFB030" radius="8">GOOOL</OutGlow>`, { ...fuente, color: "#FFE9B0", alpha: 0, extra: X.transform("alpha", `${canta} ? 255 : 0`) }),
    X.grupo("papel_g", [X.cinta("papelitos", "papelitos", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(5) })], { alpha: 0, extra: X.transform("alpha", `${gol} ? 255 : 0`) }),
    T.clima.capa("lluvia_g", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
  ];
  const quieto = (n_, x, f) => X.texto(n_, x, BY + 24, 110, 76, X.plantilla("%02d", [f]), { ...fuente, color: "#D9B566" });
  return {
    ficha: { nombre: "Cancha", descripcion: "Un partido desde el aire: el tablero marca la hora, la pelota va de pase en pase y la tribuna hace la ola. En cada hora en punto hay gol, con papelitos; de noche se prenden las torres de luz.", estilo: "Animada", acento: "#6CC4F0" },
    tipo: "DIGITAL", comentario: "Pelota por tramos sobre [SECOND_MILLISECOND]; ola por gajos; gol en los primeros 30 s de cada hora.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), quieto("ha", BX + 12, "[HOUR_0_23]"), X.texto("ga", BX + 108, BY + 24, 40, 76, ":", { ...fuente, tam: 56, color: "#D9B566" }), quieto("ma", BX + BW - 122, "[MINUTE]")]),
    fuentes: { letra: { archivo: "bebas.ttf", texto: "0123456789:GOL" } },
  };
});
