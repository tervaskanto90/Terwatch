// Cargando el finde: un escritorio de computadora de los 90 con una ventana que "instala" el fin de semana. La barra
// avanza de verdad de lunes a viernes a las 18, los papeles vuelan de la semana al finde, el puntero se mueve con la
// muñeca y de noche todo pasa a tema oscuro.
T.cara("cargando", () => {
  const C = T.C, imagenes = {};
  const W = { x: 64, y: 120, w: 322, h: 222 };          // la ventana
  const B = { x: 84, y: 290, n: 20, paso: 14.1, h: 16 }; // la barra de avance

  // ---------- dibujo de píxeles ----------
  const COL = { k: "#16181a", w: "#ffffff", y: "#f2c12e", Y: "#ffe07a", r: "#e0402a", b: "#7a4a22", B: "#a8703a", s: "#b0b6bc", g: "#4a9a3a", a: "#2a6cf0", c: "#d8e2ee", n: "#6a7684", p: "#e8d6a8" };
  const pix = (g, x, y, s, filas, sombra = true) => {
    if (sombra) filas.forEach((f, j) => [...f].forEach((ch, i) => { if (ch !== ".") { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(x + i * s + s * 0.6, y + j * s + s * 0.6, s, s); } }));
    filas.forEach((f, j) => [...f].forEach((ch, i) => { if (ch !== ".") { g.fillStyle = COL[ch]; g.fillRect(x + i * s, y + j * s, s, s); } }));
  };
  const SPR = {
    carpeta: [".kkkk.......", "kYYYYkkkkkk.", "kyyyyyyyyyyk", "kyYYYYYYYYyk", "kyYwwwwwwYyk", "kyYwkwkwkYyk", "kyYwwwwwwYyk", "kyYYYYYYYYyk", "kyyyyyyyyyyk", ".kkkkkkkkkk."],
    sombrilla: ["....rrrr....", "..rrwwrrww..", ".rrwwrrwwrr.", "rrwwrrwwrrww", ".....bb.....", ".....bb.....", ".....bb.....", ".....bb.....", ".pppppppppp.", "pppppppppppp"],
    reloj: ["...kkkk...", "...kssk...", "..kkkkkk..", ".kwwwwwwk.", "kwwwkwwwwk", "kwwwkwwwwk", "kwwwkkkwwk", "kwwwwwwwwk", ".kwwwwwwk.", "..kkkkkk..", "...kssk...", "...kkkk..."],
    mate: ["......ss..", ".....ss...", "....ss....", "..gggsgg..", ".bbbbbbbb.", "bBBbbbbbbb", "bBbbbbbbbb", "bbbbbbbbbb", ".bbbbbbbb.", "..bbbbbb.."],
    luna: ["...yyyy...", "..yyyy....", ".yyyy.....", ".yyy......", ".yyy......", ".yyyy.....", "..yyyy..y.", "...yyyyyy.", "....yyyy.."],
    sol: ["..y..y..", "...yy...", "y.yyyy.y", "..yYYy..", "..yYYy..", "y.yyyy.y", "...yy...", "..y..y.."],
    lunita: ["..yyy...", ".yy.....", "yy......", "yy......", "yy......", ".yy...y.", "..yyyy..", "........"],
    nube: ["........", "...cc...", "..cccc..", ".cccccc.", "cccccccc", "nccccccn", "........", "........"],
    llueve: ["...cc...", "..cccc..", ".cccccc.", "nccccccn", "........", "a..a..a.", ".a..a..a", "........"],
    nieva: ["...cc...", "..cccc..", ".cccccc.", "nccccccn", "........", "w..w..w.", "..w..w..", ".w..w..w"],
    puntero: ["k.........", "kk........", "kwk.......", "kwwk......", "kwwwk.....", "kwwwwk....", "kwwwwwk...", "kwwwwwwk..", "kwwwwkkkk.", "kwkwwk....", "kk.kwwk...", "k..kwwk...", "....kk...."],
    arena: ["kkkkkkk", "kwwwwwk", ".kyyyk.", "..kyk..", "..kyk..", ".kwywk.", "kwyyywk", "kkkkkkk"],
  };

  // ---------- el escritorio, de día y de noche ----------
  const relieve = (g, x, y, w, h, p, hundido = false) => {
    g.fillStyle = hundido ? p.campo : p.cara; g.fillRect(x, y, w, h);
    const [a, b] = hundido ? [p.sombra, p.luz] : [p.luz, p.sombra];
    g.fillStyle = a; g.fillRect(x, y, w, 2); g.fillRect(x, y, 2, h);
    g.fillStyle = b; g.fillRect(x, y + h - 2, w, 2); g.fillRect(x + w - 2, y, 2, h);
    if (!hundido) { g.fillStyle = p.negro; g.fillRect(x - 1, y + h, w + 2, 1); g.fillRect(x + w, y - 1, 1, h + 2); }
  };
  const escritorio = (p) => {
    const c = T.lienzo(), g = T.g(c);
    g.save(); T.disco(g, C, C, 225); g.clip();
    g.fillStyle = T.lineal(g, 0, 0, 450, 450, [[0, p.fondo1], [1, p.fondo2]]); g.fillRect(0, 0, 450, 450);
    for (let y = 0; y < 450; y += 4) for (let x = (y / 4) % 2 ? 0 : 2; x < 450; x += 4) { g.fillStyle = p.trama; g.fillRect(x, y, 2, 2); }
    // íconos del escritorio
    [["reloj", "Mi reloj", 150, 3], ["mate", "Mate", 225, 3], ["luna", "Siesta", 300, 3]].forEach(([s, nombre, x, e]) => {
      const f = SPR[s]; pix(g, x - (f[0].length * e) / 2, 44 + (12 - f.length) * e, e, f);
      T.texto(g, nombre, x + 1, 94, { fuente: "silkscreen", tam: 8, color: "rgba(0,0,0,.6)" }); T.texto(g, nombre, x, 93, { fuente: "silkscreen", tam: 8, color: "#ffffff" });
    });
    // ventana
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(W.x + 6, W.y + 7, W.w, W.h);
    relieve(g, W.x, W.y, W.w, W.h, p);
    g.fillStyle = T.lineal(g, W.x, 0, W.x + W.w, 0, [[0, p.titulo[0]], [1, p.titulo[1]]]); g.fillRect(W.x + 4, W.y + 4, W.w - 8, 24);
    pix(g, W.x + 9, W.y + 8, 1.4, SPR.sombrilla, false);
    T.texto(g, "Cargando el finde...", W.x + 32, W.y + 16, { fuente: "vt323", tam: 21, color: "#ffffff", alinear: "left" });
    relieve(g, W.x + W.w - 26, W.y + 7, 19, 18, p);
    g.strokeStyle = p.texto; g.lineWidth = 2; g.beginPath(); g.moveTo(W.x + W.w - 21, W.y + 12); g.lineTo(W.x + W.w - 12, W.y + 20); g.moveTo(W.x + W.w - 12, W.y + 12); g.lineTo(W.x + W.w - 21, W.y + 20); g.stroke();
    // de la semana al finde
    pix(g, 88, 160, 3, SPR.carpeta); pix(g, 326, 160, 3, SPR.sombrilla);
    T.texto(g, "SEMANA", 106, 200, { fuente: "silkscreen", tam: 8, color: p.texto }); T.texto(g, "FINDE", 344, 200, { fuente: "silkscreen", tam: 8, color: p.texto });
    // campo de la barra
    relieve(g, B.x - 4, B.y - 4, B.n * B.paso + 6, B.h + 8, p, true);
    // botón
    relieve(g, 181, 316, 88, 20, p); T.texto(g, "Cancelar", 225, 325.5, { fuente: "vt323", tam: 18, color: p.texto });
    g.strokeStyle = p.sombra; g.setLineDash([1, 2]); g.lineWidth = 1; g.strokeRect(185.5, 319.5, 79, 13); g.setLineDash([]);
    // barra de tareas
    g.fillStyle = p.cara; g.fillRect(0, 366, 450, 84); g.fillStyle = p.luz; g.fillRect(0, 366, 450, 2);
    relieve(g, 92, 373, 70, 24, p); pix(g, 98, 377, 2, SPR.sol, false); T.texto(g, "Menú", 120, 384.5, { fuente: "vt323", tam: 20, color: p.texto, alinear: "left" });
    relieve(g, 274, 373, 86, 24, p, true); g.fillStyle = p.cara; g.fillRect(276, 375, 82, 20);
    g.restore();
    return c;
  };
  const DIA = { fondo1: "#16a09c", fondo2: "#0a6a70", trama: "rgba(255,255,255,.05)", cara: "#c6c9cc", luz: "#ffffff", sombra: "#7c8086", negro: "#16181a", campo: "#ffffff", titulo: ["#0b2a7a", "#4a8ad0"], texto: "#101214" };
  const NOCHE = { fondo1: "#16263c", fondo2: "#070f1a", trama: "rgba(120,160,255,.05)", cara: "#343a42", luz: "#5c6672", sombra: "#181b20", negro: "#000000", campo: "#14171b", titulo: ["#3a1a6e", "#8a4ad0"], texto: "#e8ecf0" };
  imagenes.dia = escritorio(DIA);
  imagenes.noche = escritorio(NOCHE);

  // ---------- papeles que vuelan (cuadro a cuadro) ----------
  const NP = 6, P = { x: 122, y: 150, w: 206, h: 50 };
  for (let k = 0; k < NP; k++) {
    const c = T.lienzo(P.w, P.h), g = T.g(c);
    for (const fase of [0, 0.5]) {
      const f = ((k + 0.5) / NP + fase) % 1, x = 6 + f * (P.w - 34), y = 27 - Math.sin(f * Math.PI) * 24, giro = Math.floor(f * 4) % 4;
      const hoja = [["kkkkkk.", "kwwwwkk", "kwkkwwk", "kwwwwwk", "kwkkkwk", "kwwwwwk", "kkkkkkk"], ["kkkkkkk", "kwwwwwk", "kwkwkwk", "kwkwkwk", "kwwwwwk", "kkkkkk."], ["kkkkkkk", "kwwwwwk", "kwkkkwk", "kwwwwwk", "kwwkkwk", "kkwwwwk", ".kkkkkk"], [".kkkkkk", "kwwwwwk", "kwkwkwk", "kwkwkwk", "kwwwwwk", "kkkkkkk"]][giro];
      g.globalAlpha = Math.min(1, Math.sin(f * Math.PI) * 3);
      pix(g, Math.round(x), Math.round(y), 3, hoja);
    }
    imagenes["papel" + k] = c;
  }
  // íconos de la bandeja y puntero
  const icono = (s, e = 2) => { const f = SPR[s], c = T.lienzo(f[0].length * e + 2, f.length * e + 2); pix(T.g(c), 0, 0, e, f, e > 2); return c; };
  for (const s of ["sol", "lunita", "nube", "llueve", "nieva"]) imagenes["t_" + s] = icono(s);
  const pu = T.lienzo(46, 44), gpu = T.g(pu); pix(gpu, 0, 0, 2.6, SPR.puntero); pix(gpu, 24, 18, 2.6, SPR.arena);
  imagenes.puntero = pu;
  // ambiente: la barra en contorno
  const am = T.lienzo(290, 26), ga = T.g(am);
  ga.strokeStyle = "#5a6a7a"; ga.lineWidth = 1.5; ga.strokeRect(1, 1, 288, 24);
  imagenes.campo_amb = am;

  // ---------- la escena ----------
  const finde = "([DAY_OF_WEEK] == 1 || [DAY_OF_WEEK] == 7 || ([DAY_OF_WEEK] == 6 && [HOUR_0_23] >= 18))";
  const horas = "(([DAY_OF_WEEK] - 2) * 24 + [HOUR_0_23_MINUTE])";             // desde el lunes a las 0
  const avance = `(${finde} ? 1 : clamp(${horas} / 114, 0, 1))`;                 // 114 h hasta el viernes a las 18
  const falta = `(114 - ${horas})`;
  const OSCURO = "([HOUR_0_23] >= 20 || [HOUR_0_23] < 7)";   // el tema cambia de golpe, como al tocar un botón
  const pl = T.xml.plantilla, hora = pl("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const tramos = (prefijo, x0, y0, color, parpadea) => Array.from({ length: B.n }, (_, k) =>
    `<PartDraw name="${prefijo}${k}" x="${Math.round(x0 + k * B.paso)}" y="${y0}" width="12" height="${B.h}" alpha="0"><Rectangle x="0" y="0" width="12" height="${B.h}"><Fill color="${color}"/></Rectangle>${
      T.xml.transform("alpha", `${avance} * ${B.n} >= ${k + 1} ? 255 : ` + (parpadea ? `(${avance} * ${B.n} >= ${k} ? (${MM_parpadeo(1)}) : 0)` : "0"))}</PartDraw>`);
  // Lo que se escribe en vivo va dos veces: con tinta oscura (de día) y clara (de noche).
  const vivos = (suf, tinta, tenue) => [
    T.xml.texto("hora" + suf, 105, 196, 240, 70, hora, { fuente: "pantalla", tam: 84, color: tinta }),
    T.xml.texto("falta" + suf, W.x + 10, 264, W.w - 20, 22, pl("Tiempo restante: %d d %d h (%d %%)", [`floor(${falta} / 24)`, `floor(${falta}) % 24`, `floor(${avance} * 100)`]), { fuente: "pantalla", tam: 20, color: tinta, alpha: 0,
      extra: T.xml.transform("alpha", `${finde} ? 0 : 255`) }),
    T.xml.texto("listo" + suf, W.x + 10, 264, W.w - 20, 22, "Finde instalado correctamente", { fuente: "pantalla", tam: 20, color: tinta, alpha: 0, extra: T.xml.transform("alpha", `${finde} ? 255 : 0`) }),
    T.xml.texto("grados" + suf, 302, 375, 52, 20, pl("%d°", ["[WEATHER.TEMPERATURE]"]), { fuente: "pantalla", tam: 20, color: tinta, alpha: 0, extra: T.xml.transform("alpha", "[WEATHER.IS_AVAILABLE] ? 255 : 0") }),
    T.xml.texto("fecha" + suf, 125, 404, 200, 22, pl("%s %d · bat. %d %%", ["[DAY_OF_WEEK_S]", "[DAY]", "[BATTERY_PERCENT]"]), { fuente: "pantalla", tam: 19, color: tenue }),
  ];
  const cubierto = T.clima.es(T.clima.NUBLADO, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA);
  const bandeja = (nombre, recurso, extra) => T.xml.imagen(nombre, "t_" + recurso, { x: 280, y: 376, w: 18, h: 18, alpha: 0, extra });
  const partes = [
    T.xml.imagen("dia", "dia"),
    T.xml.imagen("noche", "noche", { alpha: 0, extra: T.xml.transform("alpha", `${OSCURO} ? 255 : 0`) }),
    ...T.xml.cuadros("papel", "papel", NP, P.x, P.y, P.w, P.h, 6),
    ...tramos("tramo", B.x, B.y, "#2A6CF0", true),
    T.xml.grupo("tinta_dia", vivos("_d", "#101214", "#30363c"), { extra: T.xml.transform("alpha", `${OSCURO} ? 0 : 255`) }),
    T.xml.grupo("tinta_noche", vivos("_n", "#E8ECF0", "#AEB8C2"), { alpha: 0, extra: T.xml.transform("alpha", `${OSCURO} ? 255 : 0`) }),
    bandeja("t_sol", "sol", T.xml.transform("alpha", `${cubierto} ? 0 : (${OSCURO} ? 0 : 255)`)),
    bandeja("t_luna", "lunita", T.xml.transform("alpha", `${cubierto} ? 0 : (${OSCURO} ? 255 : 0)`)),
    bandeja("t_nube", "nube", T.xml.transform("alpha", T.clima.alfa([T.clima.NUBLADO, T.clima.NIEBLA]))),
    bandeja("t_llueve", "llueve", T.xml.transform("alpha", T.clima.alfa([T.clima.LLUVIA, T.clima.TORMENTA]))),
    bandeja("t_nieva", "nieva", T.xml.transform("alpha", T.clima.alfa([T.clima.NIEVE]))),
    T.xml.imagen("puntero", "puntero", { x: 318, y: 312, w: 46, h: 44, extra: T.xml.gyro(0.7, 0.5) }),
  ];
  const ambiente = [
    T.xml.texto("hora_amb", 105, 150, 240, 70, hora, { fuente: "pantalla", tam: 84, color: "#B8C4D0" }),
    T.xml.imagen("campo_amb", "campo_amb", { x: 80, y: 250, w: 290, h: 26 }),
    ...tramos("tramo_amb", 85, 255, "#3A5FA8", false),
    T.xml.texto("rotulo_amb", 100, 286, 250, 24, "Cargando el finde...", { fuente: "pantalla", tam: 20, color: "#6A7A8A" }),
  ];
  return {
    ficha: { nombre: "Cargando el finde", descripcion: "Un escritorio de computadora de los 90 con una ventana que instala el fin de semana: la barra avanza de verdad de lunes a viernes a las 18 y dice cuánto falta. Los papeles vuelan de la semana al finde, el puntero se mueve con la muñeca, la bandeja muestra el clima y de noche todo pasa a tema oscuro.", estilo: "Animada", acento: "#16A09C" },
    tipo: "DIGITAL", comentario: "Homenaje al formato de meme, con dibujo de píxeles propio. Avance de la semana con [DAY_OF_WEEK] y la hora; papeles cuadro a cuadro; tema oscuro por la hora; clima en la bandeja; puntero con Gyro.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { pantalla: { archivo: "vt323.ttf", texto: "0123456789:%°.·() abcdefghijklmnñopqrstuvwxyzáéíóúABCDEFGHIJKLMNÑOPQRSTUVWXYZ" } },
  };
});
