// Aventura: un juego de plataformas de píxeles que no existe. Un hornero corre sin parar por la pampa: el suelo,
// los pastos, las lomas, las sierras y las nubes pasan a distinta velocidad; salta a buscar monedas que giran.
// El cielo cambia con la hora (sol que cruza, atardecer, noche con luna y estrellas) y llueve o nieva cuando afuera
// llueve o nieva. Arriba, el marcador: la hora, los pasos y la pila (batería).
T.cara("aventura", () => {
  const C = T.C, imagenes = {}, E = 4;           // E: tamaño del píxel
  const SUELO = 340, PERIODO = 448;              // las capas de fondo se repiten cada 448 px (112 píxeles lógicos)
  const lz = (w, h) => { const c = T.lienzo(w, h), g = T.g(c); g.imageSmoothingEnabled = false; return [c, g]; };
  const px = (g, x, y, w, h, color) => { g.fillStyle = color; g.fillRect(x * E, y * E, w * E, h * E); };
  const bandas = (colores, alto = 450) => {
    const [c, g] = lz(450, 450), n = colores.length, h = Math.ceil(alto / n / E) * E;
    colores.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, i * h, 450, i === n - 1 ? 450 : h); });
    // trama entre banda y banda
    for (let i = 1; i < n; i++) { g.fillStyle = colores[i]; for (let x = 0; x < 450; x += 2 * E) g.fillRect(x + ((i % 2) * E), i * h - E, E, E); }
    return c;
  };
  // ---------- cielos ----------
  imagenes.cielo = bandas(["#2f8fe0", "#3c9ae6", "#4aa6ea", "#5cb2ee", "#70bef2", "#86caf4", "#9cd6f6", "#b4e2f8", "#c8ecfa", "#d8f2fb"], 344);
  imagenes.ocaso = bandas(["#3b2a78", "#55308a", "#7a3a94", "#a4468f", "#cc5a80", "#ea7868", "#f79a58", "#fdb955", "#ffd46a", "#ffe690"], 344);
  { const c = bandas(["#070a22", "#090d2a", "#0b1032", "#0e143b", "#111a46", "#152152", "#1a295e", "#1f316a", "#253a76", "#2b4382"], 344);
    imagenes.noche = c; }
  const az = T.azar(77);
  { const [c, g] = lz(450, 340); for (let i = 0; i < 70; i++) { const x = Math.floor(az() * 112), y = Math.floor(az() * 78), t = az(); px(g, x, y, 1, 1, t < 0.2 ? "#ffe9a8" : t < 0.5 ? "#ffffff" : "#9fb4ff"); } imagenes.estrellas = c; }
  { const [c, g] = lz(450, 340); for (let i = 0; i < 16; i++) { const x = 2 + Math.floor(az() * 108), y = 2 + Math.floor(az() * 70); px(g, x, y, 1, 1, "#ffffff"); px(g, x - 1, y, 3, 1, "rgba(255,255,255,.55)"); px(g, x, y - 1, 1, 3, "rgba(255,255,255,.55)"); } imagenes.destellos = c; }
  // ---------- sol y luna ----------
  const pinta = (filas, pal) => RT_sprite(filas, pal, E);
  imagenes.sol = pinta(["....N..N....", ".N........N.", "...NNNNNN...", "..NAAAAAAN..", "N.NAABBAAN.N", "..NABBBBAN..", "..NABBBBAN..", "N.NAABBAAN.N", "..NAAAAAAN..", "...NNNNNN...", ".N........N.", "....N..N...."],
    { N: "#f08a1c", A: "#ffd23f", B: "#fff3a8" });
  imagenes.luna = pinta(["...GGGG...", "..GWWWWG..", ".GWWWSWWG.", "GWWSWWWWWG", "GWWWWWWSWG", "GWWWWWWWWG", "GWSWWWWWWG", ".GWWWWSWG.", "..GWWWWG..", "...GGGG..."], { G: "#8f9cc4", W: "#eef2ff", S: "#c3cdea" });
  // ---------- nubes, sierras y lomas (se repiten cada 112 píxeles lógicos) ----------
  const tira = (alto, dibujar) => { const [c, g] = lz(900, alto); for (const o of [0, 112, 224]) dibujar(g, o); return c; };
  const nube = (g, x, y, w, claro = "#ffffff", sombra = "#cfe6f7") => {
    px(g, x + 2, y, w - 5, 1, claro); px(g, x + 1, y + 1, w - 2, 1, claro); px(g, x, y + 2, w, 2, claro);
    px(g, x + Math.floor(w / 3), y - 1, Math.floor(w / 3), 1, claro); px(g, x + 1, y + 4, w - 2, 1, sombra); px(g, x + 3, y + 3, w - 6, 1, sombra);
  };
  imagenes.nubes = tira(120, (g, o) => { nube(g, o + 6, 4, 22); nube(g, o + 44, 16, 15); nube(g, o + 74, 7, 26); nube(g, o + 20, 23, 12); });
  imagenes.nubarrones = tira(140, (g, o) => { nube(g, o + 0, 3, 34, "#c9d0db", "#9aa4b5"); nube(g, o + 40, 10, 30, "#d6dbe4", "#a5aebd"); nube(g, o + 76, 2, 34, "#bfc7d4", "#929cad"); nube(g, o + 22, 20, 26, "#cfd5df", "#a0a9b9"); nube(g, o + 62, 24, 30, "#c4cbd7", "#959fb0"); });
  const perfil = (alto, fn, colores) => tira(alto * E, (g, o) => {
    for (let x = 0; x < 112; x++) {
      const h = Math.round(fn(x));
      px(g, o + x, alto - h, 1, h, colores[0]); px(g, o + x, alto - h, 1, 1, colores[1]);
      if (colores[2] && (x + h) % 3 === 0) px(g, o + x, alto - h + 2 + (x % 4), 1, 1, colores[2]);
      if (colores[3]) { const n = Math.max(0, Math.min(5, h - colores[4])); if (n) px(g, o + x, alto - h, 1, n, colores[3]); }
    }
  });
  const S = (k, f = 0) => (x) => Math.abs(Math.sin((Math.PI * k * x) / 112 + f));
  imagenes.sierras = perfil(46, (x) => 12 + 22 * S(2, 0.4)(x) + 9 * S(5, 1.1)(x) + 3 * S(11)(x), ["#6f86c9", "#8da2dd", "#5f76b8", "#eef3ff", 34]);
  imagenes.lomas = perfil(30, (x) => 9 + 9 * (0.5 + 0.5 * Math.sin((2 * Math.PI * 2 * x) / 112 + 1)) + 6 * (0.5 + 0.5 * Math.sin((2 * Math.PI * 3 * x) / 112 + 4)), ["#3f9a58", "#74c66a", "#2f8048"]);
  // ---------- suelo: pasto y ladrillos de tierra (baldosa de 16 píxeles lógicos) ----------
  { const [c, g] = lz(516, 112);
    for (let o = 0; o < 129; o += 16) {
      px(g, o, 0, 16, 2, "#6fd23f"); px(g, o, 2, 16, 1, "#3f9e2a"); px(g, o, 3, 16, 25, "#b5703a");
      for (const [x, y] of [[1, 0], [5, 0], [9, 0], [13, 0]]) px(g, o + x, y, 1, 1, "#a8ee6a");
      for (const x of [3, 4, 10, 11, 15]) px(g, o + x, 3, 1, 1, "#3f9e2a");
      for (let fila = 0; fila < 4; fila++) {
        const y = 4 + fila * 6; px(g, o, y + 5, 16, 1, "#7a4420");
        for (const x of fila % 2 ? [3, 11] : [7, 15]) px(g, o + x, y, 1, 5, "#7a4420");
        for (const x of fila % 2 ? [4, 12] : [0, 8]) px(g, o + x, y, 6, 1, "#cf8a52");
        px(g, o + (fila * 5 + 2) % 14, y + 3, 1, 1, "#8f5429");
      }
    }
    imagenes.suelo = c; }
  // ---------- mundo: plataformas, pastos, flores y un cartel (se repite cada 960 px = 240 lógicos) ----------
  const ANCHO_MUNDO = 240, Y0 = 35;   // la tira empieza en el píxel lógico 35 (y = 140)
  { const [c, g] = lz(1412, 200);
    const bloque = (x, y) => { px(g, x, y, 8, 8, "#7a4420"); px(g, x, y, 7, 7, "#e0984c"); px(g, x + 1, y + 1, 6, 6, "#c87a34"); px(g, x + 1, y + 1, 5, 1, "#f2bc78"); px(g, x + 1, y + 1, 1, 5, "#f2bc78"); px(g, x + 3, y + 3, 2, 2, "#7a4420"); };
    const mata = (x, y) => { px(g, x + 2, y - 5, 8, 5, "#2f8a3a"); px(g, x, y - 3, 12, 3, "#2f8a3a"); px(g, x + 3, y - 6, 3, 1, "#2f8a3a"); px(g, x + 7, y - 6, 3, 1, "#2f8a3a"); px(g, x + 3, y - 5, 3, 2, "#62c452"); px(g, x + 8, y - 4, 2, 1, "#62c452"); px(g, x + 1, y - 2, 2, 1, "#62c452"); };
    const flor = (x, y, col) => { px(g, x + 1, y - 4, 1, 4, "#2f8a3a"); px(g, x, y - 6, 3, 1, col); px(g, x + 1, y - 7, 1, 3, col); px(g, x + 1, y - 6, 1, 1, "#ffe27a"); };
    const cartel = (x, y) => { px(g, x + 4, y - 10, 2, 10, "#7a4420"); px(g, x, y - 15, 11, 6, "#7a4420"); px(g, x + 1, y - 14, 9, 4, "#e8b871"); px(g, x + 3, y - 12, 4, 1, "#7a4420"); px(g, x + 6, y - 13, 1, 3, "#7a4420"); px(g, x + 7, y - 12, 1, 1, "#7a4420"); };
    const piso = SUELO / E - Y0;
    for (const o of [0, ANCHO_MUNDO]) {
      for (const x of [88, 96, 104]) bloque(o + x, 6);
      for (const x of [176, 184]) bloque(o + x, 14);
      bloque(o + 30, 10);
      mata(o + 12, piso); mata(o + 150, piso); mata(o + 205, piso);
      flor(o + 38, piso, "#ff5a7a"); flor(o + 44, piso, "#ffffff"); flor(o + 120, piso, "#ffd23f"); flor(o + 228, piso, "#ff5a7a");
      cartel(o + 170, piso);
    }
    imagenes.mundo = c; }
  // monedas: tres donde cae cada salto (el héroe llega arriba a los 1,25 / 6,25 / 11,25 s de cada vuelta de 15 s)
  const HEROE_X = 150, VEL = 64;
  const MONEDA = [["..NNNN..", ".NAAAAN.", "NAABBAAN", "NAABAAAN", "NAABAAAN", "NAABBAAN", ".NAAAAN.", "..NNNN.."], ["...NN...", "..NAAN..", ".NAABAN.", ".NAABAN.", ".NAABAN.", ".NAABAN.", "..NAAN..", "...NN..."],
    ["...NN...", "...NA...", "...NA...", "...NA...", "...NA...", "...NA...", "...NA...", "...NN..."], ["...NN...", "..NAAN..", ".NABAAN.", ".NABAAN.", ".NABAAN.", ".NABAAN.", "..NAAN..", "...NN..."]];
  MONEDA.forEach((filas, k) => {
    const [c, g] = lz(1412, 32);
    for (const o of [0, 960]) for (const t of [1.25, 6.25, 11.25]) for (const d of [-44, 0, 44]) {
      const x = Math.round((HEROE_X + 32 + VEL * t + d - 16) / E) * E + o;
      if (x < 1412) RT_px(g, filas, { N: "#b86a00", A: "#ffd23f", B: "#fff3a8" }, x, 0, E);
    }
    imagenes[`monedas${k}`] = c;
  });
  // ---------- el héroe: un hornero que corre ----------
  const CUERPO = ["................", ".......DDDD.....", "......DBBBBD....", ".....DBBBWKBD...", ".....DBBBBBBOOO.", ".....DBBBBBBOO..", "..D.DBBBBBBBD...", ".DBDBBBCCCCBD...", ".DBBBBCCCCCCD...", "..DBBBCCCCCCD...", "...DBBBCCCCD....", "....DDBBBDD....."];
  const ALA = [[".DBDBBBCCCCBD...", ".DBBDDDCCCCCD...", "..DBBBDCCCCCD..."], [".DBDBBBCCCCBD...", ".DBBBBCCCCCCD...", "..DDDDCCCCCCD..."]];
  const PATAS = [[".....L....L.....", "....L......L....", "...LL......LL..."], ["......L..L......", "......L.LL......", ".....LL........."], ["......L...L.....", ".....L.....L....", "....LL.....LL..."], [".......LL.......", "......L.L.......", "......LL........"]];
  const palHeroe = { D: "#4a2410", B: "#a55a28", C: "#f2d7a0", O: "#f08a1c", K: "#1a1208", W: "#ffffff", L: "#e07a2b" };
  for (let k = 0; k < 4; k++) {
    const alto = k % 2, cuerpo = [...CUERPO]; cuerpo.splice(7, 3, ...ALA[alto]);
    imagenes[`heroe${k}`] = pinta(alto ? [...cuerpo, ...PATAS[k], "................"].slice(0, 16) : ["................", ...cuerpo, ...PATAS[k]].slice(0, 16), palHeroe);
  }
  // ---------- lluvia y nieve de píxeles ----------
  { const [c, g] = lz(564, 900); const r = T.azar(5);
    for (let i = 0; i < 46; i++) { const x = Math.floor(r() * 56) * 2, y = Math.floor(r() * 224) * 2; for (const ox of [0, 112, 224, 336, 448]) for (const oy of [0, 448]) {
      g.fillStyle = "rgba(216,236,255,.85)"; g.fillRect(x + ox, y + oy, 2, 8); g.fillStyle = "rgba(156,196,240,.7)"; g.fillRect(x + ox - 2, y + oy + 8, 2, 8); } }
    imagenes.lluvia = c; }
  { const [c, g] = lz(450, 900); const r = T.azar(9);
    for (let i = 0; i < 110; i++) { const x = Math.floor(r() * 112), y = Math.floor(r() * 112), gr = r() < 0.3; for (const oy of [0, 112]) { px(g, x, y + oy, gr ? 2 : 1, gr ? 2 : 1, "#ffffff"); if (gr) px(g, x, y + oy + 2, 2, 1, "rgba(160,190,230,.7)"); } }
    imagenes.nieve = c; }

  // ---------- escena ----------
  const X = T.xml, DIA = T.luz.DIA;
  const capa = (nombre, color, cuenta, y = 0, h = 450) => `<PartDraw ${X.attrs({ name: nombre, x: 0, y, width: 450, height: h, alpha: 0 })}><Rectangle x="0" y="0" width="450" height="${h}"><Fill color="${color}"/></Rectangle>${X.transform("alpha", cuenta)}</PartDraw>`;
  const partes = [X.imagen("cielo", "cielo"),
    X.imagen("ocaso", "ocaso", { alpha: 0, extra: X.transform("alpha", `clamp(${T.luz.CREPUSCULO}, 0, 1) * 255`) }),
    T.luz.capaNoche("noche_g", [X.imagen("noche", "noche"), X.imagen("estrellas", "estrellas", { h: 340 }),
      X.imagen("destellos", "destellos", { h: 340, extra: X.transform("alpha", `150 + ${T.anim.onda(4)} * 105`) }),
      X.imagen("luna", "luna", { x: 40, y: 200, w: 40, h: 40, extra: X.transform("x", `30 + ${T.luz.LUNA} * 350`) + X.transform("y", `240 - sin(${T.luz.LUNA} * 3.14159) * 110`) })]),
    T.luz.capaDia("dia_g", [X.imagen("sol", "sol", { x: 40, y: 200, w: 48, h: 48, extra: X.transform("alpha", `${T.clima.es(T.clima.NUBLADO.slice(0, 1), T.clima.NIEBLA, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA)} ? 0 : 255`) + X.transform("x", `26 + ${T.luz.SOL} * 350`) + X.transform("y", `250 - sin(${T.luz.SOL} * 3.14159) * 125`) })]),
    X.cinta("sierras", "sierras", { y: SUELO - 46 * E, w: 900, h: 46 * E, dx: -PERIODO, ciclo: T.anim.ciclo(60) }),
    X.cinta("nubes", "nubes", { y: 128, w: 900, h: 120, dx: -PERIODO, ciclo: T.anim.ciclo(30) }),
    T.clima.capa("nubarrones_g", [2, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.NIEVE, T.clima.TORMENTA], [X.cinta("nubarrones", "nubarrones", { y: 122, w: 900, h: 140, dx: -PERIODO, ciclo: T.anim.ciclo(20) })]),
    X.cinta("lomas", "lomas", { y: SUELO - 30 * E, w: 900, h: 30 * E, dx: -PERIODO, ciclo: T.anim.ciclo(20) }),
    X.cinta("mundo", "mundo", { y: Y0 * E, w: 1412, h: 200, dx: -960, ciclo: T.anim.ciclo(15) }),
    ...[0, 1, 2, 3].map((k) => X.imagen(`monedas${k}`, `monedas${k}`, { x: 0, y: 208, w: 1412, h: 32, alpha: 0,
      extra: X.transform("x", `(${T.anim.ciclo(15)}) * -960`) + X.transform("alpha", RT_si(`${T.anim.cuadro(4, 4)} == ${k}`)) })),
    X.cinta("suelo", "suelo", { y: SUELO, w: 516, h: 112, dx: -64, ciclo: T.anim.ciclo(1) }),
    X.grupo("heroe_g", X.cuadros("heroe", "heroe", 4, HEROE_X, SUELO - 64, 64, 64, 8), { extra: X.transform("y", `-52 * clamp(sin(${T.anim.ciclo(5)} * 6.283185) * 6 - 5, 0, 1)`) }),
    // de noche todo el paisaje queda azulado; con mal tiempo, gris
    capa("penumbra", "#0A1040", T.luz.noche(120)),
    capa("gris", "#56607A", T.clima.alfa([2, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.NIEVE], 70)),
    capa("tormenta", "#1C2238", T.clima.alfa([T.clima.TORMENTA], 105)),
    T.clima.capa("lluvia_g", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { x: 0, y: -448, w: 564, h: 900, dx: -112, dy: 448, ciclo: T.anim.ciclo(1) })]),
    T.clima.capa("nieve_g", [T.clima.NIEVE], [X.cinta("nieve", "nieve", { y: -448, h: 900, dy: 448, ciclo: T.anim.ciclo(6), })]),
    T.clima.capa("rayo_g", [T.clima.TORMENTA], [capa("rayo", "#FFFFFF", `clamp(sin(${T.anim.ciclo(6)} * 6.283185) * 40 - 39, 0, 1) * 210`)]),
  ];
  // marcador: cada texto va dos veces (sombra negra corrida y letra encima)
  const letrero = (nombre, x, y, w, tam, contenido, color = "#FFFFFF", d = tam / 8) => [
    X.texto(nombre + "_s", x + d, y + d, w, tam, contenido, { fuente: "juego", tam, color: "#101020", alinear: "CENTER" }),
    X.texto(nombre, x, y, w, tam, contenido, { fuente: "juego", tam, color, alinear: "CENTER" })];
  partes.push(...letrero("r_hora", C - 60, 26, 120, 16, "HORA", "#FFD23F"),
    ...letrero("hora", C - 110, 48, 220, 40, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"])),
    ...letrero("pasos", C - 110, 98, 220, 16, X.plantilla("PASOS %06d", ["[STEP_COUNT]"])),
    ...letrero("energia", C - 100, 398, 200, 16, X.plantilla("PILA %d", ["[BATTERY_PERCENT]"]), "#FFFFFF"));

  const ambiente = [
    X.texto("r_amb", C - 60, 120, 120, 16, "HORA", { fuente: "juego", tam: 16, color: "#8A7420", alinear: "CENTER" }),
    X.texto("hora_amb", C - 110, 150, 220, 40, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "juego", tam: 40, color: "#C8D4E8", alinear: "CENTER" }),
    X.imagen("heroe_amb", "heroe1", { x: C - 32, y: 232, w: 64, h: 64, alpha: 150 }),
    `<PartDraw name="piso_amb" x="105" y="296" width="240" height="4"><Rectangle x="0" y="0" width="240" height="4"><Fill color="#3F7A2A"/></Rectangle></PartDraw>`,
  ];
  return {
    ficha: { nombre: "Aventura", descripcion: "Un juego de plataformas de píxeles: el hornero corre y salta a buscar monedas que giran mientras el suelo, las lomas, las sierras y las nubes pasan a distinta velocidad. El cielo sigue la hora (sol, atardecer, noche con luna) y llueve, nieva o truena cuando pasa afuera. Arriba, la hora y los pasos; abajo, la pila.", estilo: "Animada", acento: "#FFD23F" },
    tipo: "DIGITAL", comentario: "Plataformas de píxeles: capas que corren a distinta velocidad, héroe y monedas por cuadros, cielo por hora y clima (Press Start 2P, licencia OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { juego: { archivo: "pressstart.ttf", texto: "0123456789:HORAPSIL " } },
  };
});
