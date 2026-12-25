// Ojo de tigre: piedra de fibras doradas con una franja de luz que se corre al mover la muñeca. Aro y segundero de ónix.
T.cara("tigre", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c);
  const n1 = T.B.ruido(5, [120, 50], [1, 0.5]), n2 = T.B.ruido(17, [90, 34, 14], [1, 0.7, 0.4]), n3 = T.B.ruido(33, [6, 3], [1, 0.8]), RS = 176;
  // ---------- piedra: las bandas van en diagonal y se quiebran; las fibras las cruzan ----------
  const im = g.createImageData(450, 450), mez = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), PAL = [[26, 11, 4], [84, 38, 10], [158, 84, 20], [222, 146, 44], [255, 214, 116]];
  const tono = (t) => { const u = Math.max(0, Math.min(0.9999, t)) * 4, i = Math.floor(u); return mez(PAL[i], PAL[i + 1], u - i); };
  for (let y = 40; y < 410; y++) for (let x = 40; x < 410; x++) {
    const d = Math.hypot(x - C, y - C); if (d > RS + 1.5) continue;
    const u = (x - C) * 0.86 + (y - C) * 0.5, v = -(x - C) * 0.5 + (y - C) * 0.86; // u: a lo largo de la banda, v: a través
    const w = v + (n1(x, y) - 0.5) * 92 + (n2(x, y) - 0.5) * 24;
    const banda = 0.5 + 0.5 * Math.sin(w * 0.105 + 0.8 * Math.sin(w * 0.041)); // clara u oscura
    const quiebre = Math.sin(w * 0.105 + 1.2) * 7, uf = u + quiebre + (n1(y, x) - 0.5) * 20; // la fibra se dobla en cada banda
    const fibra = (n3((uf * 1.7 + 900) % 440, (w * 0.16 + 500) % 440) - 0.5), fina = n3((uf * 3.1 + 1200) % 440, (w * 0.1 + 600) % 440) - 0.5;
    const seda = Math.exp(-(((v * 0.9 + 24 + (n1(x, y) - 0.5) * 50) / 74) ** 2));
    let t = 0.1 + banda * 0.46 + fibra * 0.42 + fina * 0.2 + seda * (0.12 + banda * 0.26);
    const veta = Math.max(0, 1 - Math.abs(((w + 400) % 71) - 30) / 3.4); t -= veta * 0.4;
    const f = tono(t), k = (y * 450 + x) * 4, roja = Math.max(0, n2(y, x) - 0.6) * 2; im.data[k] = f[0] + roja * 24; im.data[k + 1] = f[1] - roja * 26; im.data[k + 2] = f[2] - roja * 8; im.data[k + 3] = 255;
  } g.putImageData(im, 0, 0); T.recortarDisco(c, RS);
  // ---------- caja de oro y aro de ónix con minutería ----------
  T.B.bisel(g, 207, 225, "oro"); T.aro(g, C, C, RS, 207); g.fillStyle = T.conico(g, C, C, -45, [[0, "#4a4a50"], [0.1, "#1a1a1e"], [0.3, "#050506"], [0.5, "#2c2c32"], [0.62, "#0a0a0c"], [0.88, "#141418"], [1, "#4a4a50"]]); g.fill("evenodd");
  for (const r of [207, RS]) { g.strokeStyle = T.lineal(g, 80, 80, 370, 370, [[0, "#fff3c4"], [0.5, "#a47c2c"], [1, "#f1d78a"]]); g.lineWidth = 2.2; T.disco(g, C, C, r); g.stroke(); }
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { if (i % 5) { g.fillStyle = "#d9b65c"; g.fillRect(C - 0.7, C - 203, 1.4, 7); } });
  for (let i = 0; i < 12; i++) { const a = i * 30, ab = i > 3 && i < 9; T.textoArco(g, String(i * 5 || 60), 191.5, a, { fuente: "jost400", tam: 17, color: "#f0d283", abajo: ab }); }
  g.save(); T.disco(g, C, C, RS); g.clip(); g.shadowColor = "rgba(0,0,0,.95)"; g.shadowBlur = 12; g.shadowOffsetX = 4; g.shadowOffsetY = 6; g.strokeStyle = "#000"; g.lineWidth = 6; T.disco(g, C, C, RS + 3.5); g.stroke(); g.restore();
  // índices de oro
  for (let i = 0; i < 12; i++) { if (i === 6) continue; T.girado(g, i * 30, () => { const ORO = { paradas: ["#fff9dc", "#e8c668", "#7e5a16"] }; if (!i) { T.apliqueFacetado(g, C - 9, C - 168, 7, 36, ORO); T.apliqueFacetado(g, C + 2, C - 168, 7, 36, ORO); } else T.apliqueFacetado(g, C - 3.5, C - 168, 7, i % 3 ? 26 : 36, ORO); }); }
  // segundero chico de ónix
  const sy = C + 96, sr = 44; T.conSombra(g, () => { T.disco(g, C, sy, sr + 3); g.fillStyle = "#000"; g.fill(); }, { blur: 6, dx: 2, dy: 3 }); T.disco(g, C, sy, sr + 3); g.fillStyle = T.metal(g, C - sr, sy - sr, 2 * sr, 2 * sr, T.ORO); g.fill(); T.disco(g, C, sy, sr); g.fillStyle = T.lineal(g, C - sr, sy - sr, C + sr, sy + sr, [[0, "#000"], [0.6, "#121216"], [1, "#3a3a42"]]); g.fill();
  for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => { g.fillStyle = "#e8c668"; g.fillRect(C - (i % 3 ? 0.6 : 1.1), sy - sr + 4, i % 3 ? 1.2 : 2.2, i % 3 ? 6 : 10); }, C, sy);
  T.conSombra(g, () => T.texto(g, "OJO DE TIGRE", C, C - 72, { fuente: "cinzel500", tam: 15, color: "#fff0c0", espaciado: 3 }), { blur: 3, dx: 1, dy: 1.5, color: "rgba(0,0,0,.9)" });
  imagenes.esfera = CL_P.redondo(c);
  // ---------- la luz que corre: una franja suave, a menor tamaño ----------
  const L = T.lienzo(225, 225), l = T.g(L); l.save(); l.translate(112.5, 100); l.rotate(T.rad(30)); l.fillStyle = T.lineal(l, 0, -46, 0, 46, [[0, "rgba(255,206,100,0)"], [0.32, "rgba(255,206,100,.16)"], [0.47, "rgba(255,232,160,.5)"], [0.53, "rgba(255,232,160,.5)"], [0.68, "rgba(255,206,100,.16)"], [1, "rgba(255,206,100,0)"]]); l.fillRect(-160, -46, 320, 92); l.restore(); l.globalCompositeOperation = "destination-in"; l.fillStyle = T.radial(l, 112.5, 112.5, 84, [[0, "#000"], [0.72, "rgba(0,0,0,.9)"], [0.93, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,0)"]]); l.fillRect(0, 0, 225, 225); imagenes.luz = L;
  // ---------- ambiente ----------
  const a = T.lienzo(), k = T.g(a); k.strokeStyle = "#8a6620"; k.lineWidth = 1.3; T.disco(k, C, C, 207); k.stroke(); T.disco(k, C, C, RS); k.stroke(); T.disco(k, C, sy, sr); k.stroke(); k.save(); T.disco(k, C, C, RS - 3); k.clip(); T.disco(k, C, sy, sr + 2); k.strokeStyle = "#5a3410"; k.lineWidth = 1.2; for (let j = -5; j < 6; j++) { k.beginPath(); for (let x = 40; x < 420; x += 6) { const y = C + j * 44 + (x - C) * 0.58 + Math.sin(x * 0.03 + j) * 11; x > 40 ? k.lineTo(x, y) : k.moveTo(x, y); } k.stroke(); } k.restore(); T.disco(k, C, sy, sr - 1); k.fillStyle = "#000"; k.fill(); for (let i = 0; i < 12; i++) if (i !== 6) T.girado(k, i * 30, () => { k.fillStyle = "#000"; k.fillRect(C - 9, C - 171, 18, 42); k.strokeStyle = "#e0bd62"; k.lineWidth = 1.4; if (!i) { k.strokeRect(C - 8, C - 168, 6, 36); k.strokeRect(C + 2, C - 168, 6, 36); } else k.strokeRect(C - 3, C - 168, 6, i % 3 ? 26 : 36); }); imagenes.amb = a;
  // ---------- agujas de oro con ónix al medio ----------
  const aguja = (largo, w, amb) => T.aguja((q) => {
    const f = (e) => T.poligono(q, [[C, C - largo + e * 3], [C + w / 2 - e, C - largo * 0.36], [C + 3.6 - e * 0.5, C + 24 - e], [C - 3.6 + e * 0.5, C + 24 - e], [C - w / 2 + e, C - largo * 0.36]]);
    if (amb) { f(0); q.fillStyle = "#000"; q.fill(); q.strokeStyle = "#ffe6a0"; q.lineWidth = 2.2; q.stroke(); return; }
    f(-1.6); q.fillStyle = "#1c0e02"; q.fill(); f(0); q.fillStyle = T.dosCaras(q, "#fffbe2", "#c0903a"); q.fill(); T.poligono(q, [[C, C - largo * 0.82], [C + w * 0.16, C - largo * 0.38], [C, C - 24], [C - w * 0.16, C - largo * 0.38]]); q.fillStyle = "#0c0a0a"; q.fill(); T.eje(q, 9.5, { paradas: T.ORO });
  }, w + 8, { sombraAlfa: 0.75 });
  const s = T.chica(92, (q, m) => { q.fillStyle = "#ffe08a"; T.poligono(q, [[m - 0.7, m - 36], [m + 0.7, m - 36], [m + 1.6, m + 12], [m - 1.6, m + 12]]); q.fill(); T.disco(q, m, m, 4); q.fill(); T.disco(q, m, m, 1.5); q.fillStyle = "#3a2408"; q.fill(); }); imagenes.chico = s.img;
  return {
    ficha: { nombre: "Ojo de tigre", descripcion: "Piedra de fibras doradas y marrones con una franja de luz que se corre cuando movés la muñeca, igual que en la piedra de verdad. Aro de ónix, caja y agujas de oro.", estilo: "Analógica", acento: "#D9962E" },
    tipo: "ANALOG", comentario: "Piedra calculada; la franja de luz sigue la inclinación de la muñeca.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera"), `<PartImage name="luz" x="0" y="0" width="450" height="450"><Image resource="luz"/><Gyro x="clamp([ACCELEROMETER_ANGLE_X], -40, 40) * -0.45" y="clamp([ACCELEROMETER_ANGLE_Y], -40, 40) * 0.8"/></PartImage>`]) + X.soloAmbiente([X.imagen("amb", "amb")])
      + X.vueltaPorMinuto("chico", C, sy, 92, { extra: X.ambiente("alpha", 0) }) + T.A.agujas(imagenes, { hora: aguja(98, 20), minuto: aguja(160, 17), horaAmb: aguja(98, 16, 1), minutoAmb: aguja(160, 13, 1) }),
  };
});
