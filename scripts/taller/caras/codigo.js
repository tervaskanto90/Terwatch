// Código: lluvia de signos verdes que caen en columnas, en tres planos de profundidad que se corren al inclinar la
// muñeca. La hora, en cifras de terminal con resplandor, sobre un halo oscuro. Con poca batería la lluvia se pone ámbar;
// si llueve de verdad, cae más código. Dibujo propio: signos inventados y letras de terminal espejadas.
T.cara("codigo", () => {
  const C = T.C, imagenes = {};
  const SIMB = "0123456789ZXTYWVUKHECA:=*+<>|-".split("");
  // Un signo centrado en (x, y) de tamaño t: letra de terminal espejada o trazos inventados sobre una grilla de 3 × 3.
  const glifo = (g, az, x, y, t, color) => {
    g.save(); g.translate(x, y);
    if (az() < 0.5) {
      g.scale(-1, 1); g.font = `${t * 1.22}px "vt323"`; g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(SIMB[Math.floor(az() * SIMB.length)], 0, t * 0.04);
    } else {
      g.strokeStyle = color; g.lineWidth = Math.max(1, t * 0.1); g.lineCap = "square"; g.lineJoin = "miter";
      const u = t * 0.27, n = 2 + Math.floor(az() * 3);
      for (let i = 0; i < n; i++) {
        const a = Math.floor(az() * 3) - 1, b = Math.floor(az() * 3) - 1, modo = az();
        g.beginPath();
        if (modo < 0.42) { g.moveTo(-u, b * u * 1.2); g.lineTo(u, b * u * 1.2); }
        else if (modo < 0.8) { g.moveTo(a * u, -u * 1.2); g.lineTo(a * u, u * 1.2); }
        else { g.moveTo(a * u, -u * 1.2); g.lineTo((a || 1) * -u, b * u * 1.2); }
        g.stroke();
      }
    }
    g.restore();
  };
  // Tira de columnas: se repite cada "tile" píxeles en vertical. Cada gota tiene la cabeza clara abajo y la cola que se apaga.
  const tira = (t, tile, dens, semilla, rgb, alfa, cabeza, brillo) => {
    const cols = Math.floor(450 / t), H = 450 + tile, c = T.lienzo(450, H), g = T.g(c), az = T.azar(semilla), filas = tile / t;
    for (let k = 0; k < cols; k++) {
      if (az() > dens) continue;
      const x = k * t + t / 2 + (450 - cols * t) / 2, gotas = 1 + (az() < 0.4 ? 1 : 0), f0 = Math.floor(az() * filas);
      for (let d = 0; d < gotas; d++) {
        const f = f0 + Math.round((d * filas) / 2), largo = Math.min(Math.floor(filas / gotas) - 3, 6 + Math.floor(az() * 13));
        for (let j = largo - 1; j >= 0; j--) {
          const fila = ((f - j) % filas + filas) % filas, a = j === 0 ? 1 : alfa * Math.pow(1 - j / largo, 1.25) * (0.75 + 0.25 * az());
          for (const o of [0, tile, 2 * tile]) {
            const y = fila * t + t / 2 + o; if (y > H + t) continue;
            g.save();
            if (j === 0) { g.shadowColor = `rgba(${rgb},.95)`; g.shadowBlur = brillo; }
            glifo(g, T.azar(semilla * 7919 + k * 131 + fila), x, y, t, j === 0 ? cabeza : j === 1 ? `rgba(${rgb},${Math.min(1, a * 1.5)})` : `rgba(${rgb},${a})`);
            g.restore();
          }
        }
      }
    }
    return c;
  };
  const VERDE = "40,255,110", AMBAR = "255,150,40";
  imagenes.lejos = tira(9, 360, 0.62, 11, "30,215,95", 0.62, "rgba(150,255,190,.9)", 3);
  imagenes.medio = tira(12, 360, 0.55, 23, VERDE, 0.85, "#d6ffe2", 6);
  imagenes.cerca = tira(16, 352, 0.5, 37, "70,255,130", 1, "#f4fff6", 10);
  imagenes.medio_b = tira(12, 360, 0.5, 23, AMBAR, 0.85, "#ffe2b8", 6);
  imagenes.cerca_b = tira(16, 352, 0.45, 37, "255,100,45", 1, "#fff0e0", 10);

  // ---------- fondo: negro verdoso (a media resolución: es un degradé) ----------
  const f = T.lienzo(225, 225), g = T.g(f);
  g.fillStyle = T.radial(g, 112, 128, 130, [[0, "#052612"], [0.5, "#021208"], [1, "#000301"]]); g.fillRect(0, 0, 225, 225);
  imagenes.fondo = f;

  // ---------- halo oscuro detrás de la hora y los renglones (a media resolución) ----------
  const h = T.lienzo(225, 225), gh = T.g(h);
  gh.filter = "blur(9px)"; gh.fillStyle = "rgba(0,7,3,.93)"; T.caja(gh, 39, 56, 147, 126, 18); gh.fill(); T.caja(gh, 46, 62, 133, 114, 14); gh.fill(); gh.filter = "none";
  imagenes.halo = h;
  // marco fino de "ventana de terminal"
  const m = T.lienzo(300, 150), gm = T.g(m);
  gm.strokeStyle = "rgba(60,255,130,.3)"; gm.lineWidth = 1;
  gm.beginPath(); gm.moveTo(12, 4.5); gm.lineTo(288, 4.5); gm.moveTo(12, 144.5); gm.lineTo(288, 144.5); gm.stroke();
  gm.fillStyle = "rgba(90,255,150,.7)"; for (const [x, y] of [[12, 4], [288, 4], [12, 144], [288, 144]]) gm.fillRect(x - 2, y - 2, 4, 4);
  imagenes.marco = m;

  // ---------- vidrio del monitor: líneas de barrido (nítidas) y, aparte, viñeta y reflejo (a media resolución) ----------
  const b = T.lienzo(), gb = T.g(b);
  gb.fillStyle = "rgba(0,0,0,.16)"; for (let y = 0; y < 450; y += 3) gb.fillRect(0, y, 450, 1);
  imagenes.barrido = b;
  const v = T.lienzo(225, 225), gv = T.g(v);
  gv.fillStyle = T.radial(gv, 112.5, 112.5, 112.5, [[0, "rgba(0,0,0,0)"], [0.8, "rgba(0,0,0,0)"], [0.95, "rgba(0,0,0,.5)"], [1, "rgba(0,0,0,.9)"]]); gv.fillRect(0, 0, 225, 225);
  gv.fillStyle = T.lineal(gv, 20, 0, 150, 225, [[0, "rgba(190,255,215,.10)"], [0.24, "rgba(190,255,215,.03)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); gv.fillRect(0, 0, 225, 225);
  imagenes.vidrio = v;

  // ---------- escena ----------
  const X = T.xml, baja = "[BATTERY_PERCENT] < 20";
  const paso = (tile, t, periodo, fase = 0) => `${-tile} + floor(${T.anim.ciclo(periodo, fase)} * ${tile / t}) * ${t}`;   // cae de a un renglón
  const capa = (nombre, recurso, tile, t, periodo, alfa, { x = 0, fase = 0 } = {}) =>
    X.imagen(nombre, recurso, { x, y: -tile, w: 450, h: 450 + tile, extra: X.transform("y", paso(tile, t, periodo, fase)) + X.transform("alpha", alfa) });
  const verde = (a) => `${baja} ? 0 : ${a}`, ambar = (a) => `${baja} ? ${a} : 0`;
  const lluvia = T.clima.es(T.clima.LLUVIA, T.clima.TORMENTA);
  const partes = [
    X.imagen("fondo", "fondo"),
    X.grupo("plano_lejos", [capa("lejos", "lejos", 360, 9, 20, verde(255))], { extra: X.gyro(0.08) }),
    X.grupo("plano_medio", [capa("medio", "medio", 360, 12, 10, verde(255)), capa("medio_b", "medio_b", 360, 12, 10, ambar(255)),
      // con lluvia de verdad cae más código: la misma tira, corrida media columna y más rápida
      capa("medio_ll", "medio", 360, 12, 6, `${lluvia} ? (${baja} ? 0 : 200) : 0`, { x: 6, fase: 0.37 })], { extra: X.gyro(0.2) }),
    X.grupo("plano_cerca", [capa("cerca", "cerca", 352, 16, 5, verde(255)), capa("cerca_b", "cerca_b", 352, 16, 5, ambar(255)),
      capa("cerca_ll", "cerca", 352, 16, 3, `${lluvia} ? (${baja} ? 0 : 170) : 0`, { x: 8, fase: 0.61 })], { extra: X.gyro(0.4) }),
    T.luz.capaNoche("noche", [`<PartDraw name="velo" x="0" y="0" width="450" height="450"><Rectangle x="0" y="0" width="450" height="450"><Fill color="#000000"/></Rectangle></PartDraw>`], 80),
    X.imagen("halo", "halo"), X.imagen("marco", "marco", { x: 75, y: 142, w: 300, h: 150 }),
  ];
  const brillo = (s, color) => `<OutGlow color="${color}" radius="9">${s}</OutGlow>`;
  const doble = (nombre, x, y, w, hh, contenido, tam, o = {}) => {   // verde normal, ámbar con poca batería
    partes.push(X.texto(nombre, x, y, w, hh, o.glow ? brillo(contenido, "#D000FF66") : contenido, { fuente: "terminal", tam, color: o.color || "#B9FFCB", ...o.mas, extra: X.transform("alpha", verde(o.alfa || 255)) }));
    partes.push(X.texto(nombre + "_b", x, y, w, hh, o.glow ? brillo(contenido, "#D0FF6A00") : contenido, { fuente: "terminal", tam, color: o.colorB || "#FFD9A6", alpha: 0, ...o.mas, extra: X.transform("alpha", ambar(o.alfa || 255)) }));
  };
  doble("fecha", 95, 119, 260, 26, X.plantilla("> %s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), 24, { color: "#5DF58C", colorB: "#FFB35C" });
  doble("hora", 65, 150, 320, 132, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), 138, { glow: true });
  doble("datos", 85, 291, 280, 24, X.plantilla("BAT %d%%  PASOS %d", ["[BATTERY_PERCENT]", "[STEP_COUNT]"]), 22, { color: "#5DF58C", colorB: "#FFB35C" });
  doble("clima", 105, 315, 240, 22, X.plantilla("%d° %s", ["[WEATHER.TEMPERATURE]", "[WEATHER.CONDITION_NAME]"], true), 20, { color: "#3FCB6E", colorB: "#E0913F", alfa: "([WEATHER.IS_AVAILABLE] == 1 ? 255 : 0)" });
  // cursor que parpadea
  partes.push(X.texto("cursor_p", 200, 338, 22, 22, "&gt;", { fuente: "terminal", tam: 22, color: "#5DF58C" }));
  partes.push(`<PartDraw name="cursor" x="222" y="341" width="11" height="17" alpha="255"><Rectangle x="0" y="0" width="11" height="17"><Fill color="#8CFFB0"/></Rectangle>${X.transform("alpha", "floor([SECOND_MILLISECOND] * 2) % 2 * 255")}</PartDraw>`);
  partes.push(X.imagen("barrido", "barrido"), X.imagen("vidrio", "vidrio", { extra: X.gyro(-0.12) }));
  partes.push(`<PartDraw name="aro" x="0" y="0" width="450" height="450"><Ellipse x="1" y="1" width="448" height="448"><Stroke color="#5A3CC878" thickness="2"/></Ellipse></PartDraw>`);

  const ambiente = [
    X.texto("hora_amb", 65, 150, 320, 132, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "terminal", tam: 138, color: "#3FBF68" }),
    X.texto("fecha_amb", 95, 119, 260, 26, X.plantilla("> %s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), { fuente: "terminal", tam: 24, color: "#2A8048" }),
  ];
  const LETRAS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜabcdefghijklmnñopqrstuvwxyzáéíóúü0123456789:>%°.,- ";
  return {
    ficha: { nombre: "Código", descripcion: "Lluvia de signos verdes que caen en tres planos de profundidad y se corren al inclinar la muñeca, con la hora en cifras de terminal. De noche se atenúa, si llueve cae más código y con poca batería todo se pone ámbar.", estilo: "Animada", acento: "#40FF6E" },
    tipo: "DIGITAL", comentario: "Lluvia de código: tiras de signos que bajan de a un renglón (Transform en y con [SECOND_MILLISECOND]), paralaje con Gyro, clima y batería por alpha. Tipografía VT323 (OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { terminal: { archivo: "vt323.ttf", texto: LETRAS } },
  };
});
