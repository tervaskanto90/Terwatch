// Meteorito: la esfera es un corte de meteorito de hierro, con las bandas cruzadas que sólo se forman enfriándose
// un grado cada millón de años (patrón de Widmanstätten). Caja, índices y agujas de oro rosa.
T.cara("meteorito", () => {
  const C = T.C, imagenes = {}, R = 197;
  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, 203, 225, "rosa");
  T.chaflan(g, R, 204, { invertido: true, paradas: [[0, "#fbe3d5"], [0.5, "#8f5a41"], [1, "#eec3ab"]] });

  // ---------- el meteorito ----------
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = "#8b9096"; g.fillRect(0, 0, 450, 450);
  const az = T.azar(41), familias = [18, 78, 138, 48];
  // Campos grandes: paquetes de láminas paralelas, cada paquete con su dirección.
  const lamina = (cx, cy, ang, largo, ancho, tono, alfa) => {
    g.save(); g.translate(cx, cy); g.rotate(T.rad(ang));
    g.fillStyle = `rgba(${tono},${tono + 2},${tono + 6},${alfa})`; g.fillRect(-largo / 2, -ancho / 2, largo, ancho);
    // relieve del ataque con ácido: filo claro arriba, oscuro abajo
    g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(-largo / 2, -ancho / 2, largo, 0.6);
    g.fillStyle = "rgba(0,0,0,.3)"; g.fillRect(-largo / 2, ancho / 2 - 0.6, largo, 0.6);
    g.restore();
  };
  for (let i = 0; i < 46; i++) { // paquetes
    const ang = familias[Math.floor(az() * 3)] + (az() - 0.5) * 3, cx = az() * 450, cy = az() * 450, n = 4 + Math.floor(az() * 9), largo = 120 + az() * 260;
    let d = -n * 4;
    for (let k = 0; k < n; k++) {
      const ancho = 2 + az() * 9, tono = 70 + Math.floor(az() * 150);
      const nx = Math.cos(T.rad(ang + 90)), ny = Math.sin(T.rad(ang + 90));
      lamina(cx + nx * d, cy + ny * d, ang, largo * (0.6 + az() * 0.4), ancho, tono, 0.75 + az() * 0.25);
      d += ancho + az() * 2.5;
    }
  }
  for (let i = 0; i < 520; i++) { // láminas sueltas y agujas finas
    const fam = az() < 0.88 ? familias[Math.floor(az() * 3)] : familias[3];
    lamina(az() * 450, az() * 450, fam + (az() - 0.5) * 4, 20 + az() * 170, 0.8 + az() * az() * 7, 60 + Math.floor(az() * 170), 0.45 + az() * 0.5);
  }
  for (let i = 0; i < 900; i++) { // rayitas de Neumann
    const ang = familias[Math.floor(az() * 4)] + (az() - 0.5) * 6, x = az() * 450, y = az() * 450, l = 6 + az() * 40;
    g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.22})` : `rgba(0,0,0,${az() * 0.3})`; g.lineWidth = 0.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(T.rad(ang)) * l, y + Math.sin(T.rad(ang)) * l); g.stroke();
  }
  // brillo metálico: dos lóbulos claros y dos oscuros, como en un metal pulido
  g.fillStyle = T.conico(g, C, C, -35, [[0, "rgba(255,255,255,.26)"], [0.13, "rgba(255,255,255,.04)"], [0.27, "rgba(0,0,0,.34)"], [0.4, "rgba(255,255,255,.03)"], [0.5, "rgba(255,255,255,.18)"], [0.62, "rgba(255,255,255,.02)"], [0.76, "rgba(0,0,0,.36)"], [0.9, "rgba(255,255,255,.05)"], [1, "rgba(255,255,255,.26)"]]);
  g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.radial(g, C, C, R, [[0, "rgba(0,0,0,0)"], [0.72, "rgba(0,0,0,.04)"], [1, "rgba(0,0,0,.42)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 4, cx: C, cy: C, r: R });

  // ---------- aro de minutos (antracita con impresión en oro rosa) ----------
  g.save(); T.aro(g, C, C, 180, R); g.fillStyle = "#1b1c1f"; g.fill("evenodd"); g.restore();
  g.save(); T.aro(g, C, C, 180, R); g.clip("evenodd"); g.fillStyle = T.lineal(g, 40, 40, 410, 410, [[0, "rgba(255,255,255,.14)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.4)"]]); g.fillRect(0, 0, 450, 450); g.restore();
  T.chaflan(g, 178.6, 180.6, { paradas: T.B.ORO_ROSA });
  for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => { g.fillStyle = "#e8b79f"; if (i % 5 === 0) g.fillRect(C - 0.9, C - 194, 1.8, 10); else g.fillRect(C - 0.45, C - 193, 0.9, 6.5); });

  // ---------- textos ----------
  const sombraTexto = (fn) => T.conSombra(g, fn, { blur: 2.5, dx: 0.6, dy: 1, color: "rgba(0,0,0,.85)" });
  sombraTexto(() => T.texto(g, "METEORITO", C, 128, { fuente: "jost400", tam: 15.5, color: "#fdfdfd", espaciado: 4.6 }));
  sombraTexto(() => T.texto(g, "AUTOMÁTICO", C, 145, { fuente: "inter500", tam: 7.2, color: "#f1f1f1", espaciado: 2.4 }));
  sombraTexto(() => T.texto(g, "HIERRO · NÍQUEL", C, 316, { fuente: "inter600", tam: 7.6, color: "#f7d3c0", espaciado: 2.6 }));

  // ---------- índices facetados de oro rosa ----------
  const rosa = { paradas: T.B.FACETAS.rosa };
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    if (h === 0) { T.apliqueFacetado(g, C - 10, C - 174, 8.5, 34, rosa); T.apliqueFacetado(g, C + 1.5, C - 174, 8.5, 34, rosa); }
    else if (h === 3) return;
    else T.apliqueFacetado(g, C - 4, C - 174, 8, h % 3 === 0 ? 34 : 28, rosa);
  });
  T.ventana(g, 331, 212, 36, 26, { fondo: "#15161a", marco: T.B.ORO_ROSA, grosor: 3 });
  imagenes.esfera = c;

  const a = T.lienzo(); T.B.indicesAmb(T.g(a), { r: 174, largo: 27, ancho: 7, color: "#9a7f72", saltar: [3] });
  imagenes.esfera_amb = a;

  const fecha = T.xml.texto("fecha", 331, 212, 36, 26, T.xml.plantilla("%d", ["[DAY]"]), { fuente: "numeros", tam: 20, color: "#F3F3F3" });
  imagenes.cristal = T.cristal(R, 0.05);
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), fecha])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.B.agujas(imagenes, { hora: T.B.dauphine(22, 110, 22, "rosa"), minuto: T.B.dauphine(17, 162, 24, "rosa"), segundo: T.B.segundero(172, "rosa") })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Meteorito", descripcion: "Esfera cortada de un meteorito de hierro, con sus bandas cruzadas de 4.500 millones de años. Caja, índices y agujas de oro rosa, fecha a las 3.", estilo: "Analógica", acento: "#E2AB90" },
    tipo: "ANALOG", comentario: "Esfera de meteorito (patrón de Widmanstätten) y oro rosa.",
    imagenes, xml, fuentes: { numeros: { archivo: "inter600.ttf", texto: "0123456789" } },
  };
});
