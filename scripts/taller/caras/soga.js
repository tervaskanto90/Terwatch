// Talabartero: suela repujada a mano. Flor central y guarda de hojas estampadas a golpe, costura de tiento crudo,
// tachas de plata en las horas y números quemados.
T.cara("soga", () => {
  const C = T.C, imagenes = {}, az = T.azar(23);
  const c = T.lienzo(), g = T.g(c);
  // ---------- cuero: poros y arrugas por ruido con luz rasante ----------
  const im = g.createImageData(450, 450), n1 = T.B.ruido(3, [9, 5, 2.6], [1, 0.8, 0.5]), n2 = T.B.ruido(8, [130, 60, 24], [1, 0.6, 0.3]);
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    const h = n1(x, y), l = (n1(x + 1.4, y + 1.4) - h) * 120, m = n2(x, y), d = Math.hypot(x - 165, y - 140) / 330, k = (y * 450 + x) * 4, t = 0.72 + m * 0.5 - d * 0.42;
    im.data[k] = 168 * t + l + 8; im.data[k + 1] = 92 * t + l * 0.8; im.data[k + 2] = 44 * t + l * 0.6; im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0); T.recortarDisco(c, 225);
  // repujado: el surco es oscuro arriba a la izquierda y claro abajo a la derecha; lo que rodea se hunde y se tiñe
  const surco = (fn, w = 2) => { g.lineCap = g.lineJoin = "round"; g.save(); g.translate(0.9, 1.1); g.strokeStyle = "rgba(255,205,150,.5)"; g.lineWidth = w; fn(); g.stroke(); g.restore(); g.strokeStyle = "rgba(38,14,4,.82)"; g.lineWidth = w; fn(); g.stroke(); };
  const relieve = (fn) => { // panza de la hoja: luz de un lado, sombra del otro
    g.save(); fn(); g.clip(); g.shadowColor = "rgba(255,214,160,.75)"; g.shadowBlur = 7; g.shadowOffsetX = 3; g.shadowOffsetY = 3; g.strokeStyle = "rgba(0,0,0,.01)";
    g.fillStyle = "rgba(210,130,70,.22)"; g.fillRect(0, 0, 450, 450); g.shadowColor = "rgba(30,10,0,.75)"; g.shadowOffsetX = -2.5; g.shadowOffsetY = -3; g.lineWidth = 3; g.strokeStyle = "rgba(60,22,6,.6)"; fn(); g.stroke(); g.restore();
  };
  // fondo hundido entre la flor y la guarda, picado con punzón
  T.aro(g, C, C, 62, 142); g.fillStyle = "rgba(46,16,5,.55)"; g.fill("evenodd");
  for (let i = 0; i < 3000; i++) { const r = 64 + az() * 76, [x, y] = T.pol(r, az() * 360); T.disco(g, x, y, 1.1); g.fillStyle = "rgba(20,6,0,.5)"; g.fill(); T.disco(g, x + 0.7, y + 0.8, 0.7); g.fillStyle = "rgba(230,150,90,.28)"; g.fill(); }
  // acantos: seis hojas grandes que giran, con nervaduras
  const cuero = (t = 1) => T.lineal(g, C - 140, C - 140, C + 140, C + 140, [[0, `rgba(216,132,72,${t})`], [0.5, `rgba(172,94,44,${t})`], [1, `rgba(122,60,24,${t})`]]);
  const hoja = (giro) => T.girado(g, giro, () => {
    const p = () => { g.beginPath(); g.moveTo(C - 8, C - 62); g.bezierCurveTo(C - 44, C - 70, C - 40, C - 112, C - 10, C - 136); g.bezierCurveTo(C + 14, C - 148, C + 52, C - 132, C + 56, C - 108); g.bezierCurveTo(C + 48, C - 122, C + 30, C - 122, C + 26, C - 106); g.bezierCurveTo(C + 40, C - 104, C + 42, C - 88, C + 32, C - 80); g.bezierCurveTo(C + 26, C - 94, C + 12, C - 92, C + 10, C - 80); g.bezierCurveTo(C + 18, C - 74, C + 16, C - 66, C + 8, C - 61); g.closePath(); };
    T.conSombra(g, () => { p(); g.fillStyle = "#3a1808"; g.fill(); }, { blur: 5, dx: 0, dy: 0, color: "rgba(20,6,0,.9)" });
    p(); g.fillStyle = cuero(); g.fill(); relieve(p); surco(p, 1.8);
    for (const [x1, y1, x2, y2, x3, y3] of [[-6, -64, -26, -104, 22, -134], [-4, -66, -14, -100, 20, -116], [-2, -64, 0, -92, 26, -96]]) surco(() => { g.beginPath(); g.moveTo(C + x1, C + y1); g.quadraticCurveTo(C + x2, C + y2, C + x3, C + y3); }, 1.1);
  });
  for (let i = 0; i < 6; i++) hoja(i * 60 + 6);
  // flor central de tres vueltas de pétalos
  T.disco(g, C, C, 62); g.fillStyle = cuero(); g.fill();
  const petalos = (n, r0, r1, giro) => { for (let i = 0; i < n; i++) T.girado(g, giro + i * (360 / n), () => { const w = ((Math.PI * r1) / n) * 1.02, p = () => { g.beginPath(); g.moveTo(C - w * 0.35, C - r0); g.bezierCurveTo(C - w * 1.25, C - r1 * 0.86, C - w * 0.6, C - r1, C, C - r1 + 3); g.bezierCurveTo(C + w * 0.6, C - r1, C + w * 1.25, C - r1 * 0.86, C + w * 0.35, C - r0); g.closePath(); }; T.conSombra(g, () => { p(); g.fillStyle = cuero(); g.fill(); }, { blur: 4, dx: 1, dy: 2, color: "rgba(25,8,0,.8)" }); relieve(p); surco(p, 1.6); surco(() => { g.beginPath(); g.moveTo(C, C - r0 - 2); g.lineTo(C, C - r1 * 0.76); }, 1); }); };
  petalos(8, 26, 64, 0); petalos(8, 16, 44, 22.5); T.conSombra(g, () => { T.disco(g, C, C, 21); g.fillStyle = "#8a4a22"; g.fill(); }, { blur: 5, dx: 1, dy: 2 });
  // aro grabado y pista de horas
  for (const r of [146, 150, 200]) surco(() => T.disco(g, C, C, r), 1.7);
  for (let i = 0; i < 60; i++) if (i % 5) { const [x, y] = T.pol(192, i * 6); T.disco(g, x, y, 1.8); g.fillStyle = "rgba(30,10,2,.85)"; g.fill(); T.disco(g, x + 0.8, y + 0.9, 1); g.fillStyle = "rgba(255,200,140,.45)"; g.fill(); }
  const NUM = { 0: "12", 3: "3", 6: "6", 9: "9" };
  for (let h = 0; h < 12; h++) {
    const [x, y] = T.pol(174, h * 30);
    if (NUM[h]) { T.texto(g, NUM[h], x + 1.1, y + 2.3, { fuente: "playfair600", tam: 38, color: "rgba(255,214,160,.85)" }); T.texto(g, NUM[h], x, y + 1, { fuente: "playfair600", tam: 38, color: "#1a0702" }); continue; }
    // tacha de plata: media esfera con anillo de granitos
    T.conSombra(g, () => { T.disco(g, x, y, 11); g.fillStyle = "#000"; g.fill(); }, { blur: 5, dx: 2, dy: 3 });
    for (let i = 0; i < 14; i++) { const [px, py] = T.pol(9.6, i * (360 / 14), x, y); T.disco(g, px, py, 2.2); g.fillStyle = T.radial(g, px, py, 2.4, [[0, "#fff"], [0.6, "#b9bec4"], [1, "#4d5258"]], px - 0.8, py - 0.8); g.fill(); }
    T.disco(g, x, y, 7.8); g.fillStyle = T.radial(g, x, y, 8, [[0, "#ffffff"], [0.35, "#dfe3e7"], [0.75, "#868d95"], [1, "#3f454c"]], x - 2.6, y - 3); g.fill();
  }
  // costura de tiento crudo en el borde
  T.aro(g, C, C, 206, 220); g.fillStyle = "rgba(30,10,2,.35)"; g.fill("evenodd");
  for (let i = 0; i < 72; i++) T.girado(g, i * 5, () => {
    for (const x of [-7.4, 7.4]) { T.disco(g, C + x, C - 213, 2); g.fillStyle = "#140500"; g.fill(); }
    T.conSombra(g, () => { g.save(); g.translate(C, C - 213); g.rotate(-0.16); T.caja(g, -7, -2.6, 14, 5.2, 2.6); g.fillStyle = T.lineal(g, 0, -2.6, 0, 2.6, [[0, "#fff4da"], [0.5, "#e8d2a4"], [1, "#a8854f"]]); g.fill(); g.restore(); }, { blur: 2.5, dx: 1, dy: 1.6, color: "rgba(0,0,0,.7)" });
  });
  g.strokeStyle = "rgba(0,0,0,.7)"; g.lineWidth = 3; T.disco(g, C, C, 224); g.stroke();
  g.fillStyle = T.radial(g, C - 70, C - 90, 330, [[0, "rgba(255,230,190,.16)"], [0.5, "rgba(255,230,190,0)"], [1, "rgba(20,5,0,.5)"]]); T.disco(g, C, C, 225); g.fill();
  imagenes.esfera = c;

  const a = T.lienzo(), ga = T.g(a); ga.strokeStyle = "#6e4526"; ga.lineWidth = 1.2;
  for (let i = 0; i < 8; i++) T.girado(ga, i * 45, () => { const r1 = 62, w = ((Math.PI * r1) / 8) * 1.02; ga.beginPath(); ga.moveTo(C - w * 0.35, C - 26); ga.bezierCurveTo(C - w * 1.25, C - r1 * 0.86, C - w * 0.6, C - r1, C, C - r1 + 3); ga.bezierCurveTo(C + w * 0.6, C - r1, C + w * 1.25, C - r1 * 0.86, C + w * 0.35, C - 26); ga.stroke(); });
  for (let h = 0; h < 12; h++) { const [x, y] = T.pol(174, h * 30); if (NUM[h]) T.texto(ga, NUM[h], x, y + 1, { fuente: "playfair600", tam: 36, color: "#c08a55" }); else { T.disco(ga, x, y, 6); ga.fillStyle = "#a9aeb4"; ga.fill(); } }
  for (let i = 0; i < 72; i += 2) T.girado(ga, i * 5, () => { ga.fillStyle = "#6b5a3c"; ga.fillRect(C - 6, C - 214, 12, 2); });
  imagenes.esfera_amb = a;
  // agujas de facón: hoja de plata y cabo
  const facon = (largo, ancho, cola, amb) => T.aguja((k) => {
    const p = (m) => { k.beginPath(); k.moveTo(C, C - largo - m * 2); k.quadraticCurveTo(C + ancho / 2 + m, C - largo * 0.72, C + ancho / 2 + m, C - 26); k.lineTo(C - ancho / 2 - m, C - 26); k.quadraticCurveTo(C - ancho / 2 - m, C - largo * 0.72, C, C - largo - m * 2); k.closePath(); };
    if (amb) { k.fillStyle = "#cfd3d8"; p(0); k.fill(); k.fillRect(C - 3, C - 26, 6, 26 + cola); T.disco(k, C, C, 7); k.fill(); return; }
    p(1.4); k.fillStyle = "#140a05"; k.fill(); p(0); k.fillStyle = T.dosCaras(k, "#ffffff", "#9aa1a9"); k.fill();
    k.fillStyle = "#140a05"; k.fillRect(C - 5.4, C - 27, 10.8, 29 + cola); k.fillStyle = T.lineal(k, C - 5, 0, C + 5, 0, [[0, "#fff3c4"], [0.4, "#dcb45a"], [1, "#7d5a18"]]); k.fillRect(C - 4.2, C - 25, 8.4, 26 + cola); k.fillRect(C - ancho / 2 - 2, C - 29, ancho + 4, 5);
    k.fillStyle = "rgba(60,30,5,.6)"; for (let y = -18; y < cola - 2; y += 5) k.fillRect(C - 4.2, C + y, 8.4, 1.2); T.eje(k, 9, { punto: false });
  }, ancho + 10, { sombraAlfa: 0.7 });
  const seg = T.aguja((k) => { k.fillStyle = "#140a05"; k.fillRect(C - 1.7, C - 188, 3.4, 226); k.fillStyle = "#f3e2ba"; k.fillRect(C - 0.8, C - 187, 1.6, 224); T.disco(k, C, C, 3.6); k.fill(); }, 10, { sombraAlfa: 0.5 });
  return {
    ficha: { nombre: "Talabartero", descripcion: "Suela trabajada a mano como en un apero de campo: hojas y flor repujadas, costura de tiento crudo, tachas de plata en las horas y agujas con forma de facón.", estilo: "Analógica", acento: "#C9793F" },
    tipo: "ANALOG", comentario: "Cuero repujado con costura de tiento, tachas de plata y agujas facón.", imagenes,
    xml: T.xml.soloActiva([T.xml.imagen("esfera", "esfera")]) + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
      + T.A.agujas(imagenes, { hora: facon(112, 13, 20), minuto: facon(170, 10, 24), horaAmb: facon(112, 13, 20, 1), minutoAmb: facon(170, 10, 24, 1) }) + T.A.segundero(imagenes, seg),
  };
});
