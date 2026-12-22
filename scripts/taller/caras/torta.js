// Torta: la hora escrita con crema en una torta de cumpleaños. Las diez velitas son la batería (se apaga una cada diez
// por ciento) y abajo, en el mantel, van los pasos.
T.cara("torta", () => {
  const C = T.C, imagenes = {}, X = T.xml, az = T.azar(35);
  const c = T.lienzo(), g = T.g(c);
  // pared a rayas y banderines
  g.fillStyle = "#6a3f8f"; g.fillRect(0, 0, 450, 450); for (let x = 0; x < 450; x += 36) { g.fillStyle = "#7a4ca0"; g.fillRect(x, 0, 18, 450); }
  g.fillStyle = T.radial(g, C, 170, 270, [[0, "rgba(255,190,120,.42)"], [0.5, "rgba(120,50,130,.1)"], [1, "rgba(20,5,45,.82)"]]); g.fillRect(0, 0, 450, 450);
  const soga = (t) => [t * 450, 40 + Math.sin(t * Math.PI) * 28]; g.strokeStyle = "#f8e9d0"; g.lineWidth = 1.6; g.beginPath(); for (let t = 0; t <= 1; t += 0.02) g.lineTo(...soga(t)); g.stroke();
  for (let i = 0; i < 11; i++) { const [x, y] = soga((i + 0.5) / 11), q = (i - 5) * -4; T.conSombra(g, () => { g.save(); g.translate(x, y); g.rotate(T.rad(q)); T.poligono(g, [[-14, 0], [14, 0], [0, 28]]); g.fillStyle = ["#ff6f91", "#ffc75f", "#5ec8d8", "#b8e06a"][i % 4]; g.fill(); g.fillStyle = "rgba(255,255,255,.28)"; T.poligono(g, [[-14, 0], [0, 0], [0, 28]]); g.fill(); g.restore(); }, { blur: 5, dx: 2, dy: 4, color: "rgba(20,0,40,.5)" }); }
  // mesa y plato con pie
  g.fillStyle = T.lineal(g, 0, 366, 0, 450, [[0, "#e8607e"], [1, "#7a1f45"]]); g.beginPath(); g.ellipse(C, 440, 260, 74, 0, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = "rgba(255,255,255,.2)"; for (let y = 372; y < 450; y += 17) for (let x = (y % 2) * 12 + 8; x < 450; x += 24) { g.beginPath(); g.ellipse(x, y, 4, 2.6, 0, 0, 7); g.fill(); } g.restore();
  g.fillStyle = "rgba(40,0,30,.4)"; g.beginPath(); g.ellipse(C + 6, 410, 92, 13, 0, 0, 7); g.fill();
  const loza = (x0, x1) => T.lineal(g, x0, 0, x1, 0, [[0, "#cfe0ea"], [0.25, "#ffffff"], [0.7, "#dbe7ee"], [1, "#8fa5b5"]]);
  g.fillStyle = loza(150, 300); g.beginPath(); g.moveTo(203, 360); g.quadraticCurveTo(212, 392, 158, 405); g.quadraticCurveTo(C, 418, 292, 405); g.quadraticCurveTo(238, 392, 247, 360); g.fill();
  T.conSombra(g, () => { g.beginPath(); g.ellipse(C, 352, 182, 21, 0, 0, 7); g.fillStyle = "#8fa5b5"; g.fill(); }, { blur: 10, dx: 3, dy: 8, color: "rgba(40,0,30,.6)" }); g.beginPath(); g.ellipse(C, 347, 182, 20, 0, 0, 7); g.fillStyle = loza(43, 407); g.fill(); g.strokeStyle = "#5ec8d8"; g.lineWidth = 2; g.beginPath(); g.ellipse(C, 347, 175, 17, 0, 0, 7); g.stroke();
  // ---------- torta: cilindro con bizcocho a la vista abajo ----------
  const TX = 66, TW = 318, TY = 186, BY = 340, RY = 25, lado = () => { g.beginPath(); g.moveTo(TX, TY); g.lineTo(TX, BY); g.ellipse(C, BY, TW / 2, RY * 0.72, 0, Math.PI, 0, true); g.lineTo(TX + TW, TY); g.closePath(); };
  lado(); g.fillStyle = "#ffe3ec"; g.fill(); g.save(); lado(); g.clip();
  g.fillStyle = "#fff3f6"; g.fillRect(TX, TY, TW, 170); g.fillStyle = T.lineal(g, TX, 0, TX + TW, 0, [[0, "rgba(190,70,120,.42)"], [0.14, "rgba(255,255,255,.3)"], [0.32, "rgba(255,255,255,.5)"], [0.7, "rgba(215,110,150,.16)"], [1, "rgba(120,20,80,.6)"]]); g.fillRect(TX, TY, TW, 180);
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(200,90,135,${az() * 0.12})`; g.lineWidth = 1 + az() * 2; const y = TY + az() * 160; g.beginPath(); g.moveTo(TX, y); g.quadraticCurveTo(C, y + 17, TX + TW, y); g.stroke(); }
  // granas de colores, arriba no: sólo abajo para dejar limpia la hora
  const GR = ["#ff5f86", "#ffb52e", "#3fb8cc", "#9bd04a", "#a06be0"]; for (let i = 0; i < 230; i++) { const u = az() * 2 - 1, x = C + Math.sin(u * 1.5) * TW * 0.5, y = 356 - az() ** 1.8 * 42 - Math.abs(u) ** 2 * 14; g.save(); g.translate(x, y); g.rotate(az() * 3); T.caja(g, -3.4, -1.2, 6.8, 2.4, 1.2); g.fillStyle = GR[i % 5]; g.fill(); g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(-2, -0.9, 3.4, 0.7); g.restore(); } g.restore();
  // roseta de crema: vueltas que se achican
  const roseta = (x, y, r, col = ["#ff9dbb", "#ffd3e0", "#d85a86"]) => { T.conSombra(g, () => { T.disco(g, x, y, r * 0.9); g.fillStyle = col[2]; g.fill(); }, { blur: 5, dx: 1, dy: 4, color: "rgba(120,20,70,.55)" }); for (let k = 0; k < 4; k++) { const q = r * (1 - k * 0.25), yy = y - k * r * 0.24; for (let i = 0; i < 9; i++) { const [px, py] = T.pol(q * 0.62, i * 40 + k * 18, x, yy); g.beginPath(); g.ellipse(px, py * 0.9 + yy * 0.1, q * 0.4, q * 0.32, T.rad(i * 40), 0, 7); g.fillStyle = T.radial(g, px, py, q * 0.45, [[0, col[1]], [0.6, col[0]], [1, col[2]]], px - q * 0.12, py - q * 0.16); g.fill(); } } T.disco(g, x, y - r * 0.9, r * 0.2); g.fillStyle = col[1]; g.fill(); };
  for (let i = 0; i < 15; i++) { const a = -1.42 + (i / 14) * 2.84, x = C + Math.sin(a) * TW * 0.5, y = BY + Math.cos(a) * 13 + 1; roseta(x, y, 12.5); }
  // tapa con baño de chocolate que chorrea
  const ch = () => { g.beginPath(); g.moveTo(TX - 3, TY); g.ellipse(C, TY, TW / 2 + 3, RY + 2, 0, Math.PI, 0); const D = [22, 11, 30, 14, 24, 9, 12, 8, 13, 9, 26, 13, 32, 12, 23, 14], w = (TW + 6) / D.length; for (let i = D.length - 1; i >= 0; i--) { const x1 = TX - 3 + (i + 1) * w, x0 = x1 - w, u = (x0 + w / 2 - C) / (TW / 2), y = TY + Math.sqrt(Math.max(0, 1 - u * u)) * RY * 0.86, fin = y + D[i]; g.bezierCurveTo(x1 - w * 0.12, fin - 3, x1 - w * 0.14, fin + 5, x0 + w / 2, fin + 5); g.bezierCurveTo(x0 + w * 0.14, fin + 5, x0 + w * 0.12, fin - 3, x0, y + 3); } g.closePath(); };
  T.conSombra(g, () => { ch(); g.fillStyle = "#3d1a10"; g.fill(); }, { blur: 5, dx: 1, dy: 4, color: "rgba(90,10,40,.55)" }); ch(); g.fillStyle = T.lineal(g, TX, TY - 20, TX + TW, TY + 50, [[0, "#8a4a2c"], [0.4, "#5a2a18"], [1, "#2c100a"]]); g.fill(); g.save(); ch(); g.clip(); g.fillStyle = T.radial(g, 170, TY - 6, 150, [[0, "rgba(255,205,160,.5)"], [1, "rgba(255,200,150,0)"]]); g.beginPath(); g.ellipse(170, TY - 6, 120, 12, 0, 0, 7); g.fill(); g.strokeStyle = "rgba(255,215,180,.4)"; g.lineWidth = 2; g.beginPath(); g.ellipse(C, TY, TW / 2 - 3, RY - 1, 0, 0.3, Math.PI - 0.3); g.stroke(); g.restore();
  // frutillas en el borde de atrás y a los lados
  const frut = (x, y, s) => { T.conSombra(g, () => { g.beginPath(); g.moveTo(x, y + s); g.bezierCurveTo(x - s * 1.25, y + s * 0.1, x - s * 0.9, y - s * 0.95, x, y - s * 0.7); g.bezierCurveTo(x + s * 0.9, y - s * 0.95, x + s * 1.25, y + s * 0.1, x, y + s); g.fillStyle = T.radial(g, x, y, s * 1.3, [[0, "#ff7a6e"], [0.5, "#e0263a"], [1, "#8a0c24"]], x - s * 0.4, y - s * 0.4); g.fill(); }, { blur: 4, dx: 1, dy: 3, color: "rgba(30,0,10,.6)" }); g.fillStyle = "#ffe08a"; for (const [a, b] of [[-0.4, -0.2], [0.35, -0.25], [0, 0.15], [-0.3, 0.4], [0.3, 0.42]]) { g.beginPath(); g.ellipse(x + a * s, y + b * s, 0.9, 1.5, 0, 0, 7); g.fill(); } g.fillStyle = "#4f9d3f"; for (let i = -2; i <= 2; i++) { g.save(); g.translate(x, y - s * 0.72); g.rotate(i * 0.55); T.poligono(g, [[-2.2, 0], [2.2, 0], [0, -s * 0.55]]); g.fill(); g.restore(); } };
  for (const s of [-1, 1]) { frut(C + s * 142, 178, 12); frut(C + s * 122, 166, 9); }
  imagenes.torta = CL_P.redondo(c);
  // ---------- velitas ----------
  const VX = Array.from({ length: 10 }, (_, i) => 125 + i * 22.2), VY = (i) => 186 + (i % 2 ? 7 : -9), COLV = [["#ff6f91", "#fff"], ["#5ec8d8", "#fff"], ["#ffc75f", "#fff8e0"], ["#b8e06a", "#fff"], ["#c08af0", "#fff"]];
  const vs = T.lienzo(), kv = T.g(vs); [0, 2, 4, 6, 8, 1, 3, 5, 7, 9].forEach((i) => { const x = VX[i], y = VY(i), [a, b] = COLV[i % 5]; kv.fillStyle = "rgba(20,5,0,.5)"; kv.beginPath(); kv.ellipse(x + 2, y, 8, 3, 0, 0, 7); kv.fill(); T.caja(kv, x - 4.5, y - 50, 9, 51, 2.5); kv.save(); kv.fillStyle = b; kv.fill(); kv.clip(); kv.strokeStyle = a; kv.lineWidth = 5; for (let q = -60; q < 14; q += 12) { kv.beginPath(); kv.moveTo(x - 8, y + q + 9); kv.lineTo(x + 8, y + q); kv.stroke(); } kv.fillStyle = T.lineal(kv, x - 4.5, 0, x + 4.5, 0, [[0, "rgba(255,255,255,.35)"], [0.4, "rgba(255,255,255,.1)"], [1, "rgba(60,0,50,.5)"]]); kv.fillRect(x - 5, y - 52, 10, 54); kv.restore(); kv.strokeStyle = "#2c1a14"; kv.lineWidth = 1.5; kv.beginPath(); kv.moveTo(x, y - 50); kv.quadraticCurveTo(x + 1, y - 54, x, y - 57); kv.stroke(); });
  imagenes.velas = vs;
  for (let q = 0; q < 6; q++) { const p = T.lienzo(44, 56), k = T.g(p), d = Math.sin((q / 6) * 6.283) * 2.6, h = 25 + Math.cos((q / 6) * 6.283 * 2) * 2.6; k.fillStyle = T.radial(k, 22, 36, 22, [[0, "rgba(255,200,90,.62)"], [1, "rgba(255,170,60,0)"]]); k.fillRect(0, 0, 44, 56); const ll = (e, col) => { k.beginPath(); k.moveTo(22 + d, 46 - h * e); k.bezierCurveTo(22 + d * 0.5 + 2 * e, 46 - h * e * 0.65, 22 + 7.4 * e, 40, 22 + 5 * e, 44); k.quadraticCurveTo(22, 49, 22 - 5 * e, 44); k.bezierCurveTo(22 - 7.4 * e, 40, 22 + d * 0.5 - 2 * e, 46 - h * e * 0.65, 22 + d, 46 - h * e); k.fillStyle = col; k.fill(); }; ll(1, "#ff9a2e"); ll(0.76, "#ffd24a"); ll(0.46, "#fffbe0"); imagenes["llama" + q] = p; }
  const hu = T.lienzo(30, 60), kh = T.g(hu); kh.filter = "blur(1.6px)"; kh.lineCap = "round"; for (const [w, a_] of [[6, 0.2], [3, 0.4]]) { kh.strokeStyle = `rgba(235,235,245,${a_})`; kh.lineWidth = w; kh.beginPath(); kh.moveTo(15, 58); kh.bezierCurveTo(4, 44, 26, 32, 14, 18); kh.quadraticCurveTo(10, 10, 16, 3); kh.stroke(); } imagenes.humo = hu;
  // luz de las velas sobre todo (crece con las que quedan prendidas)
  const lz = T.lienzo(150, 150), kl = T.g(lz); kl.fillStyle = T.radial(kl, 75, 40, 74, [[0, "rgba(255,190,90,.36)"], [1, "rgba(255,170,70,0)"]]); kl.fillRect(0, 0, 150, 150); imagenes.luz = lz;
  const os = T.lienzo(4, 4), ko = T.g(os); ko.fillStyle = "#140528"; ko.fillRect(0, 0, 4, 4); imagenes.sombra = os;
  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#a8607c"; ga.lineWidth = 1.5; ga.beginPath(); ga.ellipse(C, TY, TW / 2, RY, 0, 0, 7); ga.stroke(); ga.beginPath(); ga.moveTo(TX, TY); ga.lineTo(TX, BY); ga.ellipse(C, BY, TW / 2, RY * 0.72, 0, Math.PI, 0, true); ga.lineTo(TX + TW, TY); ga.stroke(); ga.strokeStyle = "#6f8390"; ga.beginPath(); ga.ellipse(C, 350, 182, 21, 0, 0.12, Math.PI - 0.12); ga.stroke(); ga.beginPath(); ga.moveTo(203, 371); ga.quadraticCurveTo(212, 392, 158, 405); ga.lineTo(292, 405); ga.quadraticCurveTo(238, 392, 247, 371); ga.stroke();
  VX.forEach((x, i) => { ga.strokeStyle = COLV[i % 5][0] + "99"; ga.fillStyle = "#000"; ga.fillRect(x - 3.5, VY(i) - 50, 7, 50); ga.strokeRect(x - 3.5, VY(i) - 50, 7, 50); }); imagenes.amb = a;
  const lm = T.lienzo(12, 20), km = T.g(lm); km.beginPath(); km.moveTo(6, 1); km.quadraticCurveTo(12, 12, 6, 19); km.quadraticCurveTo(0, 12, 6, 1); km.fillStyle = "#e0a04a"; km.fill(); imagenes.llamita = lm;

  const B = "[BATTERY_PERCENT]", hay = (i) => `(${B} > ${i * 10})`, t = () => X.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), F = { fuente: "letra", tam: 88 };
  const tx = (n, dx, dy, color, al) => X.texto(n, 75 + dx, 218 + dy, 300, 104, t(), { ...F, color, alpha: al });
  const partes = [
    X.imagen("torta", "torta"), X.imagen("sombra", "sombra", { alpha: 0, extra: X.transform("alpha", `clamp(60 - ${B}, 0, 60) * 1.7`) }), X.imagen("velas", "velas"),
    ...VX.flatMap((x, i) => { const y = VY(i); return [
      X.grupo("ll" + i, X.cuadros("q" + i + "_", "llama", 6, 0, 0, 44, 56, 6, { cuenta: `(floor([SECOND_MILLISECOND] * 6) + ${i * 2 + (i % 3)}) % 6` }), { x: Math.round(x - 22), y: y - 103, width: 44, height: 56, extra: X.transform("alpha", `${hay(i)} ? 255 : 0`) }),
      X.imagen("hu" + i, "humo", { x: Math.round(x - 15), y: y - 112, w: 30, h: 60, alpha: 0, extra: X.transform("alpha", `${hay(i)} ? 0 : (1 - ${T.anim.ciclo(5, (i * 0.37) % 1)}) * 170`) + X.transform("y", `${y - 108} - (${T.anim.ciclo(5, (i * 0.37) % 1)}) * 26`) })]; }),
    X.imagen("luz", "luz", { extra: X.transform("alpha", `${B} * 1.9 + 40 + ${T.anim.onda(2)} * 14`) }),
    tx("h_s", 3, 6, "#8A2350", 130), tx("h_b", 1, 3, "#B03468"), X.texto("hora", 75, 218, 300, 104, `<Outline color="#FFF6FA" width="2">${t()}</Outline>`, { ...F, color: "#E8487E" }), tx("h_l", -1, -2, "#FF9ABB", 120),
    X.texto("pasos", 125, 412, 200, 24, X.plantilla("%d pasos", ["[STEP_COUNT]"]), { fuente: "letra", tam: 17, color: "#FFE9F0" }),
  ];
  return {
    ficha: { nombre: "Torta", descripcion: "Una torta de cumpleaños con la hora escrita en crema. Las diez velitas son la batería: a medida que baja se van apagando y queda el humito, y el cuarto se pone más oscuro.", estilo: "Animada", acento: "#FF6F91" },
    tipo: "DIGITAL", comentario: "Diez velitas con llama por cuadros según la batería; humo en las apagadas.", imagenes,
    xml: X.soloActiva(partes) + X.soloAmbiente([X.imagen("amb", "amb"), ...VX.map((x, i) => X.imagen("la" + i, "llamita", { x: Math.round(x - 6), y: VY(i) - 73, w: 12, h: 20, alpha: 0, extra: X.transform("alpha", `${hay(i)} ? 255 : 0`) })), X.texto("hora_amb", 75, 218, 300, 104, t(), { ...F, color: "#E79AB2" })]),
    fuentes: { letra: { archivo: "fredoka600.ttf", texto: "0123456789: pasos" } },
  };
});
