// Volcán: la lava que se enfría en placas; por las grietas todavía se ve el fuego, que respira.
T.cara("volcan", () => {
  const C = T.C, imagenes = {}, X = T.xml, A = T.anim, az = T.azar(77), n = T.B.ruido(12, [120, 44, 16], [1, 0.5, 0.25]), fino = T.B.ruido(5, [11, 5], [1, 0.8]);
  // placas: celdas irregulares, más chicas hacia el borde
  const P = []; for (let i = 0; i < 1500 && P.length < 62; i++) { const a = az() * 360, r = Math.sqrt(az()) * 236, p = T.pol(r, a), d = 62 - r * 0.1; if (P.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > d * 0.84)) P.push([...p, az(), az() * 6.28]); }
  const roca = T.lienzo(), fuego = T.lienzo(), fuego2 = T.lienzo(), G = [roca, fuego, fuego2].map((c) => T.g(c)), I = G.map((g) => g.createImageData(450, 450));
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    const xx = x + (n(x, y) - 0.5) * 42 + (fino(x, y) - 0.5) * 7, yy = y + (n(y, x) - 0.5) * 42 + (fino(y, x) - 0.5) * 7; let a = 1e9, b = 1e9, p = P[0];
    for (const q of P) { const d = Math.hypot(xx - q[0], yy - q[1]); if (d < a) { b = a; a = d; p = q; } else if (d < b) b = d; }
    const e = (b - a) / 2, k = (y * 450 + x) * 4, r = Math.hypot(x - C, y - C);
    // relieve: la placa cae hacia la grieta; la luz viene de arriba a la izquierda
    const borde = Math.max(0, 1 - e / 7), lado = ((xx - p[0]) * -0.7 + (yy - p[1]) * -0.7) / (a + 6), pliegue = Math.sin((xx * Math.cos(p[3]) + yy * Math.sin(p[3])) * 0.42 + n(x, y) * 9) * 0.5 + 0.5;
    const v = (30 + p[2] * 15 + pliegue * 17 + fino(x, y) * 24) * (1 - borde * 0.55) + Math.max(0, lado) * borde * 84;
    I[0].data[k] = v * 1.05; I[0].data[k + 1] = v * 0.98; I[0].data[k + 2] = v * 1.02; I[0].data[k + 3] = 255;
    const calor = Math.max(0.16, Math.min(1, n(x + 60, y) * 2.3 - 0.55)), c = Math.max(0, 1 - e / (1.1 + calor * 2.9)), halo = Math.exp(-e / (2.4 + calor * 6)) * calor * 0.85, t = Math.min(1, c * (0.35 + calor * 0.8));
    const pon = (D, al) => { D.data[k] = 255; D.data[k + 1] = 62 + t * 176; D.data[k + 2] = 10 + Math.pow(t, 3) * 150; D.data[k + 3] = Math.min(1, al) * 255; };
    const zona = Math.max(0, Math.min(1, (n(y + 30, x + 90) - 0.42) * 6)); pon(I[1], c * 0.95 + halo * 0.55); pon(I[2], (c * 0.7 + halo * 1.5) * zona);
  }
  G.forEach((g, i) => g.putImageData(I[i], 0, 0));
  // horas: doce agujeros con lava viva, en un anillo de basalto pulido
  const h = T.lienzo(), g = T.g(h); g.fillStyle = T.radial(g, C, C, 225, [[0, "rgba(0,0,0,0)"], [0.72, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.72)"]]); T.disco(g, C, C, 225); g.fill();
  for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => { const w = i % 3 ? 4.6 : 7, L = i % 3 ? 25 : 40, y = 24, f = (m) => T.poligono(g, [[C, y - m], [C + w + m, y + 9], [C + w * 0.7 + m, y + L + m], [C - w * 0.7 - m, y + L + m], [C - w - m, y + 9]]); g.save(); g.shadowColor = "#ff5a10"; g.shadowBlur = 16; f(0); g.fillStyle = "#ff7a20"; g.fill(); g.restore(); f(2.6); g.fillStyle = "#0c0a0a"; g.fill(); f(0); g.fillStyle = T.lineal(g, 0, y, 0, y + L, [[0, "#fff6c8"], [0.4, "#ffc04a"], [1, "#f4561a"]]); g.fill(); });
  imagenes.roca = CL_P.redondo(roca); imagenes.fuego = CL_P.redondo(fuego); imagenes.fuego2 = CL_P.redondo(fuego2); imagenes.horas = h;
  const ch = T.lienzo(10, 10), kc = T.g(ch); kc.fillStyle = T.radial(kc, 5, 5, 5, [[0, "#fff4c0"], [0.35, "rgba(255,160,50,.95)"], [1, "rgba(255,80,10,0)"]]); kc.fillRect(0, 0, 10, 10); imagenes.chispa = ch;
  const am = T.lienzo(), k = T.g(am); k.drawImage(fuego, 0, 0); k.globalCompositeOperation = "destination-in"; k.fillStyle = T.radial(k, C, C, 225, [[0, "rgba(0,0,0,.95)"], [0.5, "rgba(0,0,0,.6)"], [0.8, "rgba(0,0,0,0)"]]); k.fillRect(0, 0, 450, 450); k.globalCompositeOperation = "source-over"; for (let i = 0; i < 12; i++) T.girado(k, i * 30, () => { const w = i % 3 ? 3.4 : 5, L = i % 3 ? 22 : 36; T.poligono(k, [[C, 22], [C + w, 31], [C + w * 0.7, 22 + L], [C - w * 0.7, 22 + L], [C - w, 31]]); k.strokeStyle = "#ffb050"; k.lineWidth = 1.8; k.stroke(); });
  // en ambiente, sólo el hilo de las grietas
  const d = k.getImageData(0, 0, 450, 450); for (let i = 0; i < d.data.length; i += 4) { const y = (i / 4 / 450) | 0, x = (i / 4) % 450; if (Math.hypot(x - C, y - C) < 176) { const q = d.data[i + 3]; d.data[i + 3] = d.data[i + 1] > 128 ? q : 0; } } k.putImageData(d, 0, 0); imagenes.amb = am;
  const aguja = (L, w, amb) => T.aguja((c) => { const f = (e) => T.poligono(c, [[C, C - L - e * 2], [C + w + e, C - L + 26], [C + w * 0.62 + e, C + 26 + e], [C - w * 0.62 - e, C + 26 + e], [C - w - e, C - L + 26]]); if (amb) { f(0); c.fillStyle = "#000"; c.fill(); c.strokeStyle = "#ffe2b0"; c.lineWidth = 2.5; c.stroke(); return; } f(2); c.fillStyle = "#0a0706"; c.fill(); f(0); c.fillStyle = T.dosCaras(c, "#fffaf0", "#b9a898"); c.fill(); T.poligono(c, [[C, C - L + 20], [C + w * 0.42, C - L + 32], [C + w * 0.3, C - 30], [C - w * 0.3, C - 30], [C - w * 0.42, C - L + 32]]); c.fillStyle = T.lineal(c, 0, C - L, 0, C, [[0, "#ffb43c"], [1, "#e8400c"]]); c.fill(); T.eje(c, 11); }, w * 2 + 9, { sombraAlfa: 0.95 });
  const seg = T.aguja((c) => { c.fillStyle = "#ffcf5a"; c.fillRect(C - 1.1, C - 180, 2.2, 216); T.disco(c, C, C, 5.4); c.fill(); }, 12);
  const CH = [[120, 170, 0], [300, 250, 0.3], [205, 330, 0.55], [330, 130, 0.72], [150, 285, 0.86], [255, 150, 0.15]];
  return {
    ficha: { nombre: "Volcán", descripcion: "Lava que se enfría en placas de piedra negra. Por las grietas todavía se ve el fuego, que respira despacio y larga chispas.", estilo: "Analógica", temas: ["Piedras y metales"], acento: "#FF7A2A" },
    tipo: "ANALOG", comentario: "Placas por celdas con ruido; dos capas de fuego que laten a destiempo.", imagenes,
    xml: X.soloActiva([X.imagen("roca", "roca"), X.imagen("fuego", "fuego", { extra: X.transform("alpha", `205 + ${A.onda(10)} * 50`) }), X.imagen("fuego2", "fuego2", { extra: X.transform("alpha", `130 + ${A.onda(6, 0.3)} * 120`) }), ...CH.map(([x, y, f], i) => { const p = A.ciclo(5, f); return X.imagen("ch" + i, "chispa", { x, y, w: 10, h: 10, extra: X.transform("x", `${x} + ${A.onda(5, f + 0.2)} * 9`) + X.transform("y", `${y} - ${p} * 62`) + X.transform("alpha", `clamp((1 - ${p}) * 1.4, 0, 1) * clamp(${p} * 8, 0, 1) * 255`) }); }), X.imagen("horas", "horas")]) + X.soloAmbiente([X.imagen("amb", "amb")]) + T.A.agujas(imagenes, { hora: aguja(104, 9), minuto: aguja(168, 7), horaAmb: aguja(104, 9, 1), minutoAmb: aguja(168, 7, 1) }) + T.A.segundero(imagenes, seg),
  };
});
