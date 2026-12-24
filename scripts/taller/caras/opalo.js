// Ópalo: piedra negra con fuego de colores. Los destellos son celdas con un tono propio; al inclinar la muñeca se
// prende una segunda capa de otros colores, como en la piedra de verdad.
T.cara("opalo", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const hsl = (h, s, l) => { const f = (n) => { const k = (n + h * 12) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)]; };
  // piedra: celdas irregulares (la más cercana de muchos puntos) con vetas propias y brillo en parches
  const piedra = (semilla, giroTono, umbral, transparente) => {
    const c = T.lienzo(), g = T.g(c), im = g.createImageData(450, 450), az = T.azar(semilla), P = [];
    for (let j = 0; j < 29; j++) for (let i = 0; i < 29; i++) P.push({ x: (i + az()) * 16.5 - 12, y: (j + az()) * 16.5 - 12, r: az(), a: az() * Math.PI, b: az(), f: 0.5 + az() * 0.6 });
    const w1 = T.B.ruido(semilla + 1, [46, 20], [1, 0.5]), w2 = T.B.ruido(semilla + 2, [46, 20], [1, 0.5]), tono = T.B.ruido(semilla + 3, [130, 60], [1, 0.5]), luz = T.B.ruido(semilla + 4, [90, 38], [1, 0.6]), fino = T.B.ruido(semilla + 5, [9, 4], [1, 0.7]);
    for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
      if (Math.hypot(x - C, y - C) > 212) continue;
      const u = x + (w1(x, y) - 0.5) * 34, v = y + (w2(x, y) - 0.5) * 34; let d1 = 1e9, d2 = 1e9, q = P[0];
      const ci = Math.floor((u + 12) / 16.5), cj = Math.floor((v + 12) / 16.5);
      for (let j = Math.max(0, cj - 2); j <= Math.min(28, cj + 2); j++) for (let i = Math.max(0, ci - 2); i <= Math.min(28, ci + 2); i++) { const p = P[j * 29 + i], d = Math.hypot(u - p.x, v - p.y); if (d < d1) { d2 = d1; d1 = d; q = p; } else if (d < d2) d2 = d; }
      const borde = Math.min(1, (d2 - d1) / 5), veta = 0.88 + 0.12 * Math.sin((u * Math.cos(q.a) + v * Math.sin(q.a)) * q.f), n = tono(q.x + 15, q.y + 15);
      // del verde al azul y al violeta, con chispas naranjas
      let h = 0.3 + (n - 0.3) * 0.8 + (q.r - 0.5) * 0.16 + giroTono; if (q.b > 0.84) h = 0.03 + q.r * 0.1 + giroTono * 0.3;
      const L = Math.max(0, luz(x, y) * 1.35 + q.b * 0.55 - umbral), br = Math.min(1, L * L * 1.9) * (0.35 + 0.65 * borde) * veta * (0.8 + fino(x, y) * 0.4);
      const [r, gg, b] = hsl(((h % 1) + 1) % 1, 0.96, 0.52), k = (y * 450 + x) * 4, bl = Math.max(0, br - 0.55) * 0.6;
      if (transparente) { im.data[k] = 255 * (r + bl); im.data[k + 1] = 255 * (gg + bl); im.data[k + 2] = 255 * (b + bl); im.data[k + 3] = 235 * Math.min(1, br * 1.1); continue; }
      const f = 0.55 + luz(x, y) * 0.8;
      im.data[k] = 8 * f + 250 * (r * br + bl); im.data[k + 1] = 13 * f + 250 * (gg * br + bl); im.data[k + 2] = 32 * f + 250 * (b * br + bl); im.data[k + 3] = 255;
    }
    g.putImageData(im, 0, 0); return c;
  };
  const c = piedra(21, 0, 0.44, false), g = T.g(c);
  // domo pulido: brillo ancho arriba y borde oscuro
  g.save(); T.disco(g, C, C, 212); g.clip();
  g.fillStyle = T.radial(g, C, C, 214, [[0, "rgba(0,0,0,0)"], [0.7, "rgba(0,0,8,.06)"], [1, "rgba(0,0,8,.72)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  imagenes.piedra = c; imagenes.fuego = CL_P.mitad(piedra(58, 0.1, 0.62, true));
  // montura: bisel de oro blanco, riel de minutos y bastones finos de dos caras
  const m = T.lienzo(), k = T.g(m);
  T.aro(k, C, C, 203, 213); k.fillStyle = "#070a14"; k.fill("evenodd"); k.strokeStyle = "rgba(210,222,240,.55)"; k.lineWidth = 1; T.disco(k, C, C, 203); k.stroke();
  for (let i = 0; i < 60; i++) if (i % 5) T.girado(k, i * 6, () => { k.fillStyle = "#c3cede"; k.fillRect(C - 0.6, C - 211, 1.2, 6); }); else T.girado(k, i * 6, () => { T.disco(k, C, C - 208, 2.4); k.fillStyle = "#ffffff"; k.fill(); });
  for (let h = 0; h < 12; h++) T.girado(k, h * 30, () => { const l = h % 3 ? 26 : 40; for (const dx of h ? [0] : [-6.5, 6.5]) { k.fillStyle = "rgba(0,0,8,.75)"; k.fillRect(C + dx - 4.6, C - 197.6, 9.2, l + 3.2); T.apliqueFacetado(k, C + dx - 3.3, C - 196, 6.6, l); } });
  T.B.bisel(k, 212, 225, "acero");
  k.save(); T.disco(k, C, C, 203); k.clip(); k.filter = "blur(14px)"; k.fillStyle = "rgba(255,255,255,.17)"; k.beginPath(); k.ellipse(C - 40, 70, 130, 34, -0.35, 0, 7); k.fill(); k.restore();
  T.texto(k, "ÓPALO", C, 306, { fuente: "cinzel500", tam: 17, color: "#f4f8ff", espaciado: 6 });
  imagenes.montura = m;
  // ambiente: la piedra apagada, sólo el contorno de algunas celdas
  const a = T.lienzo(), ka = T.g(a); ka.strokeStyle = "#2c5a78"; ka.lineWidth = 1.2; T.disco(ka, C, C, 206); ka.stroke();
  const az = T.azar(4); const YA = []; for (let i = 0; i < 90 && YA.length < 30; i++) { const [x, y] = T.pol(30 + az() * 118, az() * 360), r = 6 + az() * 11; if (YA.some(([p, q, s]) => Math.hypot(p - x, q - y) < (r + s) * 1.25)) continue; YA.push([x, y, r]); ka.strokeStyle = ["#1f6f8a", "#2f7d5c", "#54479a", "#8a4a35"][i % 4]; T.poligono(ka, Array.from({ length: 6 }, (_, q) => [x + Math.cos(q * 1.047) * r * (0.7 + az() * 0.5), y + Math.sin(q * 1.047) * r * (0.7 + az() * 0.5)])); ka.stroke(); }
  T.B.indicesAmb(ka, { r: 196, largo: 28, ancho: 6, color: "#aab6c6" }); imagenes.amb = a;
  const aguja = (ancho, largo, amb) => T.aguja((q) => {
    const p = (e) => T.poligono(q, [[C, C - largo - e * 2], [C + ancho / 2 + e, C - largo * 0.16], [C + ancho * 0.28 + e, C + 26 + e], [C - ancho * 0.28 - e, C + 26 + e], [C - ancho / 2 - e, C - largo * 0.16]]);
    if (amb) { p(0); q.fillStyle = "#dfe6ee"; q.fill(); return; }
    p(1.5); q.fillStyle = "#04060e"; q.fill(); p(0); q.fillStyle = T.dosCaras(q, "#ffffff", "#8f9bab"); q.fill(); T.eje(q, 8);
  }, ancho + 6, { sombraAlfa: 0.8 });
  const seg = T.aguja((q) => { q.fillStyle = "#04060e"; q.fillRect(C - 1.7, C - 200, 3.4, 240); q.fillStyle = "#ff9a4a"; q.fillRect(C - 0.8, C - 199, 1.6, 238); T.disco(q, C, C, 4.4); q.fill(); }, 10);
  return {
    ficha: { nombre: "Ópalo", descripcion: "Una piedra negra con fuego adentro: verdes, azules y chispas naranjas. Al mover la muñeca se encienden otros colores, como en un ópalo de verdad.", estilo: "Analógica", acento: "#2E9FB0" },
    tipo: "ANALOG", comentario: "Piedra calculada por celdas; la segunda capa de fuego sigue a la muñeca.", imagenes,
    xml: X.soloActiva([X.imagen("piedra", "piedra"),
      X.imagen("fuego", "fuego", { alpha: 90, extra: X.transform("alpha", "30 + clamp(abs([ACCELEROMETER_ANGLE_X]) + abs([ACCELEROMETER_ANGLE_Y]), 0, 45) * 5") + X.gyro(0.12) }), X.imagen("montura", "montura")])
      + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(17, 118), minuto: aguja(13, 178), horaAmb: aguja(13, 118, 1), minutoAmb: aguja(9, 178, 1) }) + T.A.segundero(imagenes, seg),
  };
});
