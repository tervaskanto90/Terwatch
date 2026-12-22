// Tritio: de expedición. Caja de titanio granallado, esfera de carbono forjado (escamas prensadas en todas las
// direcciones) y tubos de gas que brillan solos: verdes en las horas, naranjas a las 12 y celeste en el minutero.
T.cara("tritio", () => {
  const C = T.C, imagenes = {}, R = 186, az = T.azar(5);
  const c = T.lienzo(), g = T.g(c);
  // bisel de titanio con doce muescas
  T.disco(g, C, C, 225); g.fillStyle = "#6f6b66"; g.fill();
  T.cepilladoCircular(g, 188, 225, { base: "#827d76", contraste: 0.5, lineas: 40 });
  const tmp = T.lienzo(); T.g(tmp).drawImage(c, 0, 0); T.grano(tmp, 13, 3); g.drawImage(tmp, 0, 0);
  for (let i = 0; i < 12; i++) T.girado(g, i * 30 + 15, () => {
    g.fillStyle = "rgba(0,0,0,.55)"; T.caja(g, C - 15, C - 228, 30, 12, 5); g.fill();
    g.strokeStyle = "rgba(255,250,240,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(C - 12, C - 215.5); g.lineTo(C + 12, C - 215.5); g.stroke();
  });
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = i % 5 ? "rgba(20,18,16,.75)" : "#141210"; const w = i % 5 ? 1.4 : 3; g.fillRect(C - w / 2, C - 208, w, i % 5 ? 6 : 10); });
  T.chaflan(g, 184, 189, { invertido: true, paradas: [[0, "#e8e2d8"], [0.5, "#4a4641"], [1, "#a8a196"]] });
  // carbono forjado
  g.save(); T.disco(g, C, C, R); g.clip(); g.fillStyle = "#101113"; g.fillRect(0, 0, 450, 450);
  for (let i = 0; i < 1500; i++) {
    const x = 30 + az() * 390, y = 30 + az() * 390, w = 8 + az() * 24, h = 4 + az() * 12, a = az() * Math.PI, l = Math.cos(a * 2 - 0.6) * 0.5 + 0.5, b = 14 + l * l * 62 + az() * 14;
    g.save(); g.translate(x, y); g.rotate(a);
    T.poligono(g, [[-w / 2, -h / 2 + az() * 3], [w * (az() * 0.3), -h / 2 - az() * 2], [w / 2, -h / 3], [w / 2 - az() * 5, h / 2], [-w / 3, h / 2 + az() * 2]]); g.clip();
    g.globalAlpha = 0.72; g.fillStyle = `rgb(${b},${b + 1},${b + 4})`; g.fillRect(-w, -h, 2 * w, 2 * h);
    for (let k = -h; k < h; k += 1.4) { g.fillStyle = az() < 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.25)"; g.fillRect(-w, k, 2 * w, 0.7); }
    g.restore();
  }
  g.fillStyle = T.radial(g, C - 50, C - 70, 260, [[0, "rgba(255,255,255,.1)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.6)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 5, cx: C, cy: C, r: R });
  // tubo de gas: soporte de metal, vidrio y luz
  const tubo = (k, x, y, w, h, [luz, tinte, osc], { halo = 14, soporte = true } = {}) => {
    if (halo) { k.save(); k.shadowColor = tinte; k.shadowBlur = halo; k.fillStyle = tinte; T.caja(k, x, y, w, h, w / 2); k.fill(); k.fill(); k.restore(); }
    if (soporte) { T.caja(k, x - 2.4, y - 2.4, w + 4.8, h + 4.8, 2.5); k.fillStyle = T.metal(k, x - 3, y - 3, w + 6, h + 6, [[0, "#d8d2c8"], [0.5, "#57534d"], [1, "#2a2825"]]); k.fill(); T.caja(k, x - 0.8, y - 0.8, w + 1.6, h + 1.6, w / 2); k.fillStyle = "#050505"; k.fill(); }
    T.caja(k, x, y, w, h, w / 2); k.fillStyle = T.lineal(k, x, 0, x + w, 0, [[0, osc], [0.35, luz], [0.6, tinte], [1, osc]]); k.fill();
    k.fillStyle = "rgba(255,255,255,.75)"; T.caja(k, x + w * 0.25, y + 2, w * 0.18, h - 4, 0.6); k.fill();
  };
  const VERDE = ["#e8ffd8", "#7dff6a", "#2a9a30"], NARANJA = ["#fff0d0", "#ff9a2e", "#b34a00"], CELESTE = ["#eaffff", "#54d8ff", "#1272a8"];
  const horas = (k, o) => { for (let h = 0; h < 12; h++) T.girado(k, h * 30, () => { if (!h) { tubo(k, C - 9.5, C - 176, 6, 32, NARANJA, o); tubo(k, C + 3.5, C - 176, 6, 32, NARANJA, o); } else tubo(k, C - 3, C - 174, 6, h % 3 ? 20 : 30, VERDE, o); }); };
  horas(g, {});
  T.texto(g, "TRITIO", C, 150, { fuente: "sairacond600", tam: 19, color: "#e6e1d8", espaciado: 6 });
  T.texto(g, "TITANIO · CARBONO FORJADO", C, 167, { fuente: "sairacond600", tam: 8, color: "#a59f95", espaciado: 1.6 });
  // ventana de fecha a las 6
  T.ventana(g, C - 19, 296, 38, 26, { fondo: "#0a0a0b", marco: [[0, "#cfc8bd"], [0.5, "#56524c"], [1, "#9d968b"]] });
  imagenes.esfera = c;
  const a = T.lienzo(), ga = T.g(a); horas(ga, { halo: 6, soporte: false }); imagenes.esfera_amb = a;

  const mano = (largo, ancho, tuboL, color, cola) => T.aguja((k) => {
    const pts = [[C - ancho / 2, C - 26], [C - ancho / 2, C - largo + 9], [C, C - largo], [C + ancho / 2, C - largo + 9], [C + ancho / 2, C - 26], [C + 3, C - 14], [C + 3, C + cola], [C - 3, C + cola], [C - 3, C - 14]];
    T.poligono(k, pts); k.fillStyle = T.lineal(k, C - ancho / 2, 0, C + ancho / 2, 0, [[0, "#f3eee6"], [0.5, "#b0a99e"], [0.52, "#77716a"], [1, "#4b4742"]]); k.fill();
    k.strokeStyle = "rgba(0,0,0,.6)"; k.lineWidth = 0.8; T.poligono(k, pts); k.stroke();
    tubo(k, C - 3, C - largo + 14, 6, tuboL, color, { halo: 7, soporte: false });
    T.eje(k, 9, { paradas: [[0, "#f3eee6"], [0.5, "#7d776f"], [1, "#3c3935"]] });
  }, ancho + 14, { sombraAlfa: 0.75 });
  const hora = mano(108, 15, 60, VERDE, 18), minuto = mano(164, 12, 104, CELESTE, 24);
  const segundo = T.aguja((k) => { k.fillStyle = "#ff8a1f"; T.poligono(k, [[C - 0.7, C - 176], [C + 0.7, C - 176], [C + 1.4, C + 40], [C - 1.4, C + 40]]); k.fill(); T.caja(k, C - 3, C + 26, 6, 20, 2); k.fill(); T.disco(k, C, C, 5); k.fill(); T.disco(k, C, C, 2); k.fillStyle = "#222"; k.fill(); }, 14);
  imagenes.cristal = T.cristal(R, 0.06);
  const fecha = (col) => T.xml.texto("fecha", C - 19, 296, 38, 26, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 21, color: col });
  return {
    ficha: { nombre: "Tritio", descripcion: "Reloj de expedición: titanio granallado, esfera de carbono forjado y tubos de gas que brillan solos. Verdes las horas, naranjas las 12, celeste el minutero. En ambiente quedan sólo los tubos encendidos.", estilo: "Analógica", acento: "#7DFF6A" },
    tipo: "ANALOG", comentario: "Carbono forjado, titanio y tubos de tritio.", imagenes,
    xml: T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), fecha("#F0EBE2")]) + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")]) + T.B.agujas(imagenes, { hora, minuto, segundo }) + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
    fuentes: { numeros: { archivo: "sairacond600.ttf", texto: "0123456789" } },
  };
});
