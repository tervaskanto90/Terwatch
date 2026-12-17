// Fósforo: la pantalla fluorescente (VFD) de un equipo de audio de los 80. Cifras verde-celeste con resplandor,
// segmentos apagados que apenas se ven, la malla fina por delante y el frente de aluminio cepillado. Siempre en 24 h.
T.cara("fosforo", () => {
  const C = T.C, imagenes = {};
  const V = { x: 56, y: 142, w: 338, h: 156 };   // la ventana de vidrio ahumado
  const c = T.lienzo(), g = T.g(c), az = T.azar(23);

  // ---------- frente de aluminio cepillado ----------
  T.disco(g, C, C, 225); g.fillStyle = T.lineal(g, 0, 0, 0, 450, [[0, "#d9dcdf"], [0.45, "#b4b8bc"], [1, "#84898e"]]); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (let y = 0; y < 450; y += 0.6) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,255,${az() * 0.3})` : `rgba(0,0,0,${az() * 0.2})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); }
  g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.28)"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.3)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // canto biselado
  g.strokeStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.9)"], [0.5, "rgba(120,125,130,.6)"], [1, "rgba(30,32,35,.8)"]]); g.lineWidth = 3; T.disco(g, C, C, 222.5); g.stroke();
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 1; T.disco(g, C, C, 219.5); g.stroke();
  // letras grabadas: tinta oscura con un filo claro abajo a la derecha
  const grabado = (s, x, y, o) => { T.texto(g, s, x + 0.7, y + 0.8, { ...o, color: "rgba(255,255,255,.75)" }); T.texto(g, s, x, y, { ...o, color: "#1d1f22" }); };
  grabado("FÓSFORO", 72, 114, { fuente: "jost400", tam: 17, espaciado: 5, alinear: "left" });
  grabado("RECEPTOR DE HORA", 380, 108, { fuente: "inter600", tam: 6.6, espaciado: 1.8, alinear: "right" });
  grabado("CUARZO · ESTÉREO", 380, 120, { fuente: "inter500", tam: 6.6, espaciado: 1.8, alinear: "right" });
  grabado("MODELO F-80", C, 396, { fuente: "inter500", tam: 6.4, espaciado: 2.4 });
  // botones cromados
  [["HORA", 126], ["FECHA", 192], ["ALARMA", 258], ["ATENUAR", 324]].forEach(([nombre, x]) => {
    const y = 336, r = 13.5;
    T.disco(g, x, y, r + 2.2); g.fillStyle = "rgba(0,0,0,.55)"; g.fill();
    T.conSombra(g, () => { T.disco(g, x, y, r); g.fillStyle = "#000"; g.fill(); }, { blur: 4, dx: 1.5, dy: 2.5 });
    T.disco(g, x, y, r); g.fillStyle = T.metal(g, x - r, y - r, 2 * r, 2 * r, T.ACERO); g.fill();
    T.disco(g, x, y, r - 2.6); g.fillStyle = T.conico(g, x, y, -45, [[0, "#f6f7f8"], [0.12, "#aab0b5"], [0.25, "#e9ebed"], [0.38, "#8e959b"], [0.5, "#f2f3f4"], [0.62, "#9aa0a6"], [0.75, "#e3e6e8"], [0.88, "#878e94"], [1, "#f6f7f8"]]); g.fill();
    grabado(nombre, x, y + 25, { fuente: "inter600", tam: 6, espaciado: 1.2 });
  });

  // ---------- ventana ----------
  T.caja(g, V.x - 5, V.y - 5, V.w + 10, V.h + 10, 9); g.fillStyle = T.lineal(g, V.x, V.y, V.x + V.w, V.y + V.h, [[0, "#2b2d30"], [0.5, "#0e0f10"], [1, "#3a3d40"]]); g.fill();
  T.hundido(g, (m = 0) => T.caja(g, V.x - m, V.y - m, V.w + 2 * m, V.h + 2 * m, 5), { fondo: "#020807", prof: 4 });
  g.save(); T.caja(g, V.x, V.y, V.w, V.h, 5); g.clip();
  g.fillStyle = T.radial(g, C, V.y + V.h / 2, 210, [[0, "rgba(40,120,105,.20)"], [0.6, "rgba(20,70,60,.08)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(V.x, V.y, V.w, V.h);
  // rótulos que el tubo trae siempre prendidos
  g.shadowColor = "rgba(0,240,190,.9)"; g.shadowBlur = 5;
  T.texto(g, "PASOS", 72, 279.5, { fuente: "inter600", tam: 7, color: "#8dffe6", espaciado: 1, alinear: "left" });
  T.texto(g, "BAT.", 232, 279.5, { fuente: "inter600", tam: 7, color: "#8dffe6", espaciado: 1, alinear: "left" });
  g.restore();
  T.grano(c, 2, 5);
  imagenes.fondo = c;

  // ---------- malla y vidrio, por delante de las cifras ----------
  const m = T.lienzo(), gm = T.g(m);
  gm.save(); T.caja(gm, V.x, V.y, V.w, V.h, 5); gm.clip();
  // panal fino
  gm.strokeStyle = "rgba(0,0,0,.42)"; gm.lineWidth = 0.7;
  const r = 3.1, ancho = r * Math.sqrt(3);
  for (let fila = 0, y = V.y - r; y < V.y + V.h + r; fila++, y += r * 1.5) for (let x = V.x - ancho + (fila % 2 ? ancho / 2 : 0); x < V.x + V.w + ancho; x += ancho) {
    gm.beginPath(); for (let k = 0; k < 6; k++) { const a = T.rad(60 * k + 30); gm[k ? "lineTo" : "moveTo"](x + r * Math.cos(a), y + r * Math.sin(a)); } gm.closePath(); gm.stroke();
  }
  // los filamentos (hilos horizontales muy finos)
  for (const y of [V.y + 40, V.y + 82, V.y + 124]) { gm.fillStyle = "rgba(255,255,255,.10)"; gm.fillRect(V.x, y, V.w, 0.7); }
  // vidrio ahumado: reflejo en diagonal y borde oscuro
  gm.fillStyle = T.lineal(gm, V.x, V.y, V.x + V.w * 0.75, V.y + V.h, [[0, "rgba(255,255,255,.13)"], [0.3, "rgba(255,255,255,.035)"], [0.31, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); gm.fillRect(V.x, V.y, V.w, V.h);
  gm.fillStyle = T.lineal(gm, 0, V.y, 0, V.y + 14, [[0, "rgba(0,0,0,.5)"], [1, "rgba(0,0,0,0)"]]); gm.fillRect(V.x, V.y, V.w, 14);
  gm.restore();
  imagenes.malla = m;

  // ---------- lo que se prende ----------
  const luz = "#9DFFE8", partes = [T.xml.imagen("fondo", "fondo")];
  const brillo = (s) => `<OutGlow color="#C000E8B8" radius="7">${s}</OutGlow>`;
  // Cada texto va dos veces en la misma caja: todos los segmentos, casi invisibles, y los prendidos con su resplandor.
  const vfd = (nombre, x, y, w, h, contenido, lleno, fuente = "segmentos") => {
    partes.push(T.xml.texto(nombre + "_f", x, y, w, h, lleno, { fuente, tam: h, color: luz, alinear: "START", alpha: 15 }));
    partes.push(T.xml.texto(nombre, x, y, w, h, brillo(contenido), { fuente, tam: h, color: luz, alinear: "START" }));
  };
  vfd("hora", 72, 190, 246, 70, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), "88:88");
  vfd("segundos", 322, 226, 58, 34, T.xml.plantilla("%02d", ["[SECOND]"]), "88");
  vfd("fecha", 280, 154, 100, 24, T.xml.plantilla("%02d-%02d", ["[DAY]", "[MONTH]"]), "88-88");
  partes.push(T.xml.texto("dia_f", 72, 154, 62, 24, "~~~", { fuente: "letras", tam: 24, color: luz, alinear: "START", alpha: 15 }));
  ["DOM", "LUN", "MAR", "MIE", "JUE", "VIE", "SAB"].forEach((d, i) =>
    partes.push(T.xml.texto("dia" + i, 72, 154, 62, 24, brillo(d), { fuente: "letras", tam: 24, color: luz, alinear: "START", alpha: 0, extra: T.xml.transform("alpha", `[DAY_OF_WEEK] == ${i + 1} ? 255 : 0`) })));
  // barras de pasos y de batería: diez tramos cada una
  const barra = (nombre, x, fuente, rojos) => { for (let k = 0; k < 10; k++)
    partes.push(`<PartDraw ${T.xml.attrs({ name: `${nombre}${k}`, x: x + k * 11, y: 274, width: 9, height: 11, alpha: 24 })}><Rectangle x="0" y="0" width="9" height="11"><Fill color="${k < rojos ? "#FF8A5C" : luz}"/></Rectangle>${T.xml.transform("alpha", `${fuente} >= ${k * 10 + 5} ? 255 : 24`)}</PartDraw>`); };
  barra("pasos", 106, "[STEP_PERCENT]", 0); barra("bateria", 256, "[BATTERY_PERCENT]", 2);
  partes.push(T.xml.imagen("malla", "malla"));
  const ambiente = [T.xml.texto("hora_amb", C - 121, 190, 246, 70, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "segmentos", tam: 70, color: "#4FA896", alinear: "START" })];
  return {
    ficha: { nombre: "Fósforo", descripcion: "La pantalla fluorescente de un equipo de audio de los 80: cifras verde-celeste con resplandor detrás de su malla, frente de aluminio cepillado, pasos y batería en barras. Siempre en 24 horas.", estilo: "Digital", acento: "#5FF0D0" },
    tipo: "DIGITAL", comentario: "Pantalla fluorescente (VFD): texto vivo con resplandor, malla y vidrio por delante (segmentos DSEG, licencia OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { segmentos: { archivo: "dseg7.ttf", texto: "0123456789:-" }, letras: { archivo: "dseg14.ttf", texto: "DOMLUNARIEJVSB~" } },
  };
});
