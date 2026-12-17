// VHS: una cinta en pausa vista en un televisor de tubo. Pantalla azul, letras blancas de videocasetera con el
// borde de color corrido, la hora con los segundos corriendo, la fecha como en una filmadora, bandas de ruido de
// tracking que bajan, nieve en el pie de la imagen y el reflejo del vidrio. Con mal tiempo se llena de lluvia de
// antena; de día se refleja la ventana y de noche queda el cuarto a oscuras.
T.cara("vhs", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const az = T.azar(1984);

  // ---------- pantalla azul ----------
  const c = T.lienzo(), g = T.g(c);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, C, 250, [[0, "#1a36e0"], [0.55, "#0f22bd"], [0.85, "#081489"], [1, "#040a52"]], 200, 190); g.fill();
  g.save(); T.disco(g, C, C, 225); g.clip();
  // bandas de brillo desparejo y ruido fino de la cinta
  for (let y = 0; y < 450; y += 3) { g.fillStyle = `rgba(${az() < 0.5 ? "255,255,255" : "0,0,40"},${az() * 0.05})`; g.fillRect(0, y, 450, 3); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(160,180,255,${az() * 0.10})`; g.fillRect(az() * 450, az() * 450, 2 + az() * 10, 1); }
  g.restore();
  imagenes.fondo = c;

  // ---------- letras fijas con el color corrido (rojo a la izquierda, celeste a la derecha) ----------
  const osd = (w, h, dibujar) => {
    const k = T.lienzo(w, h), gk = T.g(k);
    for (const [dx, color] of [[-3, "rgba(255,40,60,.75)"], [3, "rgba(40,235,255,.75)"], [0, "#ffffff"]]) { gk.save(); gk.translate(dx + 4, 0); dibujar(gk, color); gk.restore(); }
    return k;
  };
  imagenes.pausa = osd(190, 50, (gk, color) => {
    T.texto(gk, "PAUSA", 0, 27, { fuente: "vt323", tam: 52, color, alinear: "left" });
    gk.fillStyle = color; gk.fillRect(118, 9, 11, 32); gk.fillRect(137, 9, 11, 32);
  });
  imagenes.sp = osd(70, 50, (gk, color) => T.texto(gk, "SP", 0, 27, { fuente: "vt323", tam: 52, color, alinear: "left" }));
  imagenes.pila = osd(70, 34, (gk, color) => { gk.strokeStyle = color; gk.lineWidth = 3; gk.strokeRect(2, 5, 48, 24); gk.fillStyle = color; gk.fillRect(51, 12, 6, 10); });

  // ---------- ruido ----------
  // banda de tracking: rayas blancas rotas, más densas al medio
  const banda = (alto, semilla, fuerza) => {
    const k = T.lienzo(450, alto), gk = T.g(k), r = T.azar(semilla);
    for (let y = 0; y < alto; y++) {
      const peso = Math.sin((Math.PI * (y + 0.5)) / alto) ** 1.5 * fuerza;
      let x = -r() * 40;
      while (x < 450) { const largo = 4 + r() * 60; if (r() < peso) { gk.fillStyle = `rgba(${r() < 0.8 ? "255,255,255" : "20,20,60"},${0.35 + r() * 0.6})`; gk.fillRect(x, y, largo, 1 + (r() < 0.2 ? 1 : 0)); } x += largo + r() * 30; }
    }
    return k;
  };
  imagenes.banda1 = banda(58, 3, 0.75); imagenes.banda2 = banda(26, 8, 0.5);
  // nieve del pie de la imagen (el cambio de cabezal): cuatro cuadros
  for (let k = 0; k < 4; k++) {
    const n = T.lienzo(450, 26), gn = T.g(n), r = T.azar(40 + k);
    gn.fillStyle = "rgba(4,8,60,.55)"; gn.fillRect(0, 0, 450, 26);
    for (let y = 0; y < 26; y += 2) { let x = -r() * 30 + (y * 3) % 17; while (x < 450) { const l = 3 + r() * 26; gn.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.7})`; if (r() < 0.6) gn.fillRect(x, y, l, 2); x += l + r() * 14; } }
    gn.fillStyle = T.lineal(gn, 0, 0, 0, 26, [[0, "rgba(10,20,140,1)"], [0.35, "rgba(10,20,140,0)"]]); gn.globalCompositeOperation = "destination-out"; gn.fillRect(0, 0, 450, 10); gn.globalCompositeOperation = "source-over";
    imagenes[`pie${k}`] = n;
  }
  // lluvia de antena (mal tiempo): dos cuadros chicos que el reloj estira
  for (let k = 0; k < 2; k++) {
    const n = T.lienzo(150, 150), gn = T.g(n), r = T.azar(70 + k), im = gn.createImageData(150, 150);
    for (let i = 0; i < im.data.length; i += 4) { const v = r() < 0.5 ? 255 : 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = r() < 0.3 ? 30 + r() * 70 : 0; }
    gn.putImageData(im, 0, 0); imagenes[`nieve${k}`] = n;
  }
  // barra de refresco del tubo: una franja apenas más clara que baja despacio
  { const b = T.lienzo(450, 140), gb = T.g(b); gb.fillStyle = T.lineal(gb, 0, 0, 0, 140, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(190,210,255,.085)"], [1, "rgba(255,255,255,0)"]]); gb.fillRect(0, 0, 450, 140); imagenes.barra = b; }

  // ---------- tubo: líneas de barrido, viñeta y vidrio ----------
  const t = T.lienzo(), gt = T.g(t);
  gt.save(); T.disco(gt, C, C, 225); gt.clip();
  gt.fillStyle = "rgba(0,0,20,.26)"; for (let y = 0; y < 450; y += 3) gt.fillRect(0, y + 2, 450, 1);
  gt.fillStyle = T.radial(gt, C, C, 228, [[0, "rgba(0,0,0,0)"], [0.62, "rgba(0,0,0,0)"], [0.86, "rgba(0,0,10,.38)"], [1, "rgba(0,0,0,.9)"]]); gt.fillRect(0, 0, 450, 450);
  gt.restore();
  gt.strokeStyle = T.lineal(gt, 0, 0, 450, 450, [[0, "rgba(120,130,150,.55)"], [0.5, "rgba(20,22,30,.6)"], [1, "rgba(70,76,90,.5)"]]); gt.lineWidth = 5; T.disco(gt, C, C, 222.5); gt.stroke();
  imagenes.tubo = t;
  const v = T.lienzo(), gv = T.g(v);
  gv.save(); T.disco(gv, C, C, 216); gv.clip();
  gv.fillStyle = T.radial(gv, 120, 92, 170, [[0, "rgba(255,255,255,.20)"], [0.4, "rgba(255,255,255,.06)"], [1, "rgba(255,255,255,0)"]]); gv.beginPath(); gv.ellipse(128, 96, 150, 70, T.rad(-32), 0, 6.3); gv.fill();
  gv.fillStyle = "rgba(255,255,255,.05)"; gv.beginPath(); gv.ellipse(330, 372, 90, 26, T.rad(-28), 0, 6.3); gv.fill();
  gv.restore();
  imagenes.vidrio = v;
  // de día: la ventana del cuarto reflejada en el vidrio
  const w = T.lienzo(), gw = T.g(w);
  gw.save(); T.disco(gw, C, C, 216); gw.clip(); gw.translate(318, 118); gw.transform(1, 0.16, -0.22, 1, 0, 0);
  gw.fillStyle = T.lineal(gw, -50, -60, 50, 60, [[0, "rgba(235,245,255,.30)"], [1, "rgba(235,245,255,.10)"]]);
  for (const [x, y] of [[-52, -62], [3, -62], [-52, 3], [3, 3]]) gw.fillRect(x, y, 49, 59);
  gw.restore();
  { const b = T.lienzo(), gb = T.g(b); gb.filter = "blur(3px)"; gb.drawImage(w, 0, 0); imagenes.ventana = b; }
  // de noche: el cuarto a oscuras (más viñeta) y el reflejo tibio de un velador
  const o = T.lienzo(), go = T.g(o);
  T.disco(go, C, C, 225); go.fillStyle = T.radial(go, C, C, 228, [[0, "rgba(0,0,10,.10)"], [0.6, "rgba(0,0,10,.32)"], [1, "rgba(0,0,0,.75)"]]); go.fill();
  go.fillStyle = T.radial(go, 96, 300, 60, [[0, "rgba(255,190,110,.22)"], [1, "rgba(255,190,110,0)"]]); go.fillRect(30, 230, 140, 140);
  imagenes.oscuro = RT_tercio(o);

  // ---------- escena ----------
  const F = "cinta";
  // texto vivo con el color corrido: rojo, celeste y blanco encima
  const vivo = (nombre, x, y, wd, tam, contenido, alinear = "CENTER") => [
    X.texto(nombre + "_r", x - 3, y, wd, tam, contenido, { fuente: F, tam, color: "#FF283C", alinear, alpha: 190 }),
    X.texto(nombre + "_c", x + 3, y, wd, tam, contenido, { fuente: F, tam, color: "#28EBFF", alinear, alpha: 190 }),
    X.texto(nombre, x, y, wd, tam, contenido, { fuente: F, tam, color: "#FFFFFF", alinear })];
  const PARPADEO = `${T.anim.cuadro(2, 2)} == 0`;
  const osdPartes = [
    X.imagen("pausa", "pausa", { x: 84, y: 82, w: 190, h: 50, extra: X.transform("alpha", `[SECOND] % 2 == 0 ? 255 : 0`) }),
    X.imagen("sp", "sp", { x: 318, y: 82, w: 70, h: 50 }),
    ...vivo("hora", C - 180, 150, 360, 104, X.plantilla("%02d:%02d:%02d", ["[HOUR_0_23]", "[MINUTE]", "[SECOND]"])),
    ...vivo("pasos", C - 170, 258, 340, 36, X.plantilla("PASOS %06d", ["[STEP_COUNT]"])),
    ...vivo("fecha", C - 170, 300, 340, 36, X.plantilla("%d %s %d", ["[DAY]", "[MONTH_S]", "[YEAR]"], true)),
    X.grupo("clima", vivo("clima_t", C - 160, 340, 320, 30, X.plantilla("%d° %s", ["[WEATHER.TEMPERATURE]", "[WEATHER.CONDITION_NAME]"], true)), { alpha: 0, extra: X.transform("alpha", "[WEATHER.CONDITION] > 0 ? 255 : 0") }),
    // batería de filmadora: tres barras; titila entera cuando queda poca
    X.grupo("pila_g", [X.imagen("pila", "pila", { x: 196, y: 54, w: 70, h: 34 }),
      ...[10, 40, 70].map((umbral, k) => `<PartDraw ${X.attrs({ name: `barra${k}`, x: 206 + k * 14, y: 64, width: 11, height: 14, alpha: 0 })}><Rectangle x="0" y="0" width="11" height="14"><Fill color="#FFFFFF"/></Rectangle>${X.transform("alpha", RT_si(`[BATTERY_PERCENT] >= ${umbral}`))}</PartDraw>`)],
      { extra: X.transform("alpha", `[BATTERY_PERCENT] > 20 || ${PARPADEO} ? 255 : 0`) }),
  ];
  const partes = [X.imagen("fondo", "fondo"),
    X.cinta("barra", "barra", { y: -140, h: 140, dy: 600, ciclo: T.anim.ciclo(4) }),
    X.grupo("osd", osdPartes, { extra: X.transform("x", `${T.anim.onda(3)} * 1.5`) }),
    X.cinta("banda1", "banda1", { y: -60, h: 58, dy: 520, ciclo: T.anim.ciclo(6) }),
    X.cinta("banda2", "banda2", { y: 470, h: 26, dy: -510, ciclo: T.anim.ciclo(10, 0.35) }),
    ...X.cuadros("pie", "pie", 4, 0, 398, 450, 26, 12),
    T.clima.capa("antena", [T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE, T.clima.NIEBLA], X.cuadros("nieve", "nieve", 2, 0, 0, 450, 450, 10)),
    X.imagen("tubo", "tubo"),
    X.imagen("ventana", "ventana", { extra: X.transform("alpha", T.luz.dia(255)) + X.gyro(0.45, 0.3) }),
    X.imagen("oscuro", "oscuro", { alpha: 0, extra: X.transform("alpha", T.luz.noche(255)) }),
    X.imagen("vidrio", "vidrio", { extra: X.gyro(0.35, 0.25) }),
  ];
  const ambiente = [
    X.texto("pausa_amb", C - 100, 132, 200, 30, "PAUSA", { fuente: F, tam: 30, color: "#5868C8", alinear: "CENTER" }),
    X.texto("hora_amb", C - 150, 168, 300, 104, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: F, tam: 104, color: "#A8B4FF", alinear: "CENTER" }),
  ];
  return {
    ficha: { nombre: "VHS", descripcion: "Una cinta en pausa en un televisor de tubo: pantalla azul, la hora con los segundos corriendo, bandas de ruido que bajan, nieve al pie y el borde de color corrido en las letras. Con lluvia o tormenta se llena de lluvia de antena; de día se refleja la ventana y de noche el cuarto queda a oscuras.", estilo: "Animada", acento: "#3A5BFF" },
    tipo: "DIGITAL", comentario: "Videocasetera en pausa: texto vivo con franja de color, ruido por cuadros y bandas que corren; clima en el texto y en la lluvia de antena (VT323, licencia OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { cinta: { archivo: "vt323.ttf", texto: "0123456789:°.-/ ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜabcdefghijklmnñopqrstuvwxyzáéíóúü" } },
  };
});
