// Pantallazo: la pantalla azul de error, pero la que falló es tu jornada. Carita triste, la hora bien grande, cuánto
// del día va "completado", un código de detención distinto para cada día de la semana y la pantalla en rojo si la
// batería está por morir.
T.cara("pantallazo", () => {
  const C = T.C, imagenes = {};
  const X = 74;   // margen izquierdo del texto

  // ---------- fondos (azul y rojo) ----------
  const fondo = (claro, oscuro) => {
    const c = T.lienzo(), g = T.g(c);
    g.save(); T.disco(g, C, C, 225); g.clip();
    g.fillStyle = T.radial(g, 190, 170, 330, [[0, claro], [1, oscuro]]); g.fillRect(0, 0, 450, 450);
    // trama de píxeles de la pantalla
    for (let y = 0; y < 450; y += 3) { g.fillStyle = "rgba(0,0,30,.10)"; g.fillRect(0, y + 2, 450, 1); }
    for (let x = 0; x < 450; x += 3) { g.fillStyle = "rgba(0,0,30,.05)"; g.fillRect(x + 2, 0, 1, 450); }
    MM_vineta(g, 0.42, 0.62);
    g.restore();
    return c;
  };
  imagenes.azul = fondo("#2a7af0", "#0a48b8");
  imagenes.rojo = fondo("#e8452c", "#96160e");

  // ---------- lo escrito ----------
  const t = T.lienzo(), g = T.g(t);
  const linea = (s, y, { x = X, ...o } = {}) => T.texto(g, s, x, y, { fuente: "inter500", tam: 15.5, color: "#ffffff", alinear: "left", ...o });
  T.texto(g, ":(", X + 2, 100, { fuente: "jost300", tam: 104, color: "#ffffff", alinear: "left" });
  linea("Tu día tuvo un problema y necesita", 168);
  linea("reiniciarse. Estamos juntando ganas;", 189);
  linea("después lo reiniciamos por vos.", 210);
  // barra de avance (el riel)
  g.fillStyle = "rgba(255,255,255,.25)"; T.caja(g, X, 262, 304, 6, 3); g.fill();
  // cuadrado de bloques (no es un código que se pueda leer: es un dibujo)
  const Q = { x: X, y: 288, n: 13, p: 5 }, az = T.azar(42);
  g.fillStyle = "#ffffff"; T.caja(g, Q.x - 4, Q.y - 4, Q.n * Q.p + 8, Q.n * Q.p + 8, 3); g.fill();
  const cara = ["0000000000000", "0000000000000", "0001100011000", "0001100011000", "0000000000000", "0000000000000", "0000111110000", "0001000001000", "0010000000100"];
  for (let i = 0; i < Q.n; i++) for (let j = 0; j < Q.n; j++) {
    const borde = i < 2 || j < 2 || i > 10 || j > 10, enCara = j >= 2 && j <= 10 && cara[j - 2] && cara[j - 2][i] === "1";
    if (enCara || (borde && az() < 0.55) || (!borde && !(j >= 2 && j <= 10) && az() < 0.5)) { g.fillStyle = "#101c40"; g.fillRect(Q.x + i * Q.p, Q.y + j * Q.p, Q.p, Q.p); }
  }
  const xd = Q.x + Q.n * Q.p + 16;
  linea("Si querés saber más, preguntale", 296, { tam: 12.5, x: xd });
  linea("al mate. Código de detención:", 313, { tam: 12.5, x: xd });
  imagenes.texto = t;

  // puntitos que giran
  const p = T.lienzo(44, 44), gp = T.g(p);
  for (let i = 0; i < 6; i++) { const [x, y] = T.pol(15, i * 42, 22, 22); T.disco(gp, x, y, 3.4 - i * 0.35); gp.fillStyle = `rgba(255,255,255,${1 - i * 0.14})`; gp.fill(); }
  imagenes.puntos = p;
  // banda de refresco que baja por la pantalla
  const b = T.lienzo(450, 60), gb = T.g(b);
  gb.fillStyle = T.lineal(gb, 0, 0, 0, 60, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.07)"], [1, "rgba(255,255,255,0)"]]); gb.fillRect(0, 0, 450, 60);
  imagenes.banda = b;
  // carita para el ambiente
  const a = T.lienzo(120, 130), ga = T.g(a);
  T.texto(ga, ":(", 14, 62, { fuente: "jost300", tam: 104, color: "#3f7fe0", alinear: "left" });
  imagenes.carita_amb = a;

  // ---------- la escena ----------
  const pl = T.xml.plantilla, hora = pl("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const codigos = ["DOMINGO_SE_TERMINA", "LUNES_OTRA_VEZ", "MARTES_SIN_GANAS", "MIERCOLES_ETERNO", "JUEVES_CASI_VIERNES", "VIERNES_AL_FIN", "SABADO_SIN_ALARMA"];
  const partes = [
    T.xml.imagen("azul", "azul"),
    T.xml.imagen("rojo", "rojo", { alpha: 0, extra: T.xml.transform("alpha", "[BATTERY_PERCENT] <= 15 ? 255 : 0") }),
    `<PartDraw name="noche" x="0" y="0" width="450" height="450" alpha="0"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#000418"/></Rectangle>${T.xml.transform("alpha", T.luz.noche(105))}</PartDraw>`,
    T.xml.cinta("banda", "banda", { x: 0, y: -60, w: 450, h: 60, dy: 510, ciclo: T.anim.ciclo(10) }),
    T.xml.imagen("texto", "texto"),
    T.xml.texto("hora", 178, 56, 220, 92, hora, { fuente: "fina", tam: 84, color: "#FFFFFF", alinear: "START" }),
    T.xml.texto("completado", X, 224, 230, 30, pl("Completado: %d %%", ["floor([SECONDS_IN_DAY] / 864)"]), { fuente: "normal", tam: 21, color: "#FFFFFF", alinear: "START" }),
    `<PartDraw name="cursor" x="${X + 196}" y="229" width="11" height="21"><Rectangle x="0" y="0" width="11" height="21"><Fill color="#FFFFFF"/></Rectangle>${T.xml.transform("alpha", MM_parpadeo(1))}</PartDraw>`,
    `<PartDraw name="avance" x="${X}" y="262" width="304" height="6"><RoundRectangle x="0" y="0" width="4" height="6" cornerRadiusX="3" cornerRadiusY="3"><Fill color="#FFFFFF"/>${T.xml.transform("width", "6 + [SECONDS_IN_DAY] / 86400 * 298")}</RoundRectangle></PartDraw>`,
    ...codigos.map((s, i) => T.xml.texto("codigo" + i, X + 81, 322, 250, 22, s, { fuente: "normal", tam: 15, color: "#FFFFFF", alinear: "START", alpha: 0, extra: T.xml.transform("alpha", `[DAY_OF_WEEK] == ${i + 1} ? 255 : 0`) })),
    T.xml.texto("causa", X + 81, 342, 250, 18, pl("Causa probable: %s, %d°", ["[WEATHER.CONDITION_NAME]", "[WEATHER.TEMPERATURE]"]), { fuente: "SYNC_TO_DEVICE", tam: 12, color: "#E6EEFF", alinear: "START", alpha: 0, extra: T.xml.transform("alpha", "[WEATHER.IS_AVAILABLE] ? 255 : 0") }),
    T.xml.texto("bateria", 125, 374, 200, 18, pl("Batería: %d %%  ·  Pasos: %d", ["[BATTERY_PERCENT]", "[STEP_COUNT]"]), { fuente: "normal", tam: 12.5, color: "#E6EEFF" }),
    T.xml.imagen("puntos", "puntos", { x: 203, y: 394, w: 44, h: 44, extra: T.xml.transform("angle", `floor(${T.anim.ciclo(2)} * 12) * 30`) }),
  ];
  const ambiente = [
    T.xml.imagen("carita_amb", "carita_amb", { x: 70, y: 150, w: 120, h: 130 }),
    T.xml.texto("hora_amb", 178, 168, 220, 92, hora, { fuente: "fina", tam: 84, color: "#8FB4F0", alinear: "START" }),
    T.xml.texto("completado_amb", 100, 290, 250, 26, pl("Completado: %d %%", ["floor([SECONDS_IN_DAY] / 864)"]), { fuente: "normal", tam: 17, color: "#5A78B0" }),
  ];
  return {
    ficha: { nombre: "Pantallazo", descripcion: "La pantalla azul de error, pero la que falló es tu jornada: carita triste, la hora bien grande, cuánto del día va completado y un código de detención distinto para cada día de la semana. El cursor parpadea, los puntitos giran, de noche baja el brillo y con la batería por morir se pone roja.", estilo: "Animada", acento: "#2A7AF0" },
    tipo: "DIGITAL", comentario: "Homenaje al formato de meme, con texto propio. Avance del día con [SECONDS_IN_DAY]; código por [DAY_OF_WEEK]; fondo rojo con batería baja; causa probable con el clima.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { fina: { archivo: "jost300.ttf", texto: "0123456789:" }, normal: { archivo: "inter500.ttf", texto: "0123456789:%·_ ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyzáéíóú" } },
  };
});
