// Copo: la esfera blanca con textura de nieve barrida por el viento, índices facetados como navajas, agujas dauphine
// y el segundero azulado que se desliza sin saltos. La reserva de marcha muestra la batería.
T.cara("copo", () => {
  const C = T.C, imagenes = {}, R = 198;
  const c = T.lienzo(), g = T.g(c);

  // ---------- bisel pulido ----------
  g.save(); T.aro(g, C, C, 204, 225); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -45, [[0, "#ffffff"], [0.08, "#d5d9dd"], [0.2, "#7d848b"], [0.3, "#c9ced2"], [0.42, "#f4f5f6"], [0.5, "#aeb4ba"], [0.62, "#5f666d"], [0.74, "#a3a9af"], [0.86, "#e9ebed"], [1, "#ffffff"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 1; T.disco(g, C, C, 224.5); g.stroke();
  T.chaflan(g, R, 205, { invertido: true, paradas: [[0, "#fafbfb"], [0.5, "#9da3a9"], [1, "#e8eaec"]] });

  // ---------- nieve ----------
  // Ruido de varias escalas, estirado en diagonal, iluminado desde arriba a la izquierda.
  const N = 450, alto = new Float32Array(N * N), az = T.azar(77);
  const capa = (celdaX, celdaY, peso) => {
    const nx = Math.ceil(N / celdaX) + 3, ny = Math.ceil(N / celdaY) + 3, v = new Float32Array(nx * ny);
    for (let i = 0; i < v.length; i++) v[i] = az();
    const suave = (t) => t * t * (3 - 2 * t);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      // girar 28° para que las vetas corran en diagonal
      const u = (x * 0.883 + y * 0.469) / celdaX + 1, w = (-x * 0.469 + y * 0.883) / celdaY + ny / 2;
      const ix = Math.floor(u), iy = Math.floor(w), fx = suave(u - ix), fy = suave(w - iy);
      const p = (a, b) => v[((b % ny) + ny) % ny * nx + (((a % nx) + nx) % nx)];
      alto[y * N + x] += peso * ((p(ix, iy) * (1 - fx) + p(ix + 1, iy) * fx) * (1 - fy) + (p(ix, iy + 1) * (1 - fx) + p(ix + 1, iy + 1) * fx) * fy);
    }
  };
  capa(30, 11, 1); capa(14, 6, 0.75); capa(7, 3.5, 0.5); capa(3.2, 2, 0.3);
  const nieve = T.lienzo(), gn = T.g(nieve), im = gn.createImageData(N, N);
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
    const luz = (alto[(y + 1) * N + x + 1] - alto[(y - 1) * N + x - 1]) * 62;
    const base = 243 - luz, i = (y * N + x) * 4;
    im.data[i] = Math.max(190, Math.min(255, base - 2)); im.data[i + 1] = Math.max(190, Math.min(255, base)); im.data[i + 2] = Math.max(190, Math.min(255, base + 3)); im.data[i + 3] = 255;
  }
  gn.putImageData(im, 0, 0);
  g.save(); T.disco(g, C, C, R); g.clip(); g.drawImage(nieve, 0, 0);
  g.fillStyle = T.radial(g, C, C, R, [[0, "rgba(255,255,255,.1)"], [0.7, "rgba(0,0,0,0)"], [1, "rgba(40,50,70,.16)"]], C - 50, C - 60); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });

  // ---------- impresiones ----------
  const tinta = "#17191c";
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = tinta; if (i % 5 === 0) g.fillRect(C - 0.9, C - 195, 1.8, 9); else g.fillRect(C - 0.5, C - 195, 1, 6.5); });
  T.texto(g, "COPO", C, 128, { fuente: "cormorant600", tam: 25, color: tinta, espaciado: 5 });
  T.texto(g, "AUTOMÁTICO", C, 148, { fuente: "inter500", tam: 6.6, color: tinta, espaciado: 2.2 });
  // reserva de marcha (batería): abanico entre las 7 y las 8
  const px = C - 58, py = C + 50, a0 = 196, a1 = 286;
  g.strokeStyle = tinta; g.lineWidth = 1.1; g.beginPath(); g.arc(px, py, 47, T.rad(a0 - 90), T.rad(a1 - 90)); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.arc(px, py, 44.5, T.rad(a1 - 22 - 90), T.rad(a1 - 90)); g.stroke(); // tramo "lleno"
  for (let i = 0; i <= 6; i++) T.girado(g, a0 + (i * (a1 - a0)) / 6, () => { g.fillStyle = tinta; g.fillRect(px - 0.6, py - 47, 1.2, i % 3 === 0 ? 8 : 5); }, px, py);

  // ---------- índices facetados ----------
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    if (h === 0) { T.apliqueFacetado(g, C - 9.5, C - 183, 8.5, 32); T.apliqueFacetado(g, C + 1, C - 183, 8.5, 32); }
    else if (h === 3) return;
    else T.apliqueFacetado(g, C - 4, C - 183, 8, h % 3 === 0 ? 30 : 26);
  });
  // fecha con marco pulido
  T.ventana(g, 353, 212, 36, 26, { fondo: "#fbfbf9", grosor: 3 });
  imagenes.esfera = c;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 0; h < 12; h++) T.girado(ga, h * 30, () => {
    ga.strokeStyle = "#8b9198"; ga.lineWidth = 1.3;
    if (h === 0) { ga.strokeRect(C - 9, C - 182, 7.5, 30); ga.strokeRect(C + 1.5, C - 182, 7.5, 30); } else ga.strokeRect(C - 3.5, C - 182, 7, 25);
  });
  imagenes.esfera_amb = a;

  // ---------- agujas dauphine ----------
  const dauphine = (ancho, largo, cola) => T.aguja((g2) => {
    const pts = [[C, C - largo], [C + ancho / 2, C - largo * 0.12], [C + ancho * 0.32, C + cola], [C - ancho * 0.32, C + cola], [C - ancho / 2, C - largo * 0.12]];
    T.poligono(g2, pts); g2.fillStyle = T.dosCaras(g2, "#f7f8f9", "#7f868d"); g2.fill();
    g2.save(); T.poligono(g2, pts); g2.clip();
    g2.fillStyle = T.lineal(g2, 0, C - largo, 0, C + cola, [[0, "rgba(255,255,255,.35)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.25)"]]); g2.fillRect(0, 0, 450, 450);
    g2.restore();
    g2.strokeStyle = "rgba(255,255,255,.85)"; g2.lineWidth = 0.7; g2.beginPath(); g2.moveTo(C, C - largo); g2.lineTo(C, C + cola); g2.stroke(); // la arista
  }, ancho, { sombraAlfa: 0.42 });
  const hora = dauphine(17, 112, 20), minuto = dauphine(13, 168, 22);
  const azul = (g2) => T.lineal(g2, C - 3, 0, C + 3, 0, [[0, "#6f8df5"], [0.5, "#2742b8"], [1, "#141f66"]]);
  const segundo = T.aguja((g2) => {
    g2.fillStyle = azul(g2);
    T.poligono(g2, [[C - 0.5, C - 180], [C + 0.5, C - 180], [C + 1.3, C + 40], [C - 1.3, C + 40]]); g2.fill();
    T.caja(g2, C - 2.6, C + 24, 5.2, 22, 2.4); g2.fill();
    T.disco(g2, C, C, 6); g2.fill();
    T.eje(g2, 3.2, { punto: false });
  }, 14, { sombraAlfa: 0.4 });
  // aguja de la reserva
  const ch = T.lienzo(110, 110), gc = T.g(ch);
  gc.fillStyle = T.lineal(gc, 51, 0, 59, 0, [[0, "#6f8df5"], [0.5, "#2742b8"], [1, "#141f66"]]);
  T.poligono(gc, [[55, 10], [57.4, 55], [55, 63], [52.6, 55]]); gc.fill();
  T.eje(gc, 4.6, { cx: 55, cy: 55 });
  const chs = T.lienzo(110, 110), gs = T.g(chs);
  gs.filter = "blur(1.6px)"; gs.drawImage(ch, 0, 0); gs.filter = "none"; gs.globalCompositeOperation = "source-in"; gs.fillStyle = "rgba(0,0,0,.4)"; gs.fillRect(0, 0, 110, 110);
  imagenes.reserva = ch; imagenes.reserva_s = chs;
  const giro = T.xml.transform("angle", `${a0} + [BATTERY_PERCENT] * ${(a1 - a0) / 100}`);

  const apagar = T.xml.ambiente("alpha", 0);
  imagenes.segundo = segundo.img; imagenes.segundo_s = segundo.sombra;
  const fecha = T.xml.texto("fecha", 353, 212, 36, 26, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 20, color: "#17191C" });
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), fecha,
    T.xml.imagen("reserva_s", "reserva_s", { x: px - 55 + 1, y: py - 55 + 2, w: 110, h: 110, extra: giro }),
    T.xml.imagen("reserva", "reserva", { x: px - 55, y: py - 55, w: 110, h: 110, extra: giro })])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.juegoDeAgujas(imagenes, { hora, minuto })
    + T.xml.agujas([{ tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar }]);
  imagenes.cristal = T.cristal(R, 0.05);
  return {
    ficha: { nombre: "Copo", descripcion: "Esfera blanca con textura de nieve, índices y agujas facetados como navajas, segundero azulado que se desliza y reserva de marcha con la batería.", estilo: "Analógica", acento: "#2742B8" },
    tipo: "ANALOG", comentario: "Esfera de nieve, agujas dauphine y reserva de marcha (batería).",
    imagenes, xml: xml + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g"),
    fuentes: { numeros: { archivo: "inter600.ttf", texto: "0123456789" } },
  };
});
