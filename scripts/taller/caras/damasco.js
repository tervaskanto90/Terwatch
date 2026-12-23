// Damasco: acero plegado y revelado con ácido (vetas de agua), números calados y agujas tornasoladas a la llama.
T.cara("damasco", () => {
  const C = T.C, imagenes = {}, X = T.xml, c = T.lienzo(), g = T.g(c);
  const n1 = T.B.ruido(5, [120, 58, 26], [1, 0.55, 0.22]), n2 = T.B.ruido(19, [90, 40, 18], [1, 0.6, 0.3]), nf = T.B.ruido(77, [5, 3], [1, 0.8]);
  // vetas: curvas de nivel de una superficie con nudos (escalera y gota)
  const NUDOS = [[120, 120, 60], [330, 150, 52], [225, 330, 66], [95, 300, 44], [350, 320, 48], [230, 90, 40]];
  const patron = (x, y) => { let h = n1(x, y) * 9 + n2(x, y) * 2.4 + (x * 0.6 + y) * 0.012; for (const [a, b, r] of NUDOS) { const d = Math.hypot(x - a, y - b) / r; h += 2.2 * Math.exp(-d * d); } return h; };
  const im = g.createImageData(450, 450);
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    const h = patron(x, y), f = h * 6.2, u = f - Math.floor(f), cap = Math.floor(f) % 3, s = Math.min(1, Math.min(u, 1 - u) * 5), base = [0.2, 0.74, 0.44][(cap + 3) % 3], d = patron(x + 1, y + 1) - h, A = Math.atan2(y - C, x - C), br = 0.16 * Math.cos((A + 2.35) * 2);
    const v = base * (0.62 + 0.38 * s) + d * 0.7 + br + (nf(x, y) - 0.5) * 0.1 - (Math.hypot(x - C, y - C) / 225) ** 3 * 0.14, k = (y * 450 + x) * 4, q = Math.max(0, Math.min(1, v));
    im.data[k] = 24 + 212 * q; im.data[k + 1] = 28 + 214 * q; im.data[k + 2] = 34 + 218 * q; im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0); T.recortarDisco(c, 225);
  // disco central rebajado, con el mismo dibujo pero en tono pavonado
  g.save(); T.disco(g, C, C, 132); g.clip(); g.globalCompositeOperation = "multiply"; g.fillStyle = T.lineal(g, 110, 110, 340, 340, [[0, "#8fa6d6"], [0.5, "#6a7cb0"], [1, "#54508a"]]); g.fillRect(0, 0, 450, 450); g.globalCompositeOperation = "source-over"; g.shadowColor = "rgba(0,0,0,.9)"; g.shadowBlur = 14; g.shadowOffsetX = 4; g.shadowOffsetY = 6; g.strokeStyle = "#000"; g.lineWidth = 6; T.disco(g, C, C, 135); g.stroke(); g.restore();
  g.strokeStyle = T.lineal(g, 100, 100, 350, 350, [[0, "#3a4048"], [0.5, "#a7aeb6"], [1, "#ffffff"]]); g.lineWidth = 2; T.disco(g, C, C, 133); g.stroke();
  // números calados: borde negro y pasta clara adentro
  const cal = (fn) => { g.fillStyle = "#05070a"; g.save(); g.shadowColor = "rgba(0,0,0,.95)"; g.shadowBlur = 9; fn(); fn(); g.restore(); for (const [dx, dy] of [[-1.8, 0], [1.8, 0], [0, -1.8], [0, 1.8], [-1.3, -1.3], [1.3, 1.3], [-1.3, 1.3], [1.3, -1.3]]) { g.save(); g.translate(dx, dy); fn(); g.restore(); } g.fillStyle = "#f4eeda"; fn(); };
  for (let h = 0; h < 12; h++) { const [x, y] = T.pol(170, h * 30); if (h % 3 === 0) { const s = String(h || 12); cal(() => { g.font = '52px "bebas"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y + 3); }); } else T.girado(g, h * 30, () => cal(() => { T.poligono(g, [[C - 6, C - 193], [C + 6, C - 193], [C + 3.6, C - 148], [C - 3.6, C - 148]]); g.fill(); })); }
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => cal(() => { T.disco(g, C, C - 206, i % 5 ? 1.1 : 2.6); g.fill(); }));
  T.B.bisel(g, 216, 225, "acero"); g.fillStyle = T.radial(g, C - 90, C - 110, 320, [[0, "rgba(255,255,255,.2)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.4)"]]); T.disco(g, C, C, 225); g.fill(); imagenes.esfera = c;
  // ambiente: curvas de nivel finas en el disco
  const a = T.lienzo(), ga = T.g(a), ia = ga.createImageData(450, 450); for (let y = 90; y < 360; y++) for (let x = 90; x < 360; x++) { if (Math.hypot(x - C, y - C) > 130) continue; const f = patron(x, y) * 1.1, u = f - Math.floor(f), g1 = Math.hypot(patron(x + 1, y) - patron(x, y), patron(x, y + 1) - patron(x, y)) * 1.1, t = Math.max(0, 1 - Math.min(u, 1 - u) / Math.max(g1, 0.004) / 0.8), k = (y * 450 + x) * 4; ia.data[k] = 84; ia.data[k + 1] = 98; ia.data[k + 2] = 128; ia.data[k + 3] = 255 * t; } ga.putImageData(ia, 0, 0);
  for (let h = 0; h < 12; h++) { const [x, y] = T.pol(170, h * 30); if (h % 3 === 0) T.texto(ga, String(h || 12), x, y + 3, { fuente: "bebas", tam: 50, color: "#b9c0c8" }); else T.girado(ga, h * 30, () => { ga.strokeStyle = "#8b929a"; ga.lineWidth = 1.4; T.poligono(ga, [[C - 5, C - 192], [C + 5, C - 192], [C + 3, C - 150], [C - 3, C - 150]]); ga.stroke(); }); } imagenes.esfera_amb = a;
  // agujas al calor: paja, bronce, violeta, azul
  const calor = (largo, w, amb) => T.aguja((k) => { const p = (m) => T.poligono(k, [[C, C - largo - 2 * m], [C + w / 2 + m, C - largo + 18], [C + w / 2 + m, C + 26], [C - w / 2 - m, C + 26], [C - w / 2 - m, C - largo + 18]]); if (amb) { p(0); k.fillStyle = "#e2e6ea"; k.fill(); return; } p(1.8); k.fillStyle = "#fbfcfd"; k.fill(); p(0); k.fillStyle = T.lineal(k, 0, C - largo, 0, C + 10, [[0, "#3aa0ff"], [0.28, "#2742d8"], [0.52, "#8226b4"], [0.72, "#d2542c"], [0.9, "#f0b13c"], [1, "#f7e2a0"]]); k.fill(); k.save(); p(0); k.clip(); k.fillStyle = "rgba(255,255,255,.34)"; k.fillRect(C - w / 2, 0, w / 2, 450); k.fillStyle = "rgba(0,0,20,.18)"; k.fillRect(C, 0, w, 450); k.restore(); T.eje(k, 10); }, w + 8, { sombraAlfa: 0.85 });
  const seg = T.aguja((k) => { k.fillStyle = "#101318"; k.fillRect(C - 1.9, C - 201, 3.8, 243); k.fillStyle = "#ffb63c"; k.fillRect(C - 1, C - 200, 2, 241); T.disco(k, C, C, 4.6); k.fill(); }, 10);
  return {
    ficha: { nombre: "Damasco", descripcion: "Acero plegado muchas veces, como el de los cuchillos antiguos: cada veta es una capa. Números claros incrustados y agujas pintadas sólo con el calor de la llama.", estilo: "Analógica", acento: "#6E7FE0" },
    tipo: "ANALOG", comentario: "Acero de Damasco (curvas de nivel de un ruido con nudos), números incrustados y agujas tornasoladas.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera")]) + X.soloAmbiente([X.imagen("esfera_amb", "esfera_amb")]) + T.A.agujas(imagenes, { hora: calor(112, 14), minuto: calor(178, 10), horaAmb: calor(112, 14, 1), minutoAmb: calor(178, 10, 1) }) + T.A.segundero(imagenes, seg),
  };
});
