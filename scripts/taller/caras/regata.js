// Regata: esfera de tela de vela con hilos de carbono y cinco luces que cuentan los minutos hasta la largada.
T.cara("regata", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c), az = T.azar(77), n = T.B.ruido(6, [80, 30], [1, 0.5]), RD = 172;
  // ---------- bisel de cerámica: azul, con el último cuarto en rojo ----------
  T.B.bisel(g, 214, 225, "acero"); T.aro(g, C, C, 175, 214); g.fillStyle = T.conico(g, C, C, -45, [[0, "#3c64b8"], [0.12, "#16357c"], [0.3, "#0a1c4c"], [0.5, "#24489a"], [0.65, "#0c2258"], [0.88, "#143070"], [1, "#3c64b8"]]); g.fill("evenodd");
  g.save(); g.beginPath(); g.arc(C, C, 214, T.rad(-90), T.rad(0)); g.arc(C, C, 175, T.rad(0), T.rad(-90), true); g.closePath(); g.clip(); g.fillStyle = T.conico(g, C, C, 0, [[0, "#d02a28"], [0.12, "#f05a4c"], [0.25, "#a81418"], [1, "#a81418"]]); g.fillRect(0, 0, 450, 450); g.restore();
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = "#f2f5fa"; if (i % 5) g.fillRect(C - 0.9, C - 210, 1.8, i < 15 ? 13 : 7); });
  for (let i = 1; i < 12; i++) if (i % 2 === 0) T.textoArco(g, String(i * 5), 194, i * 30, { fuente: "sairacond600", tam: 30, color: "#f6f8fc", abajo: i > 3 && i < 9 }); else T.girado(g, i * 30, () => { T.caja(g, C - 3, C - 209, 6, 27, 2); g.fillStyle = "#f6f8fc"; g.fill(); });
  T.poligono(g, [[C - 13, C - 209], [C + 13, C - 209], [C, C - 183]]); g.fillStyle = "#f6f8fc"; g.fill(); T.chaflan(g, 171, 176);
  // ---------- tela de vela: láminas, hilos que salen de las puntas y costuras ----------
  g.save(); T.disco(g, C, C, RD); g.clip(); g.fillStyle = T.lineal(g, 90, 70, 360, 390, [[0, "#f7f6f0"], [0.5, "#e2e4e2"], [1, "#b4bcc4"]]); g.fillRect(0, 0, 450, 450);
  const hilos = (x0, y0, a0, a1, m, col, w) => { for (let i = 0; i < m; i++) { const a = T.rad(a0 + ((a1 - a0) * i) / (m - 1) + (az() - 0.5) * 0.8); g.strokeStyle = col; g.lineWidth = w * (0.7 + az() * 0.6); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + Math.cos(a) * 220, y0 + Math.sin(a) * 220 + 14, x0 + Math.cos(a) * 520, y0 + Math.sin(a) * 520); g.stroke(); } };
  hilos(70, 420, -88, 0, 46, "rgba(40,48,60,.30)", 1.1); hilos(250, 20, 40, 150, 46, "rgba(60,70,86,.24)", 1); hilos(430, 400, 182, 268, 40, "rgba(190,140,40,.34)", 1);
  for (const y of [100, 176, 252, 328]) { g.save(); g.translate(C, y); g.rotate(-0.16); g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(-220, -5, 440, 10); g.strokeStyle = "rgba(60,70,86,.45)"; g.lineWidth = 0.8; for (const s of [-5, 5]) { g.beginPath(); g.moveTo(-220, s); g.lineTo(220, s); g.stroke(); } g.strokeStyle = "rgba(40,60,120,.55)"; g.lineWidth = 1; g.beginPath(); for (let x = -220, i = 0; x < 220; x += 5, i++) g.lineTo(x, i % 2 ? 2.4 : -2.4); g.stroke(); g.restore(); }
  const im = g.getImageData(0, 0, 450, 450), d = im.data; for (let y = 50; y < 400; y++) for (let x = 50; x < 400; x++) { const dd = Math.hypot(x - C, y - C); if (dd > RD - 1) continue; const k = (y * 450 + x) * 4, e = 0.93 + (n(x + 5, y + 5) - n(x, y)) * 2.2 + (n(x, y) - 0.5) * 0.2; d[k] *= e; d[k + 1] *= e; d[k + 2] *= e * 1.01; } g.putImageData(im, 0, 0);
  g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 12; g.shadowOffsetX = 4; g.shadowOffsetY = 6; g.strokeStyle = "#000"; g.lineWidth = 6; T.disco(g, C, C, RD + 3); g.stroke(); g.restore();
  // ---------- cinco luces apagadas en arco, sobre una placa ----------
  const luces = [-2, -1, 0, 1, 2].map((i) => T.pol(94, i * 24)), LR = 15.5;
  g.save(); g.lineCap = "round"; g.lineWidth = 45; g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 7; g.shadowOffsetX = 2; g.shadowOffsetY = 4; g.strokeStyle = "#c4cad2"; g.beginPath(); g.arc(C, C, 94, T.rad(-138), T.rad(-42)); g.stroke(); g.restore(); g.save(); g.lineCap = "round"; g.lineWidth = 41; g.strokeStyle = "#101a34"; g.beginPath(); g.arc(C, C, 94, T.rad(-138), T.rad(-42)); g.stroke(); g.restore();
  for (const [x, y] of luces) { T.disco(g, x, y, LR + 2); g.fillStyle = T.metal(g, x - 17, y - 17, 34, 34, T.ACERO); g.fill(); T.disco(g, x, y, LR); g.fillStyle = T.radial(g, x, y, LR, [[0, "#26324e"], [1, "#060a16"]], x + 3, y + 4); g.fill(); }
  const bola = (o, m, cl) => { const b = T.lienzo(40, 40), k = T.g(b); T.disco(k, 20, 20, LR); k.fillStyle = T.radial(k, 20, 20, LR, [[0, cl], [0.55, m], [1, o]], 15, 14); k.fill(); k.fillStyle = "rgba(255,255,255,.85)"; k.beginPath(); k.ellipse(15, 13, 5, 3, -0.7, 0, 7); k.fill(); return b; }; imagenes.azul = bola("#0c3cae", "#2f7cf4", "#a8d4ff"); imagenes.roja = bola("#a80c10", "#f4342c", "#ffb0a0");
  // ---------- índices ----------
  const ME = [[0, "#ffffff"], [0.5, "#6c7682"], [1, "#e2e6ea"]]; for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => { if (i === 6) return; T.apliqueBarra(g, C - (i % 3 ? 5.5 : 7.5), C - 165, i % 3 ? 11 : 15, i % 3 ? 30 : 36, { metal: [[0, "#2c4a94"], [1, "#0a1a48"]], lume: ["#ffffff", "#dcecf4"], marco: 2.8 }, 3); });
  for (let i = 0; i < 60; i++) if (i % 5) T.girado(g, i * 6, () => { g.fillStyle = "#1a2c5c"; g.fillRect(C - 0.8, C - 167, 1.6, 8); });
  // ventana de la cuenta
  T.conSombra(g, () => { T.caja(g, C - 63, C + 61, 126, 53, 9); g.fillStyle = "#c4cad2"; g.fill(); }, { blur: 6, dx: 2, dy: 3 }); T.caja(g, C - 63, C + 61, 126, 53, 9); g.fillStyle = T.metal(g, C - 63, C + 61, 126, 53, T.ACERO); g.fill(); T.hundido(g, (m = 0) => T.caja(g, C - 59 - m, C + 65 - m, 118 + 2 * m, 45 + 2 * m, 6), { fondo: "#0a1228", prof: 2.5 });
  T.texto(g, "LARGADA EN", C, C + 49, { fuente: "sairacond600", tam: 14, color: "#1a2c5c", espaciado: 2 }); T.girado(g, 180, () => T.apliqueBarra(g, C - 7.5, C - 165, 15, 36, { metal: [[0, "#2c4a94"], [1, "#0a1a48"]], lume: ["#ffffff", "#dcecf4"], marco: 2.8 }, 3));
  T.texto(g, "REGATA", C, C - 48, { fuente: "sairacond600", tam: 19, color: "#14244e", espaciado: 5 });
  imagenes.esfera = CL_P.redondo(c);
  // ---------- ambiente ----------
  const a = T.lienzo(), k = T.g(a); k.lineWidth = 1.3; k.strokeStyle = "#3c64b8"; T.disco(k, C, C, 212); k.stroke(); T.disco(k, C, C, 174); k.stroke(); k.strokeStyle = "#c83c38"; k.lineWidth = 2; k.beginPath(); k.arc(C, C, 193, T.rad(-88), T.rad(-2)); k.stroke(); for (let i = 2; i < 12; i += 2) T.textoArco(k, String(i * 5), 194, i * 30, { fuente: "sairacond600", tam: 26, color: i === 2 ? "#000" : "#6f8cd0", abajo: i > 3 && i < 9 }); k.lineWidth = 1.5; k.strokeStyle = "#c4d0e6"; for (let i = 0; i < 12; i++) T.girado(k, i * 30, () => k.strokeRect(C - (i % 3 ? 4 : 6), C - 164, i % 3 ? 8 : 12, i % 3 ? 28 : 34)); imagenes.amb = a;
  // ---------- agujas ----------
  const aguja = (largo, w, col, amb) => T.aguja((q) => {
    const f = (e) => T.poligono(q, [[C, C - largo - e * 1.4], [C + w / 2 + e, C - largo + w * 0.8], [C + w / 2 + e, C - 44 + e], [C + 4 + e, C - 32], [C + 4 + e, C + 26 + e], [C - 4 - e, C + 26 + e], [C - 4 - e, C - 32], [C - w / 2 - e, C - 44 + e], [C - w / 2 - e, C - largo + w * 0.8]]);
    if (amb) { f(0); q.fillStyle = "#000"; q.fill(); q.strokeStyle = col; q.lineWidth = 2.4; q.stroke(); return; }
    f(1.2); q.fillStyle = "#050a1c"; q.fill(); f(0); q.fillStyle = col === "n" ? T.dosCaras(q, "#ff8a3c", "#d8500c") : T.dosCaras(q, "#2c4a94", "#0c1c4c"); q.fill(); T.poligono(q, [[C, C - largo + 9], [C + w / 2 - 4, C - largo + w * 0.8 + 3], [C + w / 2 - 4, C - 49], [C - w / 2 + 4, C - 49], [C - w / 2 + 4, C - largo + w * 0.8 + 3]]); q.fillStyle = "#f8fcff"; q.fill(); T.eje(q, 12);
  }, w + 8, { sombraAlfa: 0.6 });
  const seg = T.aguja((q) => { q.fillStyle = "#d42420"; q.fillRect(C - 1.2, C - 164, 2.4, 206); T.poligono(q, [[C + 1, C - 150], [C + 16, C - 138], [C + 1, C - 126]]); q.fill(); T.disco(q, C, C, 6); q.fill(); T.disco(q, C, C, 2.4); q.fillStyle = "#fff"; q.fill(); }, 32);
  const M = "([MINUTE] % 10)", prender = luces.flatMap(([x, y], i) => [X.imagen("az" + i, "azul", { x: Math.round(x - 20), y: Math.round(y - 20), w: 40, h: 40, alpha: 0, extra: X.transform("alpha", `${M} >= ${i} && ${M} <= 4 ? 255 : 0`) }), X.imagen("ro" + i, "roja", { x: Math.round(x - 20), y: Math.round(y - 20), w: 40, h: 40, alpha: 0, extra: X.transform("alpha", `${M} >= ${i + 5} ? 255 : 0`) })]);
  return {
    ficha: { nombre: "Regata", descripcion: "Para largar a tiempo: la ventana cuenta hacia atrás cada diez minutos y las cinco luces se prenden de a una, primero azules y después rojas. Esfera de tela de vela con hilos de carbono.", estilo: "Analógica", acento: "#2F6BD8" },
    tipo: "ANALOG", comentario: "Cuenta regresiva cada diez minutos con cinco luces.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera"), ...prender, X.texto("cuenta", C - 59, C + 66, 118, 44, X.plantilla("%d:%02d", [`9 - ${M}`, "59 - [SECOND]"]), { fuente: "num", tam: 38, color: "#FFB45A" })]) + X.soloAmbiente([X.imagen("amb", "amb")])
      + T.A.agujas(imagenes, { hora: aguja(100, 24, "a"), minuto: aguja(158, 19, "n"), horaAmb: aguja(100, 20, "#e8eefc", 1), minutoAmb: aguja(158, 15, "#ff9a54", 1) }) + T.A.segundero(imagenes, seg),
    fuentes: { num: { archivo: "sairacond600.ttf", texto: "0123456789:" } },
  };
});
