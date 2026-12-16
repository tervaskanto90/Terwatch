// Cuarzo: el digital de resina de los 80. Pantalla LCD gris verdosa con sus segmentos apagados de fondo y la sombra
// que cada segmento prendido tira sobre el reflector. Siempre en 24 horas.
T.cara("cuarzo", () => {
  const C = T.C, imagenes = {};
  const c = T.lienzo(), g = T.g(c);
  const L = { x: 71, y: 152, w: 308, h: 146 }; // la ventana del LCD

  // ---------- caja de resina ----------
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, C, 260, [[0, "#232428"], [0.7, "#131416"], [1, "#08080a"]], C - 70, C - 90); g.fill();
  // aro moldeado
  g.strokeStyle = T.lineal(g, 0, 0, 450, 450, [[0, "rgba(255,255,255,.22)"], [0.5, "rgba(255,255,255,.02)"], [1, "rgba(0,0,0,.6)"]]); g.lineWidth = 3; T.disco(g, C, C, 219); g.stroke();
  g.strokeStyle = "rgba(0,0,0,.7)"; g.lineWidth = 2; T.disco(g, C, C, 216); g.stroke();
  T.textoArco(g, "MÓDULO 593", 199, 0, { fuente: "inter500", tam: 8.5, color: "#8b8d92", espaciado: 2.4 });
  T.textoArco(g, "CUARZO · ALARMA · CRONÓGRAFO", 199, 180, { fuente: "inter500", tam: 8.5, color: "#8b8d92", espaciado: 2.4, abajo: true });

  // ---------- frente ----------
  const F = { x: 46, y: 102, w: 358, h: 246 };
  T.conSombra(g, () => { T.caja(g, F.x, F.y, F.w, F.h, 16); g.fillStyle = "#000"; g.fill(); }, { blur: 8, dx: 2, dy: 4, color: "rgba(0,0,0,.8)" });
  T.caja(g, F.x, F.y, F.w, F.h, 16); g.fillStyle = T.lineal(g, F.x, F.y, F.x + F.w, F.y + F.h, [[0, "#2c2f36"], [0.5, "#191b20"], [1, "#101115"]]); g.fill();
  g.strokeStyle = T.lineal(g, F.x, F.y, F.x + F.w, F.y + F.h, [[0, "rgba(255,255,255,.4)"], [0.4, "rgba(255,255,255,.05)"], [1, "rgba(0,0,0,.5)"]]); g.lineWidth = 1.2; T.caja(g, F.x + 0.6, F.y + 0.6, F.w - 1.2, F.h - 1.2, 15.4); g.stroke();
  // línea celeste alrededor de la pantalla
  g.strokeStyle = "#4a8fe0"; g.lineWidth = 1.6; T.caja(g, L.x - 9, L.y - 9, L.w + 18, L.h + 18, 9); g.stroke();
  // textos del frente
  T.texto(g, "CUARZO", F.x + 20, 124, { fuente: "inter600", tam: 15, color: "#f1f2f4", espaciado: 2.2, alinear: "left" });
  T.texto(g, "ALARMA  CRONO", F.x + F.w - 20, 124.5, { fuente: "inter500", tam: 8.6, color: "#d8dade", espaciado: 1.6, alinear: "right" });
  T.texto(g, "RESISTENTE", C - 6, 327, { fuente: "inter600", tam: 9.4, color: "#f1f2f4", espaciado: 2.2, alinear: "right" });
  T.texto(g, "AL AGUA", C + 4, 327, { fuente: "inter600", tam: 9.4, color: "#4a8fe0", espaciado: 2.2, alinear: "left" });
  g.fillStyle = "#e0b93c"; g.fillRect(F.x + 20, 323, 18, 8); T.texto(g, "LUZ", F.x + 44, 327.4, { fuente: "inter500", tam: 7.6, color: "#e0b93c", espaciado: 1.2, alinear: "left" });
  T.texto(g, "24 H", F.x + F.w - 20, 327.4, { fuente: "inter500", tam: 7.6, color: "#d8dade", espaciado: 1.2, alinear: "right" });

  // ---------- pantalla ----------
  T.hundido(g, (m = 0) => T.caja(g, L.x - m, L.y - m, L.w + 2 * m, L.h + 2 * m, 5), { prof: 3 });
  g.save(); T.caja(g, L.x, L.y, L.w, L.h, 5); g.clip();
  g.fillStyle = T.lineal(g, L.x, L.y, L.x + L.w, L.y + L.h, [[0, "#b9c3ab"], [0.5, "#a9b49c"], [1, "#98a48c"]]); g.fillRect(L.x, L.y, L.w, L.h);
  // sombra del marco sobre el reflector
  g.fillStyle = T.lineal(g, 0, L.y, 0, L.y + 16, [[0, "rgba(0,0,0,.34)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(L.x, L.y, L.w, 16);
  g.fillStyle = T.lineal(g, L.x, 0, L.x + 12, 0, [[0, "rgba(0,0,0,.28)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(L.x, L.y, 12, L.h);
  // separador entre el renglón de la fecha y la hora
  g.fillStyle = "rgba(20,26,20,.5)"; g.fillRect(L.x + 13, L.y + 48, L.w - 26, 1.2);
  T.texto(g, "DÍA", L.x + 66, L.y + 32, { fuente: "inter600", tam: 6.5, color: "rgba(22,28,22,.8)", espaciado: 1, alinear: "left" });
  T.texto(g, "FECHA", L.x + L.w - 64, L.y + 32, { fuente: "inter600", tam: 6.5, color: "rgba(22,28,22,.8)", espaciado: 1, alinear: "right" });
  g.restore();
  T.grano(c, 2.4, 9);
  imagenes.esfera = c;

  // brillo del vidrio por encima de todo
  const v = T.lienzo(), gv = T.g(v);
  gv.save(); T.caja(gv, L.x, L.y, L.w, L.h, 5); gv.clip();
  gv.fillStyle = T.lineal(gv, L.x, L.y, L.x + L.w * 0.7, L.y + L.h, [[0, "rgba(255,255,255,.16)"], [0.35, "rgba(255,255,255,.04)"], [0.36, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]);
  gv.fillRect(L.x, L.y, L.w, L.h); gv.restore();
  imagenes.cristal = v;

  // ---------- lo que se mueve ----------
  const tinta = "#161C16", partes = [T.xml.imagen("esfera", "esfera")];
  // Cada texto va tres veces, en la misma caja: los segmentos apagados (todo "8", casi transparente), la sombra
  // (corrida 2 px) y el segmento prendido. Al dibujarlos el reloj con la misma letra, calzan justo.
  const lcd = (nombre, x, y, w, h, contenido, lleno, fuente, alinear, extra = "") => {
    partes.push(T.xml.texto(nombre + "_f", x, y, w, h, lleno, { fuente, tam: h, color: tinta, alinear, alpha: 20 }));
    partes.push(T.xml.texto(nombre + "_s", x + 2, y + 3, w, h, contenido, { fuente, tam: h, color: tinta, alinear, alpha: 44, extra }));
    partes.push(T.xml.texto(nombre, x, y, w, h, contenido, { fuente, tam: h, color: tinta, alinear, alpha: 236, extra }));
  };
  const X0 = L.x + 13, Y0 = L.y + 62;
  lcd("hora", X0, Y0, 224, 64, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), "88:88", "segmentos", "START");
  lcd("segundos", X0 + 230, Y0 + 32, 54, 32, T.xml.plantilla("%02d", ["[SECOND]"]), "88", "segmentos", "START");
  lcd("fecha", L.x + L.w - 13 - 46, L.y + 11, 46, 27, T.xml.plantilla("%02d", ["[DAY]"]), "88", "segmentos", "START");
  partes.push(T.xml.texto("dia_f", X0, L.y + 11, 50, 27, "~~", { fuente: "letras", tam: 27, color: tinta, alinear: "START", alpha: 20 }));
  ["DO", "LU", "MA", "MI", "JU", "VI", "SA"].forEach((d, i) => {
    const ver = (alfa) => T.xml.transform("alpha", `[DAY_OF_WEEK] == ${i + 1} ? ${alfa} : 0`);
    partes.push(T.xml.texto("dia" + i + "_s", X0 + 2, L.y + 14, 50, 27, d, { fuente: "letras", tam: 27, color: tinta, alinear: "START", alpha: 0, extra: ver(44) }));
    partes.push(T.xml.texto("dia" + i, X0, L.y + 11, 50, 27, d, { fuente: "letras", tam: 27, color: tinta, alinear: "START", alpha: 0, extra: ver(236) }));
  });
  partes.push(T.xml.imagen("cristal", "cristal"));
  const ambiente = [T.xml.texto("hora_amb", C - 112, Y0, 224, 64, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "segmentos", tam: 64, color: "#9AA690", alinear: "START" })];
  return {
    ficha: { nombre: "Cuarzo", descripcion: "El digital de resina de los 80: pantalla LCD con sus segmentos apagados de fondo, día, fecha y segundos. Siempre en 24 horas.", estilo: "Digital", acento: "#4A8FE0" },
    tipo: "DIGITAL", comentario: "Digital de resina con pantalla LCD (segmentos DSEG, licencia OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { segmentos: { archivo: "dseg7.ttf", texto: "0123456789:" }, letras: { archivo: "dseg14.ttf", texto: "DOLUMAIJVS~" } },
  };
});
