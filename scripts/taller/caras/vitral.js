// Vitral: un rosetón de vidrios de colores con plomo entre pieza y pieza. De día lo atraviesa el sol; de noche queda
// a oscuras, con un resto de luz de vela en el centro.
T.cara("vitral", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c), n = T.B.ruido(8, [40, 14, 5], [1, 0.7, 0.35]), az = T.azar(17);
  const VID = { azul: ["#3f8cff", "#1030b0"], cobalto: ["#3a6cf0", "#0a1c7c"], rojo: ["#ff3a30", "#a00618"], oro: ["#ffe27a", "#e08a10"], verde: ["#5fe0a0", "#0a7a4c"], viola: ["#a94cf0", "#4c1090"], agua: ["#7fe6ff", "#1580b4"], rosa: ["#ff7aa8", "#c02060"] };
  g.fillStyle = "#07080c"; g.fillRect(0, 0, 450, 450);
  // una pieza de vidrio: color, luz desde el centro de la pieza y su reborde de plomo
  const pieza = (camino, cx, cy, r, tono) => {
    const [cl, os] = VID[tono]; g.save(); camino(); g.clip();
    g.fillStyle = T.radial(g, cx, cy, r, [[0, cl], [0.62, os], [1, os]], cx - r * 0.2, cy - r * 0.25); g.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);
    const t = az(); g.globalAlpha = 0.09; g.fillStyle = t > 0.5 ? "#fff" : "#000"; g.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4); g.restore();
    camino(); g.strokeStyle = "#0b0c10"; g.lineWidth = 5; g.lineJoin = "round"; g.stroke(); camino(); g.strokeStyle = "rgba(150,160,178,.6)"; g.lineWidth = 1.1; g.stroke();
  };
  const G = (gr, fn) => T.girado(g, gr, fn);
  // corona exterior: 24 gajos y 12 rosetas donde van las horas
  const gajo = (r0, r1, a0, a1) => () => { g.beginPath(); g.arc(C, C, r1, T.rad(a0 - 90), T.rad(a1 - 90)); g.arc(C, C, r0, T.rad(a1 - 90), T.rad(a0 - 90), true); g.closePath(); };
  for (let i = 0; i < 36; i++) { const a = i * 10 - 5, [x, y] = T.pol(184, a + 5); pieza(gajo(148, 214, a, a + 10), x, y, 34, ["cobalto", "azul", "viola"][i % 3]); }
  // pétalos grandes: doce, con otro más chico adentro
  const petalo = (r0, r1, w) => () => { g.beginPath(); g.moveTo(C, C - r0); g.bezierCurveTo(C + w, C - r0 - (r1 - r0) * 0.35, C + w, C - r1 + 8, C, C - r1); g.bezierCurveTo(C - w, C - r1 + 8, C - w, C - r0 - (r1 - r0) * 0.35, C, C - r0); g.closePath(); };
  for (let i = 0; i < 12; i++) { const a = i * 30, [x, y] = T.pol(100, a); pieza(gajo(50, 148, a - 15, a + 15), x, y, 58, i % 2 ? "verde" : "agua"); }
  for (let i = 0; i < 12; i++) G(i * 30, () => { pieza(petalo(48, 146, 27), C, C - 106, 46, i % 2 ? "rojo" : "oro"); pieza(petalo(62, 122, 13), C, C - 98, 28, i % 2 ? "rosa" : "rojo"); });
  // centro: flor de ocho
  pieza(() => T.disco(g, C, C, 52), C, C, 54, "cobalto");
  for (let i = 0; i < 12; i++) G(i * 30 + 15, () => pieza(petalo(16, 50, 9), C, C - 34, 20, i % 2 ? "oro" : "viola"));
  pieza(() => T.disco(g, C, C, 17), C, C, 18, "rojo");
  // rosetas de las horas
  for (let i = 0; i < 12; i++) { const [x, y] = T.pol(182, i * 30); pieza(() => T.disco(g, x, y, 24), x, y, 25, i % 3 ? "oro" : "rojo"); pieza(() => T.disco(g, x, y, 17.5), x, y, 22, i % 3 ? "agua" : "oro"); }
  // vidrio soplado: ondas, burbujas y rayos de sol que entran en diagonal
  const im = g.getImageData(0, 0, 450, 450), d = im.data;
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) { const k = (y * 450 + x) * 4, l = d[k] + d[k + 1] + d[k + 2]; if (l < 90) continue; const e = 0.74 + n(x, y) * 0.52 + (n(x + 2, y + 2) - n(x, y)) * 2.6 - (Math.hypot(x - 175, y - 160) / 330) * 0.24; d[k] *= e; d[k + 1] *= e; d[k + 2] *= e; } g.putImageData(im, 0, 0);
  g.save(); T.disco(g, C, C, 212); g.clip(); g.globalCompositeOperation = "soft-light"; g.filter = "blur(10px)"; for (const [x, w, al] of [[40, 70, 0.5], [170, 46, 0.4], [270, 80, 0.28]]) { g.fillStyle = `rgba(255,250,225,${al})`; T.poligono(g, [[x, -20], [x + w, -20], [x + w + 170, 470], [x + 150, 470]]); g.fill(); } g.restore();
  // marco de piedra tallada
  T.aro(g, C, C, 210, 226); g.fillStyle = T.lineal(g, 60, 60, 390, 390, [[0, "#d8d0c0"], [0.5, "#8c8578"], [1, "#46423c"]]); g.fill("evenodd");
  for (let i = 0; i < 60; i++) { const [x, y] = T.pol(217.5, i * 6), r = i % 5 ? 1.7 : 3.6; T.disco(g, x + 0.7, y + 0.9, r); g.fillStyle = "rgba(255,250,235,.55)"; g.fill(); T.disco(g, x, y, r); g.fillStyle = "#25221e"; g.fill(); }
  g.strokeStyle = "#15130f"; g.lineWidth = 2.4; T.disco(g, C, C, 210); g.stroke();
  // números en grisalla
  const ROM = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], nums = (k, col, borde) => ROM.forEach((s, i) => { const [x, y] = T.pol(182, i * 30); k.font = '17px "cinzel500"'; k.textAlign = "center"; k.textBaseline = "middle"; k.save(); k.translate(x, y + 1); k.scale(s.length > 3 ? 0.72 : s.length > 2 ? 0.86 : 1, 1); k.lineWidth = 0.9; if (borde) { k.strokeStyle = borde; k.strokeText(s, 0, 0); } k.fillStyle = col; k.fillText(s, 0, 0); k.restore(); });
  nums(g, "#140c10", "#140c10"); imagenes.rosa = CL_P.redondo(c);
  // noche: velo azul con un claro de vela en el medio
  const v = T.lienzo(225, 225), kv = T.g(v); kv.fillStyle = T.radial(kv, 112, 112, 112, [[0, "rgba(40,16,8,.12)"], [0.4, "rgba(10,8,30,.5)"], [1, "rgba(3,4,18,.74)"]]); kv.fillRect(0, 0, 225, 225); imagenes.noche = v;
  const vl = T.lienzo(150, 150), kl = T.g(vl); kl.fillStyle = T.radial(kl, 75, 75, 75, [[0, "rgba(255,196,96,.6)"], [0.5, "rgba(255,150,50,.2)"], [1, "rgba(255,130,40,0)"]]); kl.fillRect(0, 0, 150, 150); imagenes.vela = vl;
  // ambiente: sólo el plomo
  const a = T.lienzo(), k = T.g(a); k.lineWidth = 1.2; for (let i = 0; i < 12; i++) T.girado(k, i * 30, () => { k.strokeStyle = i % 2 ? "#a03a40" : "#a8842c"; k.beginPath(); k.moveTo(C, C - 50); k.bezierCurveTo(C + 27, C - 84, C + 27, C - 138, C, C - 146); k.bezierCurveTo(C - 27, C - 138, C - 27, C - 84, C, C - 50); k.stroke(); k.strokeStyle = "#3a5aa8"; T.disco(k, C, C - 182, 24); k.stroke(); }); k.strokeStyle = "#3a5aa8"; T.disco(k, C, C, 212); k.stroke(); nums(k, "#c9c2b0"); imagenes.amb = a;
  // agujas de hierro forjado con relleno marfil
  const aguja = (largo, w, amb) => T.aguja((q) => {
    const p = (e) => { q.beginPath(); q.moveTo(C, C - largo - e * 2); q.quadraticCurveTo(C + w * 0.3 + e, C - largo + 20, C + w / 2 + e, C - largo * 0.6); q.quadraticCurveTo(C + w * 0.2 + e, C - largo * 0.42, C + w * 0.26 + e, C + 24 + e); q.lineTo(C - w * 0.26 - e, C + 24 + e); q.quadraticCurveTo(C - w * 0.2 - e, C - largo * 0.42, C - w / 2 - e, C - largo * 0.6); q.quadraticCurveTo(C - w * 0.3 - e, C - largo + 20, C, C - largo - e * 2); q.closePath(); };
    if (amb) { p(0); q.fillStyle = "#ece6d6"; q.fill(); return; }
    p(3); q.fillStyle = "#0a0a0e"; q.fill(); p(0); q.fillStyle = T.dosCaras(q, "#fffdf4", "#d9ccaa"); q.fill(); T.disco(q, C, C, 11); q.fillStyle = "#0a0a0e"; q.fill(); T.eje(q, 8, { paradas: T.ORO });
  }, w + 8, { sombraAlfa: 0.75 });
  const seg = T.aguja((q) => { q.fillStyle = "#0a0a0e"; q.fillRect(C - 2, C - 198, 4, 238); q.fillStyle = "#ffcf4a"; q.fillRect(C - 0.9, C - 197, 1.8, 236); T.disco(q, C, C, 4.4); q.fill(); }, 10);
  return {
    ficha: { nombre: "Vitral", descripcion: "Un rosetón de catedral hecho reloj: vidrios de colores unidos con plomo. De día lo atraviesa el sol y de noche queda en penumbra, con una vela temblando en el centro.", estilo: "Analógica", acento: "#D8402F" },
    tipo: "ANALOG", comentario: "Rosetón de vidrio; se oscurece de noche y queda una vela en el centro.", imagenes,
    xml: X.soloActiva([X.imagen("rosa", "rosa"), T.luz.capaNoche("noche_g", [X.imagen("noche", "noche"), X.imagen("vela", "vela", { x: 75, y: 75, w: 300, h: 300, extra: X.transform("alpha", `205 + ${T.anim.onda(3)} * 26 + ${T.anim.onda(2, 0.3)} * 22`) })])])
      + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(108, 22), minuto: aguja(168, 17), horaAmb: aguja(108, 17, 1), minutoAmb: aguja(168, 12, 1) }) + T.A.segundero(imagenes, seg),
  };
});
