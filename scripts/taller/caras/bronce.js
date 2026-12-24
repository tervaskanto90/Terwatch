// Bronce: reloj de exploración con la caja de bronce envejecida por la sal. El verdín se junta en los grabados.
T.cara("bronce", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c);
  const n1 = T.B.ruido(12, [52, 22, 9], [1, 0.7, 0.45]), n2 = T.B.ruido(29, [7, 3], [1, 0.8]), n3 = T.B.ruido(40, [120, 50], [1, 0.5]);
  // ---------- bisel: metal viejo; el relieve (1 = parte alta) decide dónde queda el verdín ----------
  const rel = T.lienzo(), r = T.g(rel); r.fillStyle = "#fff"; T.aro(r, C, C, 166, 225); r.fill("evenodd"); r.fillStyle = "#000"; r.strokeStyle = "#000";
  for (let i = 0; i < 60; i++) T.girado(r, i * 6, () => { if (i % 5) { if (i < 15 || i % 5 === 0) { r.fillRect(C - 1.1, C - 208, 2.2, 11); } else { T.disco(r, C, C - 203, 1.7); r.fill(); } } });
  for (let i = 1; i < 12; i++) T.girado(r, i * 30, () => { if (i % 2) r.fillRect(C - 2.8, C - 211, 5.6, 25); else { r.font = '34px "sairacond600"'; r.textAlign = "center"; r.textBaseline = "middle"; r.fillText(String(i * 5), C, C - 197); } });
  T.poligono(r, [[C - 15, C - 212], [C + 15, C - 212], [C, C - 185]]); r.fill();
  const RL = r.getImageData(0, 0, 450, 450).data, suave = T.lienzo(), rs = T.g(suave); rs.filter = "blur(3.2px)"; rs.drawImage(rel, 0, 0); const RS = rs.getImageData(0, 0, 450, 450).data;
  const im = g.createImageData(450, 450), mez = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), alto = (x, y) => RL[(y * 450 + x) * 4] / 255;
  for (let y = 1; y < 449; y++) for (let x = 1; x < 449; x++) {
    const d = Math.hypot(x - C, y - C); if (d > 225.5 || d < 160) continue;
    const k = (y * 450 + x) * 4, A = Math.atan2(y - C, x - C), h = alto(x, y), hs = RS[k] / 255, luz = 0.56 + 0.3 * Math.cos((A + 2.35)) * (d > 217 ? 1.4 : d < 176 ? -1.2 : 0.55) + 0.13 * Math.cos((A + 2.35) * 2), bordes = (alto(x + 1, y + 1) - alto(x - 1, y - 1)) * 0.36;
    let v = luz + (n2(x, y) - 0.5) * 0.17 + (n1(x, y) - 0.5) * 0.3 - bordes; v *= 0.5 + 0.5 * h;
    const met = v < 0.5 ? mez([44, 22, 8], [168, 104, 44], v * 2) : mez([168, 104, 44], [255, 222, 150], (v - 0.5) * 2);
    // verdín: hondo de los grabados, canto de afuera y manchas sueltas
    let p = (1 - hs) * 0.95 + Math.max(0, n1(x, y) - 0.53) * 3.4 + Math.max(0, n3(x, y) - 0.55) * 1.6 + (d > 220 || d < 171 ? 0.3 : 0) + (n2(x, y) - 0.5) * 0.7 - 0.2; p = Math.max(0, Math.min(1, p)); if (h < 0.5) p *= 0.5;
    const ver = mez([18, 62, 56], [128, 206, 178], Math.max(0, Math.min(1, v * 0.9 + (n2(x, y) - 0.5) * 0.5))), f = mez(met, ver, p * 0.86); im.data[k] = f[0]; im.data[k + 1] = f[1]; im.data[k + 2] = f[2]; im.data[k + 3] = 255;
  } g.putImageData(im, 0, 0); T.recortarDisco(c, 225);
  T.aro(g, C, C, 219, 225); g.fillStyle = T.radial(g, C, C, 225, [[0.972, "rgba(0,0,0,0)"], [1, "rgba(20,8,0,.75)"]]); g.fill("evenodd"); g.strokeStyle = "rgba(255,232,180,.35)"; g.lineWidth = 1; T.disco(g, C, C, 218.5); g.stroke();
  // perla de las 12
  T.disco(g, C, C - 202, 6); g.fillStyle = T.lineal(g, C - 6, C - 208, C + 6, C - 196, [[0, "#ffe9b8"], [1, "#6a3f14"]]); g.fill(); T.disco(g, C, C - 202, 4.2); g.fillStyle = T.radial(g, C, C - 202, 5, [[0, "#fdf6d8"], [1, "#cdbf8a"]]); g.fill();
  // ---------- esfera: petróleo que se va a negro, con textura de arena ----------
  const E = T.lienzo(), e = T.g(E); e.fillStyle = T.radial(e, C, C, 168, [[0, "#1d6a70"], [0.45, "#124c56"], [0.8, "#08262e"], [1, "#030d12"]], C - 14, C - 18); T.disco(e, C, C, 168); e.fill(); T.grano(E, 9, 6); T.recortarDisco(E, 168); g.drawImage(E, 0, 0);
  g.save(); T.disco(g, C, C, 168); g.clip(); g.shadowColor = "rgba(0,0,0,.95)"; g.shadowBlur = 14; g.shadowOffsetX = 5; g.shadowOffsetY = 7; g.strokeStyle = "#000"; g.lineWidth = 8; T.disco(g, C, C, 172); g.stroke(); g.restore();
  g.strokeStyle = T.lineal(g, 110, 110, 340, 340, [[0, "#3a1e08"], [0.5, "#b87a34"], [1, "#ffe0a0"]]); g.lineWidth = 2.2; T.disco(g, C, C, 168); g.stroke();
  const LUM = ["#fbf1cd", "#e2cf98"], BR = [[0, "#ffeabc"], [0.4, "#c98c44"], [1, "#5a3410"]];
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = i % 5 ? "rgba(240,226,184,.75)" : "#f3e7bd"; g.fillRect(C - (i % 5 ? 0.6 : 1.2), C - 161, i % 5 ? 1.2 : 2.4, i % 5 ? 6 : 9); });
  // números de bronce con pasta clara: 12, 6 y 9; el resto, bastones y fecha a las 3
  const num = (s, x, y) => { g.font = '58px "sairacond600"'; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.save(); g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 5; g.shadowOffsetX = 2; g.shadowOffsetY = 3; g.lineWidth = 6; g.strokeStyle = "#7a4a18"; g.strokeText(s, x, y); g.restore(); g.lineWidth = 5; g.strokeStyle = T.lineal(g, x - 22, y - 24, x + 22, y + 24, BR); g.strokeText(s, x, y); g.fillStyle = LUM[0]; g.fillText(s, x, y); };
  num("12", C, C - 118); num("6", C, C + 121); num("9", C - 120, C + 3);
  for (const h of [1, 2, 4, 5, 7, 8, 10, 11]) T.girado(g, h * 30, () => T.apliqueBarra(g, C - 6.5, C - 148, 13, 32, { metal: BR, lume: LUM, marco: 2.6 }, 2));
  T.ventana(g, C + 94, C - 15, 42, 30, { fondo: "#efe4c2", marco: BR, grosor: 3 });
  T.texto(g, "BRONCE", C, C - 66, { fuente: "sairacond600", tam: 17, color: "#f0e0b4", espaciado: 4 }); T.texto(g, "SAL Y VIENTO", C, C + 62, { fuente: "sairacond600", tam: 11.5, color: "#d9a45c", espaciado: 2.4 });
  imagenes.esfera = c;
  // ---------- ambiente ----------
  const a = T.lienzo(), k = T.g(a); k.strokeStyle = "#8a5a26"; k.lineWidth = 1.4; T.disco(k, C, C, 168); k.stroke(); T.disco(k, C, C, 218); k.stroke(); k.strokeStyle = "#3f8a74"; for (let i = 0; i < 12; i++) T.girado(k, i * 30, () => { k.beginPath(); k.moveTo(C, C - 212); k.lineTo(C, C - 190); k.stroke(); }); k.font = '58px "sairacond600"'; k.textAlign = "center"; k.textBaseline = "middle"; k.lineWidth = 1.5; k.strokeStyle = "#d8c48c"; for (const [s, x, y] of [["12", C, C - 118], ["6", C, C + 121], ["9", C - 120, C + 3]]) k.strokeText(s, x, y); for (const h of [1, 2, 3, 4, 5, 7, 8, 10, 11]) T.girado(k, h * 30, () => k.strokeRect(C - 5, C - 147, 10, 30)); imagenes.amb = a;
  // ---------- agujas: espada ancha y minutero largo ----------
  const aguja = (largo, w, amb) => T.aguja((q) => { const p = (z) => T.poligono(q, [[C, C - largo + z * 1.8], [C + w / 2 - z, C - largo + 24], [C + w * 0.3 - z, C - 26 - z * 0.4], [C - w * 0.3 + z, C - 26 - z * 0.4], [C - w / 2 + z, C - largo + 24]]); if (amb) { p(0); q.strokeStyle = "#f0e2b0"; q.lineWidth = 2; q.stroke(); q.fillStyle = "#f0e2b0"; q.fillRect(C - 2, C - 28, 4, 44); return; } q.fillStyle = "#c98c44"; q.fillRect(C - 3.6, C - 30, 7.2, 54); p(-1.2); q.fillStyle = "#2a1505"; q.fill(); p(0); q.fillStyle = T.dosCaras(q, "#ffe6b0", "#8a5520"); q.fill(); p(3.6); q.fillStyle = LUM[0]; q.fill(); T.eje(q, 11, { paradas: BR }); }, w + 8, { sombraAlfa: 0.75 });
  const seg = T.aguja((q) => { q.fillStyle = "#e8843a"; q.fillRect(C - 1.1, C - 158, 2.2, 200); T.disco(q, C, C - 112, 6.4); q.fill(); T.disco(q, C, C - 112, 4); q.fillStyle = LUM[0]; q.fill(); T.disco(q, C, C, 5); q.fillStyle = "#e8843a"; q.fill(); }, 16);
  const F = { fuente: "num", tam: 26 };
  return {
    ficha: { nombre: "Bronce", descripcion: "Un reloj de mar con la caja de bronce trabajada por la sal: el verdín se juntó en los números del borde. Esfera color petróleo, números que brillan y la fecha.", estilo: "Analógica", acento: "#B8793A" },
    tipo: "ANALOG", comentario: "Bisel de bronce con verdín calculado según el relieve; fecha a las 3.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera"), X.texto("fecha", C + 92, C - 16, 46, 32, X.plantilla("%d", ["[DAY]"]), { ...F, color: "#2A1A0A" })]) + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(98, 26), minuto: aguja(156, 20), horaAmb: aguja(98, 20, 1), minutoAmb: aguja(156, 15, 1) }) + T.A.segundero(imagenes, seg),
    fuentes: { num: { archivo: "sairacond600.ttf", texto: "0123456789" } },
  };
});
