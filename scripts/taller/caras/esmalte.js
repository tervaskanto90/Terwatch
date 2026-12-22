// Esmalte: tabicado (cloisonné). Hilos de oro soldados sobre la esfera y, entre hilo e hilo, esmalte vidriado:
// mar de escamas que va del celeste al azul noche, sol rojo y nubes. Agujas hoja en oro.
T.cara("esmalte", () => {
  const C = T.C, imagenes = {}, R = 204, az = T.azar(77);
  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 207, 225, "oro");
  T.chaflan(g, R, 208, { invertido: true, paradas: T.ORO });
  const hilo = (g_, trazo, w = 1.5) => {
    g_.lineJoin = "round"; g_.lineCap = "round";
    g_.save(); g_.translate(0.8, 1.1); trazo(); g_.strokeStyle = "rgba(0,0,20,.5)"; g_.lineWidth = w + 0.7; g_.stroke(); g_.restore();
    trazo(); g_.strokeStyle = "#b98a32"; g_.lineWidth = w; g_.stroke();
    g_.save(); g_.translate(-0.35, -0.4); trazo(); g_.strokeStyle = "#ffeeb0"; g_.lineWidth = w * 0.45; g_.stroke(); g_.restore();
  };
  const mezcla = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgb = (v, a = 1) => `rgba(${v.join(",")},${a})`;
  g.save(); T.disco(g, C, C, R); g.clip();
  // cielo: esmalte marfil que baja a durazno
  g.fillStyle = T.lineal(g, 0, 20, 0, 260, [[0, "#f3dfb4"], [0.45, "#f6c99a"], [1, "#e88f72"]]); g.fillRect(0, 0, 450, 450);
  // rayos del sol, tabicados
  const S = { x: 288, y: 172, r: 62 };
  for (let i = 0; i < 32; i++) {
    const a = i * 11.25, p = () => T.poligono(g, [[S.x, S.y], T.pol(420, a - 2.9, S.x, S.y), T.pol(420, a + 2.9, S.x, S.y)]);
    p(); g.fillStyle = "rgba(255,240,200,.36)"; g.fill();
    g.strokeStyle = "rgba(190,130,50,.5)"; g.lineWidth = 0.7; p(); g.stroke();
  }
  // sol
  const sol = () => T.disco(g, S.x, S.y, S.r);
  sol(); g.fillStyle = T.radial(g, S.x, S.y, S.r, [[0, "#f2553c"], [0.6, "#cf2b22"], [1, "#8f1217"]], S.x - 20, S.y - 24); g.fill();
  hilo(g, sol, 2);
  // nubes: tres renglones de vidrio con puntas redondas
  const nube = (x, y, s, tono) => {
    const barras = [[0, 0, 92], [22, -13, 60], [-20, 13, 74]];
    for (const [dx, dy, w] of barras) {
      const t = () => T.caja(g, x + dx * s, y + dy * s, w * s, 13 * s, 6.5 * s);
      t(); g.fillStyle = T.lineal(g, 0, y + dy * s, 0, y + (dy + 13) * s, [[0, "#ffffff"], [1, tono]]); g.fill(); hilo(g, t, 1.3);
    }
  };
  nube(66, 142, 1.02, "#9fd0cf"); nube(286, 112, 0.8, "#f1b9a4"); nube(150, 88, 0.62, "#bcdcd6");
  // mar de escamas: cada una tapa a las de arriba
  const claro = [150, 214, 214], medio = [28, 112, 170], hondo = [10, 26, 84];
  const P = 46, filas = 15, alto = 16.5, y0 = 236;
  for (let f = 0; f < filas; f++) {
    const t = f / (filas - 1), base = t < 0.45 ? mezcla(claro, medio, t / 0.45) : mezcla(medio, hondo, (t - 0.45) / 0.55);
    const y = y0 + f * alto;
    for (let k = -1; k < 11; k++) {
      const x = k * P + (f % 2 ? P / 2 : 0) - 5, v = (az() - 0.5) * 0.16, r = P / 2 + 0.8;
      for (let j = 0; j < 4; j++) {
        const rj = r * [1, 0.76, 0.52, 0.28][j], trazo = () => T.disco(g, x, y, rj);
        const tono = j % 2 ? mezcla(base, [255, 250, 230], 0.55 - t * 0.25) : mezcla(base, v > 0 ? [255, 255, 255] : [0, 0, 40], Math.abs(v));
        trazo(); g.fillStyle = T.radial(g, x, y, rj, [[0, rgb(mezcla(tono, [0, 0, 30], 0.18))], [0.75, rgb(tono)], [1, rgb(mezcla(tono, [0, 0, 30], 0.28))]]); g.fill();
        hilo(g, trazo, j ? 0.85 : 1.4);
      }
    }
  }
  // vidriado: brillo grande arriba a la izquierda y borde hondo
  g.fillStyle = T.radial(g, C - 60, C - 90, 330, [[0, "rgba(255,255,255,.2)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,30,.38)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // aro de minutos en esmalte azul noche
  g.save(); T.aro(g, C, C, 184, R); g.fillStyle = T.lineal(g, 60, 60, 390, 390, [[0, "#27407f"], [0.5, "#101f52"], [1, "#0a1338"]]); g.fill("evenodd"); g.restore();
  hilo(g, () => T.disco(g, C, C, 184), 2);
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 3, cx: C, cy: C, r: R });
  for (let i = 0; i < 60; i++) {
    const [x, y] = T.pol(194, i * 6);
    if (i % 5) { T.disco(g, x, y, 1); g.fillStyle = "#e9c877"; g.fill(); }
    else T.girado(g, i * 6, () => { const y1 = C - 194; const rombo = () => T.poligono(g, [[C, y1 - 7.5], [C + (i ? 3.6 : 5), y1], [C, y1 + 7.5], [C - (i ? 3.6 : 5), y1]]); T.conSombra(g, () => { rombo(); g.fillStyle = "#000"; g.fill(); }, { blur: 2, dx: 0.8, dy: 1.2 }); rombo(); g.fillStyle = T.dosCaras(g, "#fff3c4", "#b98a32"); g.fill(); });
  }
  imagenes.esfera = c;

  // ---------- ambiente: sólo los hilos ----------
  const a = T.lienzo(), ga = T.g(a);
  ga.strokeStyle = "#8a6d34"; ga.lineWidth = 1.2; T.disco(ga, S.x, S.y, S.r); ga.stroke();
  ga.save(); T.disco(ga, C, C, 182); ga.clip();
  for (let f = 0; f < 11; f += 2) for (let k = -1; k < 6; k++) { const x = k * P * 2 + (f % 4 ? P : 0) - 5, y = 262 + f * alto; ga.strokeStyle = `rgba(74,120,170,${0.75 - f * 0.045})`; ga.lineWidth = 1.1; ga.beginPath(); ga.arc(x, y, P + 1, Math.PI * 1.17, Math.PI * 1.83); ga.stroke(); }
  ga.restore();
  for (let h = 0; h < 12; h++) { const [x, y] = T.pol(194, h * 30); ga.fillStyle = "#c9a85a"; T.disco(ga, x, y, h ? 2.4 : 3.6); ga.fill(); }
  imagenes.esfera_amb = a;

  // agujas hoja, de oro, con filo oscuro para que se lean sobre el dibujo
  const hoja = (largo, ancho, cola) => T.aguja((k) => {
    const p = () => { k.beginPath(); k.moveTo(C, C - largo); k.bezierCurveTo(C + ancho * 0.2, C - largo * 0.8, C + ancho * 0.62, C - largo * 0.55, C + ancho / 2, C - largo * 0.36); k.quadraticCurveTo(C + ancho * 0.3, C - largo * 0.12, C + 2, C); k.lineTo(C + 2, C + cola); k.lineTo(C - 2, C + cola); k.lineTo(C - 2, C); k.quadraticCurveTo(C - ancho * 0.3, C - largo * 0.12, C - ancho / 2, C - largo * 0.36); k.bezierCurveTo(C - ancho * 0.62, C - largo * 0.55, C - ancho * 0.2, C - largo * 0.8, C, C - largo); k.closePath(); };
    p(); k.strokeStyle = "#3a2605"; k.lineWidth = 2.4; k.stroke(); p(); k.fillStyle = T.dosCaras(k, "#fff6d2", "#c9962f"); k.fill();
    T.disco(k, C, C, 7); k.fillStyle = "#3a2605"; k.fill(); T.disco(k, C, C, 6); k.fillStyle = T.metal(k, C - 6, C - 6, 12, 12, T.ORO); k.fill();
  }, ancho + 6, { sombraAlfa: 0.6 });
  const hora = hoja(112, 19, 20), minuto = hoja(172, 15, 24);
  imagenes.cristal = T.cristal(R, 0.09);
  return {
    ficha: { nombre: "Esmalte", descripcion: "Esmalte tabicado: hilos de oro soldados uno por uno y vidrio de color entre hilo e hilo. Un sol rojo sobre un mar de escamas que va del celeste al azul noche. El reflejo del cristal sigue a la muñeca.", estilo: "Analógica", acento: "#CF2B22" },
    tipo: "ANALOG", comentario: "Esmalte tabicado: sol, nubes y mar de escamas con hilo de oro.",
    imagenes,
    xml: T.xml.soloActiva([T.xml.imagen("esfera", "esfera")]) + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")]) + T.B.agujas(imagenes, { hora, minuto }) + T.xml.reflejoVivo("cristal", 0.2),
  };
});
