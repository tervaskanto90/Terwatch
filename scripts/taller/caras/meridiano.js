// Meridiano: hora mundial. Anillo fijo con 24 ciudades (una por huso) y BUENOS AIRES a las 12; por dentro, el anillo
// de 24 horas gira para que la hora de acá quede bajo Buenos Aires: la de cada ciudad se lee en el número que tiene
// al lado. Mitad clara de día (6 a 18), mitad azul de noche. Centro de esmalte azul con meridianos y paralelos.
T.cara("meridiano", () => {
  const C = T.C, imagenes = {}, R1 = 213, R2 = 182, R3 = 154; // ciudades entre R2 y R1, horas entre R3 y R2
  // En el sentido de las agujas, cada ciudad está una hora más al este que la anterior. Buenos Aires: UTC−3.
  const ciudades = ["BUENOS AIRES", "NORONHA", "AZORES", "LONDRES", "PARÍS", "EL CAIRO", "MOSCÚ", "DUBÁI", "KARACHI", "DACA", "BANGKOK", "HONG KONG",
    "TOKIO", "SÍDNEY", "NUMEA", "AUCKLAND", "MIDWAY", "HONOLULU", "ANCHORAGE", "LOS ÁNGELES", "DENVER", "MÉXICO", "NUEVA YORK", "CARACAS"];

  const c = T.lienzo(), g = T.g(c);
  T.B.bisel(g, R1 + 1, 225, "acero");
  T.chaflan(g, R1 - 1, R1 + 2, { invertido: true, paradas: [[0, "#fafbfb"], [0.5, "#8d949a"], [1, "#e8eaec"]] });

  // ---------- anillo de ciudades ----------
  g.save(); T.aro(g, C, C, R2, R1); g.clip("evenodd");
  g.fillStyle = T.radial(g, C, C, R1 * 1.1, [[0, "#f6f5f0"], [0.7, "#e9e8e2"], [1, "#d2d1ca"]], C - 60, C - 70); g.fillRect(0, 0, 450, 450);
  g.restore();
  const tinta = "#15171b", rojo = "#b3131f";
  g.font = '8.8px "barlowcond600"';
  ciudades.forEach((nombre, i) => {
    let tam = 8.8; const ancho = g.measureText(nombre).width + (nombre.length - 1) * 0.5;
    if (ancho > 44) tam *= 44 / ancho;
    T.textoArco(g, nombre, 197.5, i * 15, { fuente: "barlowcond600", tam, color: i ? tinta : rojo, espaciado: 0.5 });
    T.girado(g, i * 15 + 7.5, () => { g.fillStyle = "rgba(21,23,27,.55)"; g.fillRect(C - 0.4, C - R1 + 5, 0.8, R1 - R2 - 10); });
  });

  // ---------- centro: esmalte azul con meridianos y paralelos ----------
  T.rayosDeSol(g, R3, { color: "#12327c", brillo: 0.2, sombra: 0.4, rayas: 900, semilla: 6 });
  g.save(); T.disco(g, C, C, R3); g.clip();
  for (let k = 1; k <= 5; k++) { g.strokeStyle = "rgba(205,222,255,.26)"; g.lineWidth = 0.7; T.disco(g, C, C, (R3 * k) / 6); g.stroke(); }
  for (let i = 0; i < 24; i++) T.girado(g, i * 15, () => { g.fillStyle = i % 6 === 0 ? "rgba(205,222,255,.4)" : "rgba(205,222,255,.2)"; g.fillRect(C - 0.35, C - R3, 0.7, R3 - (i % 2 ? R3 / 3 : R3 / 6)); });
  g.fillStyle = T.radial(g, C - 50, C - 60, 240, [[0, "rgba(140,180,255,.22)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,20,.45)"]]); g.fillRect(0, 0, 450, 450); // brillo del esmalte
  g.restore();
  T.texto(g, "MERIDIANO", C, 152, { fuente: "jost400", tam: 13.5, color: "#f3f5fa", espaciado: 4.6 });
  T.texto(g, "HORA MUNDIAL", C, 167, { fuente: "inter500", tam: 6.2, color: "#dfe5f2", espaciado: 2.4 });
  for (let h = 0; h < 12; h++) T.girado(g, h * 30, () => {
    if (h === 0) { T.apliqueFacetado(g, C - 8.5, C - 149, 7, 26); T.apliqueFacetado(g, C + 1.5, C - 149, 7, 26); }
    else T.apliqueFacetado(g, C - 3.2, C - 149, 6.4, h % 3 === 0 ? 26 : 20);
  });
  imagenes.esfera = c;

  // ---------- anillo de 24 horas (gira) ----------
  // El 24 arriba; cada número en su ángulo (n × 15°). Del 6 al 17 van sobre claro (día); del 18 al 5, sobre azul (noche).
  const an = T.lienzo(), ga = T.g(an);
  ga.save(); T.aro(ga, C, C, R3, R2); ga.clip("evenodd");
  ga.fillStyle = "#0d1a4b"; ga.fillRect(0, 0, 450, 450);
  ga.beginPath(); ga.moveTo(C, C); ga.arc(C, C, R2 + 2, T.rad(82.5 - 90), T.rad(262.5 - 90)); ga.closePath(); ga.fillStyle = "#eceae3"; ga.fill();
  const azn = T.azar(12); for (let i = 0; i < 90; i++) { const [x, y] = T.pol(R3 + 2 + azn() * (R2 - R3 - 4), 268 + azn() * 170); T.disco(ga, x, y, 0.3 + azn() * 0.5); ga.fillStyle = `rgba(230,236,255,${0.3 + azn() * 0.6})`; ga.fill(); } // estrellas de la noche
  ga.restore();
  for (let n = 1; n <= 24; n++) {
    const dia = n >= 6 && n <= 17;
    T.textoArco(ga, String(n), 167, n * 15, { fuente: "barlow600", tam: 11.5, color: dia ? "#15171b" : "#f1f3f9", espaciado: 0.2 });
    if (n !== 5 && n !== 17) { const [x, y] = T.pol(167, n * 15 + 7.5); T.disco(ga, x, y, 0.9); ga.fillStyle = dia ? "rgba(21,23,27,.7)" : "rgba(241,243,249,.75)"; ga.fill(); }
  }
  imagenes.anillo = an;

  // ---------- aros fijos por encima del anillo: filetes pulidos, sombras y la marca de casa ----------
  const ar = T.lienzo(), gr = T.g(ar);
  gr.save(); T.aro(gr, C, C, R3, R2); gr.clip("evenodd"); // el anillo va hundido: sombra arriba a la izquierda
  gr.shadowColor = "rgba(0,0,0,.6)"; gr.shadowBlur = 6; gr.shadowOffsetX = 2; gr.shadowOffsetY = 3; gr.lineWidth = 5; gr.strokeStyle = "#000";
  T.disco(gr, C, C, R2 + 2.5); gr.stroke(); gr.restore();
  gr.save(); T.aro(gr, C, C, R3, R2); gr.clip("evenodd");
  gr.fillStyle = T.lineal(gr, 60, 50, 390, 410, [[0, "rgba(255,255,255,.12)"], [0.5, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.22)"]]); gr.fillRect(0, 0, 450, 450); gr.restore();
  T.chaflan(gr, R2 - 1.3, R2 + 1.3); T.chaflan(gr, R3 - 1.3, R3 + 1.3);
  T.conSombra(gr, () => { T.poligono(gr, [[C - 6.5, C - R2 - 7], [C + 6.5, C - R2 - 7], [C, C - R2 + 5]]); gr.fillStyle = rojo; gr.fill(); }, { blur: 2, dx: 0.8, dy: 1.4, color: "rgba(0,0,0,.6)" });
  gr.fillStyle = "rgba(255,255,255,.35)"; T.poligono(gr, [[C - 6.5, C - R2 - 7], [C, C - R2 - 7], [C, C - R2 + 5]]); gr.fill();
  imagenes.aros = ar;

  const a = T.lienzo(), gamb = T.g(a); T.B.indicesAmb(gamb, { r: 149, largo: 22, ancho: 6, color: "#7f8aa6" });
  for (let i = 0; i < 24; i++) T.girado(gamb, i * 15, () => { gamb.fillStyle = "#4a5266"; gamb.fillRect(C - 0.6, C - 200, 1.2, 7); });
  imagenes.esfera_amb = a;
  imagenes.cristal = T.cristal(R1, 0.045);

  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"),
    T.xml.imagen("anillo", "anillo", { extra: T.xml.transform("angle", "[HOUR_0_23_MINUTE] * -15") }),
    T.xml.imagen("aros", "aros")])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.B.agujas(imagenes, { hora: T.B.dauphine(19, 98, 20, "acero"), minuto: T.B.dauphine(15, 146, 22, "acero"), segundo: T.B.segundero(150, "acero", { cola: 38 }) })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g");
  return {
    ficha: { nombre: "Meridiano", descripcion: "Hora mundial: 24 ciudades alrededor y un anillo de 24 horas que gira. La hora de cada ciudad se lee en el número que tiene al lado; Buenos Aires va arriba. Centro de esmalte azul.", estilo: "Analógica", acento: "#2C55B8" },
    tipo: "ANALOG", comentario: "Hora mundial: el anillo de 24 horas gira con [HOUR_0_23_MINUTE] * -15; las ciudades están fijas (Buenos Aires, UTC−3, a las 12).",
    imagenes, xml,
  };
});
