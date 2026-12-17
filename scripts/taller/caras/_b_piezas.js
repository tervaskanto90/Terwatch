// Piezas compartidas del grupo de materiales y complicaciones (meteorito, malaquita, selene, torbellino,
// esqueleto, meridiano): metales, bisel pulido, agujas dauphine y ruido.
T.B = {};
T.B.TONOS = {
  acero: ["#ffffff", "#d5d9dd", "#7d848b", "#c9ced2", "#f4f5f6", "#aeb4ba", "#5f666d", "#a3a9af", "#e9ebed", "#ffffff"],
  rosa: ["#fff1e8", "#ecbba2", "#9a5c40", "#e2ab90", "#fbe3d5", "#c98f73", "#7c452d", "#c08a70", "#f6d3c0", "#fff1e8"],
  oro: ["#fff9dc", "#ecd083", "#94701f", "#e6c873", "#fdf0bd", "#c9a548", "#7a5a14", "#c4a04a", "#f7e3a0", "#fff9dc"],
};
T.B.ORO_ROSA = [[0, "#fff1e8"], [0.3, "#e6b096"], [0.55, "#a6694d"], [0.8, "#f3c9b1"], [1, "#8a5238"]];
// Caras de un índice o aguja facetados: [clara, media, oscura]
T.B.FACETAS = { acero: ["#ffffff", "#aeb4ba", "#5f666d"], rosa: ["#fff1e8", "#dfa487", "#8a5238"], oro: ["#fff9dc", "#e2c069", "#8a6620"] };

