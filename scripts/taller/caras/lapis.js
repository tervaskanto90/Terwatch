// Lapislázuli: piedra azul con vetas de calcita y chispas de pirita, y un abanico art déco de oro incrustado abajo.
T.cara("lapis", () => {
  const C = T.C, imagenes = {}, az = T.azar(61), c = T.lienzo(), g = T.g(c), X = T.xml;
  // ---------- piedra: ruido deformado, vetas donde el ruido cruza el medio ----------
  const im = g.createImageData(450, 450), n1 = T.B.ruido(12, [150, 70, 30, 12], [1, 0.6, 0.35, 0.2]), n2 = T.B.ruido(31, [110, 50, 20], [1, 0.6, 0.3]), n3 = T.B.ruido(47, [26, 11, 5], [1, 0.7, 0.5]);
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    const dx = (n2(x, y) - 0.5) * 120, dy = (n2(y, x) - 0.5) * 120, a = n1(Math.max(0, Math.min(449, x + dx)), Math.max(0, Math.min(449, y + dy))), f = n3(x, y);
    const v = Math.max(0, 1 - Math.abs(a - 0.6) * 62) * Math.max(0, n2(449 - x, y) - 0.4) * 3 * (0.5 + f), t = 0.35 + a * 0.75 + (f - 0.5) * 0.5, k = (y * 450 + x) * 4, w = Math.min(0.75, v);
    im.data[k] = (16 + 28 * t) * (1 - w) + 190 * w; im.data[k + 1] = (28 + 58 * t) * (1 - w) + 205 * w; im.data[k + 2] = (92 + 118 * t) * (1 - w) + 235 * w; im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  // pirita en rachas
  for (let i = 0; i < 1500; i++) { const x = az() * 450, y = az() * 450, d = n1(x, y); if (Math.abs(d - 0.52) > 0.05 && az() > 0.12) continue; const r = 0.4 + az() * az() * 1.7; g.fillStyle = ["#ffe9a0", "#e0b24a", "#fff6d0", "#b98a2c"][i % 4]; T.poligono(g, [[x - r, y], [x, y - r * 0.8], [x + r, y + r * 0.2], [x + r * 0.2, y + r]]); g.fill(); }
  T.recortarDisco(c, 214);
  // ---------- abanico de oro: rayos alternados que nacen abajo ----------
  const FX = C, FY = 372, oro = (x0, y0, x1, y1) => T.lineal(g, x0, y0, x1, y1, [[0, "#fff6cf"], [0.3, "#e9c566"], [0.6, "#a87a26"], [0.85, "#f2d98c"], [1, "#94691c"]]);
  const filete = (fn, w = 2) => { g.lineCap = "round"; g.lineJoin = "round"; g.save(); g.translate(1, 1.4); g.strokeStyle = "rgba(0,0,20,.7)"; g.lineWidth = w + 0.6; fn(); g.stroke(); g.restore(); g.strokeStyle = oro(80, 60, 370, 400); g.lineWidth = w; fn(); g.stroke(); };
  g.save(); T.disco(g, C, C, 168); g.clip();
  for (let i = -7; i <= 7; i++) { const a = i * 11.6, r = i % 2 ? 176 : 214; const p = () => { const w = 4.6; g.beginPath(); g.moveTo(...T.pol(56, a, FX, FY)); g.lineTo(...T.pol(r - 16, a - w, FX, FY)); g.lineTo(...T.pol(r, a, FX, FY)); g.lineTo(...T.pol(r - 16, a + w, FX, FY)); g.closePath(); };
    if (i % 2 === 0) { T.conSombra(g, () => { p(); g.fillStyle = "#6b4a10"; g.fill(); }, { blur: 4, dx: 1.5, dy: 2.5, color: "rgba(0,0,25,.8)" }); g.save(); p(); g.clip(); const [mx, my] = T.pol(r, a, FX, FY), [qx, qy] = T.pol(12, a + 90, 0, 0); g.fillStyle = T.lineal(g, (FX + mx) / 2 - qx, (FY + my) / 2 - qy, (FX + mx) / 2 + qx, (FY + my) / 2 + qy, [[0, "#fff3c0"], [0.5, "#dcb350"], [0.5, "#a97c28"], [1, "#7c5614"]]); g.fillRect(0, 0, 450, 450); g.restore(); } else filete(p, 1.4); }
  for (const [r, w] of [[56, 2.4], [44, 1.4], [32, 2.4]]) filete(() => { g.beginPath(); g.arc(FX, FY, r, Math.PI, 0); }, w);
  g.restore();
  // pista de minutos: dos filetes, con horas facetadas dobles y triples al estilo déco
  filete(() => T.disco(g, C, C, 206), 1.6); filete(() => T.disco(g, C, C, 168), 1.6);
  for (let i = 0; i < 60; i++) if (i % 5) T.girado(g, i * 6, () => { g.fillStyle = "#e9c566"; g.fillRect(C - 0.7, C - 204, 1.4, 6); });
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => { const q = h % 3 === 0 ? [-9, 0, 9] : [0], L = (dx) => (dx ? 22 : 31); q.forEach((dx) => { const w = 5.4, y = C - 203, l = L(dx), p = () => T.poligono(g, [[C + dx - w / 2, y], [C + dx + w / 2, y], [C + dx + w / 2, y + l - 5], [C + dx, y + l], [C + dx - w / 2, y + l - 5]]); T.conSombra(g, () => { p(); g.fillStyle = "#3b2a08"; g.fill(); }, { blur: 3, dx: 1.5, dy: 2.5, color: "rgba(0,0,20,.85)" }); g.save(); p(); g.clip(); g.fillStyle = "#fff0b8"; g.fillRect(C + dx - w, y, w, l); g.fillStyle = "#a97a24"; g.fillRect(C + dx, y, w, l); g.restore(); }); });
  // pulido de la piedra
  g.fillStyle = T.radial(g, C - 80, C - 110, 330, [[0, "rgba(210,225,255,.26)"], [0.35, "rgba(200,215,255,.05)"], [0.7, "rgba(0,0,20,.1)"], [1, "rgba(0,0,15,.6)"]]); T.disco(g, C, C, 214); g.fill();
  T.B.bisel(g, 211, 225, "oro"); imagenes.esfera = c;
  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#8f7331"; ga.lineWidth = 1.2; for (let i = -6; i <= 6; i += 2) { const q = i * 11.6; T.poligono(ga, [T.pol(56, q, FX, FY), T.pol(198, q - 4.6, FX, FY), T.pol(214, q, FX, FY), T.pol(198, q + 4.6, FX, FY)]); ga.save(); ga.restore(); ga.stroke(); }
  ga.save(); ga.globalCompositeOperation = "destination-in"; T.disco(ga, C, C, 166); ga.fill(); ga.restore();
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => { ga.fillStyle = "#caa24a"; (h % 3 ? [0] : [-9, 0, 9]).forEach((dx) => ga.fillRect(C + dx - 1.6, C - 203, 3.2, dx ? 20 : 29)); });
  imagenes.esfera_amb = a;
  const mano = (largo, w, amb) => T.aguja((k) => { const p = (m) => T.poligono(k, [[C, C - largo - m * 2], [C + w / 2 + m, C - largo + 24], [C + w * 0.28 + m, C + 22 + m], [C - w * 0.28 - m, C + 22 + m], [C - w / 2 - m, C - largo + 24]]); if (amb) { p(0); k.fillStyle = "#f1dca0"; k.fill(); return; } p(2.2); k.fillStyle = "#0a1230"; k.fill(); p(0); k.fillStyle = T.dosCaras(k, "#ffffff", "#c9d3e6"); k.fill(); T.eje(k, 9, { paradas: T.ORO }); }, w + 6, { sombraAlfa: 0.7 });
  const seg = T.aguja((k) => { k.fillStyle = "#fff3c4"; k.fillRect(C - 0.9, C - 192, 1.8, 232); T.poligono(k, [[C, C + 24], [C + 6, C + 36], [C, C + 48], [C - 6, C + 36]]); k.fill(); T.disco(k, C, C, 4); k.fill(); }, 14);
  return {
    ficha: { nombre: "Lapislázuli", descripcion: "Piedra azul profunda con vetas claras y chispas doradas, como un cielo de noche. Encima, un abanico de oro de los años 20 y horas en escalera.", estilo: "Analógica", acento: "#3E66D8" },
    tipo: "ANALOG", comentario: "Lapislázuli con pirita (ruido deformado) y abanico art déco de oro.", imagenes,
    xml: X.soloActiva([X.imagen("esfera", "esfera")]) + X.soloAmbiente([X.imagen("esfera_amb", "esfera_amb")]) + T.A.agujas(imagenes, { hora: mano(112, 13), minuto: mano(172, 9.5), horaAmb: mano(112, 13, 1), minutoAmb: mano(172, 9.5, 1) }) + T.A.segundero(imagenes, seg),
  };
});
