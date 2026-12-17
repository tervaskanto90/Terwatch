// Malaquita: esfera de piedra dura, pulida a espejo. Las bandas verdes concéntricas se calculan píxel por píxel
// alrededor de varios núcleos, como crece la piedra de verdad. Oro amarillo, sin números: cuatro puntos y dos agujas.
T.cara("malaquita", () => {
  const C = T.C, imagenes = {}, R = 205;
  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 208, 225, "oro");
  T.chaflan(g, R, 209, { invertido: true, paradas: [[0, "#fff3c4"], [0.5, "#8a6620"], [1, "#f1d78a"]] });

  // ---------- la piedra ----------
  const az = T.azar(19), n1 = T.B.ruido(3, [90, 40, 18], [1, 0.5, 0.22]), n2 = T.B.ruido(8, [90, 40, 18], [1, 0.5, 0.22]), n3 = T.B.ruido(15, [140, 60], [1, 0.4]);
  // tabla de bandas: a cada distancia le toca un tono; anchos y tonos al azar, con rachas de bandas finas
  const paleta = [[2, 34, 26], [5, 58, 43], [8, 86, 62], [14, 118, 84], [30, 152, 110], [70, 190, 146], [128, 220, 182]];
  const LARGO = 900, tabla = new Float32Array(LARGO);
  for (let p = 0, tono = 2; p < LARGO;) {
    const fina = az() < 0.45, w = fina ? 1.2 + az() * 2.2 : 3 + az() * 11;
    tono = fina ? (tono + (az() < 0.5 ? 2 : 5)) % 7 : Math.floor(az() * az() * 7 + az() * 1.5);
    tono = Math.max(0, Math.min(6, tono));
    for (let k = 0; k < w && p < LARGO; k++, p++) tabla[p] = tono;
  }
  for (let v = 0; v < 2; v++) for (let p = 1; p < LARGO - 1; p++) tabla[p] = (tabla[p - 1] + 2 * tabla[p] + tabla[p + 1]) / 4; // bordes suaves
  const nucleos = [[138, 168, 1], [338, 318, 1.15], [540, 60, 0.9], [-70, 400, 0.95], [250, 560, 1.1], [60, -60, 1.05], [420, 150, 1.4]];
  const im = g.createImageData(450, 450), d = im.data;
  for (let y = 0; y < 450; y++) for (let x = 0; x < 450; x++) {
    if (Math.hypot(x - C, y - C) > R + 1.5) continue;
    const wx = x + (n1(x, y) - 0.5) * 70, wy = y + (n2(x, y) - 0.5) * 70;
    let dist = 1e9;
    for (const [nx, ny, esc] of nucleos) dist = Math.min(dist, Math.hypot(wx - nx, wy - ny) * esc);
    const pos = (dist * 1.25 + n3(x, y) * 60) % LARGO, i0 = Math.floor(pos), f = pos - i0, t = tabla[i0] * (1 - f) + tabla[(i0 + 1) % LARGO] * f;
    const a = paleta[Math.min(6, Math.floor(t))], b = paleta[Math.min(6, Math.floor(t) + 1)], k = t - Math.floor(t), seda = 0.9 + n3(y, x) * 0.2, i = (y * 450 + x) * 4;
    d[i] = (a[0] + (b[0] - a[0]) * k) * seda; d[i + 1] = (a[1] + (b[1] - a[1]) * k) * seda; d[i + 2] = (a[2] + (b[2] - a[2]) * k) * seda; d[i + 3] = 255;
  }
  const piedra = T.lienzo(); T.g(piedra).putImageData(im, 0, 0);
  g.save(); T.disco(g, C, C, R); g.clip(); g.drawImage(piedra, 0, 0);
  // pulido a espejo: luz arriba a la izquierda, profundidad hacia el borde
  g.fillStyle = T.radial(g, C - 70, C - 90, 330, [[0, "rgba(190,255,225,.20)"], [0.45, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.5)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });

  // ---------- oro sobre la piedra ----------
  const oroTexto = (s, y, o) => T.conSombra(g, () => T.texto(g, s, C, y, { color: "#f6e2a4", ...o }), { blur: 2, dx: 0.5, dy: 1, color: "rgba(0,0,0,.9)" });
  oroTexto("MALAQUITA", 134, { fuente: "cormorant600", tam: 18, espaciado: 5.5 });
  oroTexto("PIEDRA DURA", 151, { fuente: "inter500", tam: 6.4, espaciado: 2.6 });
  for (let h = 0; h < 12; h += 3) { const [x, y] = T.pol(184, h * 30); T.apliqueCirculo(g, x, y, 4.6, { metal: T.ORO, lume: null }); T.disco(g, x - 1.2, y - 1.4, 1.3); g.fillStyle = "rgba(255,255,255,.8)"; g.fill(); }
  imagenes.esfera = c;

  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h += 3) { const [x, y] = T.pol(184, h * 30); ga.strokeStyle = "#a08a4a"; ga.lineWidth = 1.4; T.disco(ga, x, y, 4); ga.stroke(); }
  imagenes.esfera_amb = a;

  // reflejo del cristal: se corre al mover la muñeca
  const v = T.lienzo(), gv = T.g(v);
  gv.save(); T.disco(gv, C, C, R - 1); gv.clip();
  gv.fillStyle = T.lineal(gv, 40, -20, 330, 470, [[0, "rgba(255,255,255,.15)"], [0.26, "rgba(255,255,255,.06)"], [0.29, "rgba(255,255,255,0)"], [0.6, "rgba(255,255,255,0)"], [0.63, "rgba(255,255,255,.06)"], [0.74, "rgba(255,255,255,.02)"], [0.78, "rgba(255,255,255,0)"]]);
  gv.fillRect(0, 0, 450, 450); gv.restore();
  imagenes.cristal = v;

  const hora = T.B.dauphine(23, 108, 22, "oro"), minuto = T.B.dauphine(18, 160, 24, "oro");
  // tapa del eje en oro, pegada a la aguja de minutos
  T.eje(T.g(minuto.img), 5, { paradas: T.ORO, cx: minuto.w / 2, punto: false });
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.B.agujas(imagenes, { hora, minuto })
    + T.xml.reflejoVivo("cristal", 0.22);
  return {
    ficha: { nombre: "Malaquita", descripcion: "Esfera de piedra verde pulida a espejo, con sus bandas concéntricas. Oro amarillo, cuatro puntos y dos agujas: nada más. El reflejo del cristal se mueve con la muñeca.", estilo: "Analógica", acento: "#1E986E" },
    tipo: "ANALOG", comentario: "Esfera de malaquita calculada píxel por píxel; reflejo del cristal con Gyro.",
    imagenes, xml,
  };
});