// Bisel pulido a espejo: aro con reflejos en abanico y un filo oscuro por fuera.
T.B.bisel = (g, r0, r1, tono = "acero", giro = -45) => {
  const C = T.C, p = [0, 0.08, 0.2, 0.3, 0.42, 0.5, 0.62, 0.74, 0.86, 1];
  g.save(); T.aro(g, C, C, r0, r1); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, giro, T.B.TONOS[tono].map((c, i) => [p[i], c])); g.fillRect(0, 0, 450, 450);
  // el bisel es abombado: más oscuro hacia los dos bordes
  g.fillStyle = T.radial(g, C, C, r1, [[0, "rgba(0,0,0,0)"], [r0 / r1, "rgba(0,0,0,.28)"], [(r0 + (r1 - r0) * 0.35) / r1, "rgba(0,0,0,0)"], [(r0 + (r1 - r0) * 0.8) / r1, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.38)"]]);
  g.fillRect(0, 0, 450, 450); g.restore();
  g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1; T.disco(g, C, C, r1 - 0.5); g.stroke();
};

// Aguja dauphine: rombo largo de dos caras con la arista al medio.
T.B.dauphine = (ancho, largo, cola, tono = "acero", { sombraAlfa = 0.45, lume = false } = {}) => T.aguja((g) => {
  const C = T.C, [claro, , oscuro] = T.B.FACETAS[tono];
  const pts = [[C, C - largo], [C + ancho / 2, C - largo * 0.12], [C + ancho * 0.3, C + cola], [C - ancho * 0.3, C + cola], [C - ancho / 2, C - largo * 0.12]];
  T.poligono(g, pts); g.fillStyle = T.dosCaras(g, claro, oscuro); g.fill();
  g.save(); T.poligono(g, pts); g.clip();
  g.fillStyle = T.lineal(g, 0, C - largo, 0, C + cola, [[0, "rgba(255,255,255,.38)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.28)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 0.7; g.beginPath(); g.moveTo(C, C - largo); g.lineTo(C, C + cola); g.stroke();
  if (lume) { T.poligono(g, [[C, C - largo * 0.86], [C + ancho * 0.2, C - largo * 0.3], [C - ancho * 0.2, C - largo * 0.3]]); g.fillStyle = "#f3f6ec"; g.fill(); }
}, ancho, { sombraAlfa });

// Segundero fino con contrapeso.
T.B.segundero = (largo, tono = "acero", { cola = 42 } = {}) => T.aguja((g) => {
  const C = T.C, [claro, , oscuro] = T.B.FACETAS[tono];
  g.fillStyle = T.lineal(g, C - 3, 0, C + 3, 0, [[0, claro], [1, oscuro]]);
  T.poligono(g, [[C - 0.45, C - largo], [C + 0.45, C - largo], [C + 1.2, C + cola], [C - 1.2, C + cola]]); g.fill();
  T.caja(g, C - 2.5, C + cola - 18, 5, 20, 2.4); g.fill();
  T.disco(g, C, C, 5.6); g.fill();
  T.disco(g, C, C, 1.7); g.fillStyle = "rgba(0,0,0,.5)"; g.fill();
}, 14, { sombraAlfa: 0.4 });

// Ruido suave de varias escalas en [0, 1) sobre un cuadro de n × n. Devuelve una función (x, y) → valor.
T.B.ruido = (semilla, celdas = [64, 32, 16, 8], pesos = [1, 0.5, 0.25, 0.125]) => {
  const az = T.azar(semilla), capas = celdas.map((cel) => { const n = Math.ceil(520 / cel) + 3, v = new Float32Array(n * n); for (let i = 0; i < v.length; i++) v[i] = az(); return { cel, n, v }; });
  const total = pesos.reduce((a, b) => a + b, 0), suave = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    let s = 0;
    capas.forEach(({ cel, n, v }, k) => {
      const u = (x + 30) / cel, w = (y + 30) / cel, ix = Math.max(0, Math.min(n - 2, Math.floor(u))), iy = Math.max(0, Math.min(n - 2, Math.floor(w))), fx = suave(u - ix), fy = suave(w - iy);
      s += pesos[k] * ((v[iy * n + ix] * (1 - fx) + v[iy * n + ix + 1] * fx) * (1 - fy) + (v[(iy + 1) * n + ix] * (1 - fx) + v[(iy + 1) * n + ix + 1] * fx) * fy);
    });
    return s / total;
  };
};

// Índices de ambiente: contornos finos de barras en las horas pedidas.
T.B.indicesAmb = (g, { r = 180, largo = 26, ancho = 7, color = "#8b9198", saltar = [], doble12 = true } = {}) => {
  const C = T.C;
  for (let h = 0; h < 12; h++) {
    if (saltar.includes(h)) continue;
    T.girado(g, h * 30, () => {
      g.strokeStyle = color; g.lineWidth = 1.3;
      if (h === 0 && doble12) { g.strokeRect(C - ancho - 1, C - r, ancho, largo); g.strokeRect(C + 1, C - r, ancho, largo); } else g.strokeRect(C - ancho / 2, C - r, ancho, largo);
    });
  }
};

// Juego de hora, minuto y (si se pasa) segundero con sombras; el segundero y las sombras se apagan en ambiente.
T.B.agujas = (imagenes, { hora, minuto, segundo }) => {
  const apagar = T.xml.ambiente("alpha", 0);
  Object.assign(imagenes, { hora: hora.img, hora_s: hora.sombra, minuto: minuto.img, minuto_s: minuto.sombra });
  const manos = [
    { tipo: "Hour", recurso: "hora_s", a: hora, dx: 2, dy: 3, extra: apagar }, { tipo: "Hour", recurso: "hora", a: hora },
    { tipo: "Minute", recurso: "minuto_s", a: minuto, dx: 3, dy: 5, extra: apagar }, { tipo: "Minute", recurso: "minuto", a: minuto }];
  if (segundo) {
    Object.assign(imagenes, { segundo: segundo.img, segundo_s: segundo.sombra });
    manos.push({ tipo: "Second", recurso: "segundo_s", a: segundo, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a: segundo, extra: apagar });
  }
  return T.xml.agujas(manos);
};
