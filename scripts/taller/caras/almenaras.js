// Almenaras: doce picos nevados alrededor de la esfera, cada uno con su hoguera de aviso. Se va encendiendo una por
// hora (a las 12, todas), la de la hora en curso arde más fuerte, y una chispa mensajera da la vuelta cada minuto.
// El cielo del centro cambia con la hora; nieva y llueve con el clima.
T.cara("almenaras", () => {
  const C = T.C, imagenes = {}, RP = 124;   // radio de las puntas de los picos mayores

  // ---------- cielos ----------
  const cn = T.lienzo(), gn = T.g(cn);
  T.disco(gn, C, C, 225); gn.fillStyle = T.radial(gn, C, C, 225, [[0, "#22346c"], [0.5, "#121c44"], [1, "#050818"]]); gn.fill();
  imagenes.cielo_n = TM_chico(cn, 3);
  const e1 = T.lienzo(), ge1 = T.g(e1);
  TM_estrellas(ge1, 120, 7, (x, y) => Math.hypot(x - C, y - C) < 190, { rmax: 1.3 });
  imagenes.estrellas = e1;
  const e2 = T.lienzo(), ge2 = T.g(e2);
  TM_estrellas(ge2, 34, 12, (x, y) => Math.hypot(x - C, y - C) < 170, { rmax: 2.1, color: "255,246,220" });
  imagenes.titilan = e2;
  const cd = T.lienzo(), gd = T.g(cd);
  T.disco(gd, C, C, 225); gd.fillStyle = T.radial(gd, C, C, 225, [[0, "#6fb0e6"], [0.45, "#3f84cc"], [1, "#1f4f96"]]); gd.fill();
  imagenes.cielo_d = TM_chico(cd, 3);
  const cr = T.lienzo(), gcr = T.g(cr);
  T.disco(gcr, C, C, 225); gcr.fillStyle = T.radial(gcr, C, C, 225, [[0, "rgba(255,170,90,.15)"], [0.45, "rgba(255,120,70,.55)"], [0.8, "rgba(220,70,90,.5)"], [1, "rgba(120,40,90,.4)"]]); gcr.fill();
  imagenes.crepusculo = TM_chico(cr, 3);

  // ---------- la corona de montañas (de día) ----------
  const m = T.lienzo(), g = T.g(m), az = T.azar(23);
  g.save(); T.disco(g, C, C, 225); g.clip();
  const mezcla = (c1, c2, f) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const [a1, a2] = [h(c1), h(c2)]; return `rgb(${a1.map((v, i) => Math.round(v + (a2[i] - v) * f)).join(",")})`; };
  const pico = (a, rPunta, medio, claro, oscuro, nieve) => {
    const tip = T.pol(rPunta, a), bl = T.pol(236, a - medio), br = T.pol(236, a + medio), bm = T.pol(236, a + medio * (az() - 0.5) * 0.5);
    const L = (p, f) => [tip[0] + (p[0] - tip[0]) * f, tip[1] + (p[1] - tip[1]) * f];
    const cara = (p, q, col) => { T.poligono(g, [tip, p, q]); g.fillStyle = T.lineal(g, ...tip, ...L(bm, 1), [[0, mezcla(col, "#ffffff", 0.12)], [0.5, col], [1, mezcla(col, "#101828", 0.55)]]); g.fill(); };
    cara(bl, bm, claro); cara(bm, br, oscuro);
    // facetas menores: contrafuertes que bajan de la arista
    for (let k = 0; k < 4; k++) {
      const f = 0.28 + k * 0.16 + az() * 0.06, izq = k % 2 === 0, lado = izq ? bl : br, p0 = L(bm, f), p1 = L(lado, f + 0.2 + az() * 0.1), p2 = L(bm, f + 0.2 + az() * 0.08);
      T.poligono(g, [p0, p1, p2]); g.fillStyle = izq ? "rgba(20,28,50,.20)" : "rgba(255,255,255,.10)"; g.fill();
    }
    g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(...tip); g.lineTo(...L(bm, 0.8)); g.stroke();
    if (nieve) {
      T.poligono(g, [tip, L(bl, 0.42), L(bl, 0.26).map((v, i) => v + (L(bm, 0.3)[i] - L(bl, 0.3)[i]) * 0.4), L(bl, 0.3).map((v, i) => v + (L(bm, 0.5)[i] - L(bl, 0.3)[i]) * 0.55), L(bm, 0.32), L(bm, 0.46).map((v, i) => v + (L(br, 0.4)[i] - L(bm, 0.4)[i]) * 0.4), L(bm, 0.28).map((v, i) => v + (L(br, 0.3)[i] - L(bm, 0.3)[i]) * 0.6), L(br, 0.4)]);
      g.fillStyle = T.lineal(g, ...L(bl, 0.3), ...L(br, 0.3), [[0, "#ffffff"], [0.5, "#f4f8ff"], [0.54, "#bccbea"], [1, "#a3b3da"]]); g.fill();
    }
  };
  // cordón lejano, azulado por la distancia
  for (let i = 0; i < 24; i++) pico(i * 15 + 7.5, 166 + az() * 12, 10, "#8496bc", "#6a7ca6", false);
  // picos medianos entre hora y hora
  for (let i = 0; i < 12; i++) pico(i * 30 + 15, 160 + az() * 8, 11, "#9aa5bc", "#647090", true);
  // los doce picos de las horas, con el filo marcado
  for (let i = 0; i < 12; i++) {
    pico(i * 30, RP + 4, 14, "#b9c1d2", "#4c556e", true);
    const tip = T.pol(RP + 4, i * 30), bl = T.pol(236, i * 30 - 14), br = T.pol(236, i * 30 + 14);
    g.strokeStyle = "rgba(20,26,44,.55)"; g.lineWidth = 1.2; g.lineJoin = "round"; g.beginPath(); g.moveTo(...bl); g.lineTo(...tip); g.lineTo(...br); g.stroke();
  }
  // faldas con bosque oscuro contra el borde
  g.fillStyle = T.radial(g, C, C, 225, [[0.84, "rgba(20,40,40,0)"], [0.95, "rgba(22,44,40,.7)"], [1, "rgba(10,24,24,.95)"]]); g.fillRect(0, 0, 450, 450);
  // hogueras apagadas: una plataforma de piedra y la leña
  for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => {
    const y = C - RP - 2;
    g.fillStyle = "#2c3244"; T.caja(g, C - 11, y, 22, 7, 2); g.fill(); g.fillStyle = "#8088a0"; T.caja(g, C - 11, y, 22, 2.2, 1); g.fill();
    g.strokeStyle = "#4a3220"; g.lineWidth = 2.2; g.lineCap = "round"; g.beginPath(); g.moveTo(C - 6, y - 6); g.lineTo(C + 4, y); g.moveTo(C + 6, y - 6); g.lineTo(C - 4, y); g.moveTo(C, y - 8); g.lineTo(C, y); g.stroke();
  });
  g.restore();
  imagenes.montes = m;
  // de noche
  const mn = T.lienzo(), gm = T.g(mn);
  gm.drawImage(m, 0, 0); gm.globalCompositeOperation = "multiply"; gm.fillStyle = "#5f73b8"; gm.fillRect(0, 0, 450, 450);
  gm.globalCompositeOperation = "destination-in"; gm.drawImage(m, 0, 0);
  imagenes.montes_n = mn;

  // ---------- fuego ----------
  const FW = 30, FH = 44, NF = 3;
  for (let k = 0; k < NF; k++) {
    const f = T.lienzo(FW, FH), gf = T.g(f), t = (k / NF) * 6.2832, x0 = FW / 2, y0 = FH - 2;
    const lengua = (bx, ancho, alto, vaiven, paleta) => { gf.beginPath(); gf.moveTo(bx - ancho, y0); gf.bezierCurveTo(bx - ancho * 1.5, y0 - alto * 0.5, bx + vaiven - ancho * 0.3, y0 - alto * 0.72, bx + vaiven, y0 - alto); gf.bezierCurveTo(bx + vaiven + ancho * 0.2, y0 - alto * 0.6, bx + ancho * 1.5, y0 - alto * 0.45, bx + ancho, y0); gf.closePath(); gf.fillStyle = T.lineal(gf, 0, y0, 0, y0 - alto, paleta); gf.fill(); };
    gf.filter = "blur(0.7px)";
    lengua(x0, 8, 36 + 4 * Math.sin(t), 4 * Math.sin(t + 1), [[0, "#ff5a08"], [0.5, "#f03a00"], [1, "rgba(190,20,0,0)"]]);
    lengua(x0 - 4, 4.5, 20 + 5 * Math.sin(t + 2), 2 * Math.sin(t), [[0, "#ff7a10"], [1, "rgba(240,60,0,0)"]]);
    lengua(x0 + 4.5, 4, 17 + 5 * Math.sin(t + 4), -2 * Math.sin(t + 3), [[0, "#ff7a10"], [1, "rgba(240,60,0,0)"]]);
    lengua(x0, 5.2, 24 + 3 * Math.sin(t + 1.5), 2.5 * Math.sin(t + 1), [[0, "#ffd24a"], [0.6, "#ffa51e"], [1, "rgba(255,130,20,0)"]]);
    lengua(x0, 2.6, 12 + 2 * Math.sin(t + 3), 1.2 * Math.sin(t + 2), [[0, "#fffbe0"], [0.6, "#fff0a0"], [1, "rgba(255,220,120,0)"]]);
    imagenes["llama" + k] = f;
  }
  imagenes.halo = TM_halo(70, [[0, "rgba(255,190,90,.75)"], [0.3, "rgba(255,130,40,.35)"], [1, "rgba(255,90,10,0)"]]);
  imagenes.halo_g = TM_halo(150, [[0, "rgba(255,220,140,.95)"], [0.18, "rgba(255,160,60,.6)"], [0.5, "rgba(255,110,30,.22)"], [1, "rgba(255,80,10,0)"]]);
  // chispa mensajera: corre por las cumbres
  const ch = T.lienzo(), gc = T.g(ch), RC = RP - 16;
  for (let i = 0; i < 22; i++) { const [x, y] = T.pol(RC, -i * 1.6), a = (1 - i / 22) ** 2; gc.fillStyle = T.radial(gc, x, y, 6 - i * 0.2, [[0, `rgba(255,210,120,${a * 0.6})`], [1, "rgba(255,110,20,0)"]]); T.disco(gc, x, y, 6 - i * 0.2); gc.fill(); }
  const [sx, sy] = T.pol(RC, 0);
  gc.fillStyle = T.radial(gc, sx, sy, 11, [[0, "rgba(255,255,240,1)"], [0.25, "rgba(255,225,140,.9)"], [0.6, "rgba(255,130,30,.4)"], [1, "rgba(255,70,0,0)"]]); T.disco(gc, sx, sy, 11); gc.fill();
  imagenes.chispa = ch;
  // nubes para cuando está cubierto
  const nb = T.lienzo(225, 225), gnb = T.g(nb); gnb.scale(0.5, 0.5); T.disco(gnb, C, C, 225); gnb.fillStyle = T.radial(gnb, C, C, 225, [[0, "rgba(150,160,180,.55)"], [0.6, "rgba(120,130,150,.6)"], [1, "rgba(90,100,120,.35)"]]); gnb.fill();
  TM_textura(nb, { escala: 25, amp: 28, semilla: 14, oct: 3 });
  imagenes.cubierto = nb;

  // ---------- ambiente ----------
  const am = T.lienzo(), ga = T.g(am);
  for (let i = 0; i < 12; i++) { const tip = T.pol(RP + 8, i * 30), bl = T.pol(170, i * 30 - 6), br = T.pol(170, i * 30 + 6); ga.strokeStyle = "#2e3a5a"; ga.lineWidth = 1.2; ga.beginPath(); ga.moveTo(...bl); ga.lineTo(...tip); ga.lineTo(...br); ga.stroke(); }
  imagenes.amb = am;
  imagenes.brasa = TM_halo(14, [[0, "rgba(255,170,70,1)"], [0.4, "rgba(255,120,30,.85)"], [1, "rgba(255,90,10,0)"]]);

  // ---------- partes ----------
  const H = "[HOUR_1_12]";
  const fuegos = [], halos = [], brasas = [];
  for (let k = 1; k <= 12; k++) {
    const a = (k % 12) * 30, [fx, fy] = T.pol(RP - 2 + FH / 2 - 4, a).map(Math.round), [hx, hy] = T.pol(RP - 6, a).map(Math.round);
    const [px, py] = T.pol(RP + 8 - FH / 2 - 3, a).map(Math.round);
    for (let f = 0; f < NF; f++) fuegos.push(T.xml.imagen(`llama${k}_${f}`, "llama" + f, { x: px - FW / 2, y: py - FH / 2, w: FW, h: FH, angle: a + 180, alpha: 0,
      extra: T.xml.transform("alpha", `(${H} >= ${k} ? 1 : 0) * ((floor([SECOND_MILLISECOND] * 6) + ${k * 2}) % ${NF} == ${f} ? 255 : 0)`) }));
    halos.push(T.xml.imagen("halo" + k, "halo", { x: hx - 35, y: hy - 35, w: 70, h: 70, alpha: 0,
      extra: T.xml.transform("alpha", `${H} > ${k} ? clamp(170 + 60 * ${T.anim.onda(2, k / 12)}, 0, 255) : 0`) }));
    halos.push(T.xml.imagen("halo_g" + k, "halo_g", { x: hx - 75, y: hy - 75, w: 150, h: 150, alpha: 0,
      extra: T.xml.transform("alpha", `${H} == ${k} ? clamp(215 + 40 * ${T.anim.onda(1)}, 0, 255) : 0`) }));
    const [bx, by] = T.pol(RP - 4, a).map(Math.round);
    brasas.push(T.xml.imagen("brasa" + k, "brasa", { x: bx - 7, y: by - 7, w: 14, h: 14, alpha: 0, extra: T.xml.transform("alpha", `${H} >= ${k} ? 255 : 0`) }));
    void fx; void fy;
  }
  const hora = T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const sombra = (s) => `<Shadow color="#C0000820" offsetX="2" offsetY="3" radius="5">${s}</Shadow>`;
  const partes = [
    T.xml.imagen("cielo_d", "cielo_d"),
    T.luz.capaNoche("noche_cielo", [T.xml.imagen("cielo_n", "cielo_n"), T.xml.imagen("estrellas", "estrellas"), T.xml.imagen("titilan", "titilan", { extra: T.xml.transform("alpha", `clamp(140 + 115 * ${T.anim.onda(4)}, 0, 255)`) })]),
    T.xml.imagen("crepusculo", "crepusculo", { alpha: 0, extra: T.xml.transform("alpha", T.luz.crepusculo(230)) }),
    T.clima.capa("cubierto_g", [2, T.clima.NIEBLA, T.clima.LLUVIA, T.clima.TORMENTA, T.clima.NIEVE], [T.xml.imagen("cubierto", "cubierto", { extra: T.xml.transform("angle", `${T.anim.ciclo(60)} * 360`) })], 225),
    T.clima.capa("parcial_g", [14, 15], [T.xml.imagen("cubierto_p", "cubierto", { extra: T.xml.transform("angle", `${T.anim.ciclo(60)} * 360`) })], 95),
    T.xml.imagen("montes", "montes"),
    T.luz.capaNoche("noche_montes", [T.xml.imagen("montes_n", "montes_n")]),
    ...halos, ...fuegos,
    ...T.xml.giro("chispa", "chispa", C, C, 450, "[SECOND_MILLISECOND] * 6"),
    ...TM_precipitacion(imagenes),
    T.xml.texto("hora", C - 115, 188, 230, 72, sombra(hora), { fuente: "letra", tam: 62, color: "#FFFFFF" }),
    T.xml.texto("fecha", C - 80, 258, 160, 22, sombra(T.xml.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true)), { fuente: "letra", tam: 16, color: "#FFE2B0", espaciado: 0.1 }),
    T.xml.texto("temp", C - 60, 166, 120, 22, sombra(T.xml.plantilla("%d°", ["[WEATHER.TEMPERATURE]"])), { fuente: "letra", tam: 17, color: "#DCE8FF", extra: T.xml.transform("alpha", "[WEATHER.IS_AVAILABLE] ? 255 : 0") }),
  ];
  const ambiente = [T.xml.imagen("amb", "amb"), ...brasas, T.xml.texto("hora_amb", C - 115, 188, 230, 72, hora, { fuente: "letra", tam: 62, color: "#C9CEDA" })];
  return {
    ficha: { nombre: "Almenaras", descripcion: "Doce picos nevados rodean la esfera, cada uno con su hoguera de aviso. Se enciende una por hora, la de la hora en curso arde más fuerte y una chispa mensajera recorre las cumbres cada minuto. El cielo pasa del día a la noche con estrellas que titilan; nieva y llueve con el clima.", estilo: "Animada", acento: "#FF9A3C" },
    tipo: "DIGITAL", comentario: "Corona de montañas con 12 hogueras: llamas en 3 cuadros giradas hacia el centro, prendidas según [HOUR_1_12]; chispa-segundero; cielo por la hora y capas de clima. Letra: Cinzel (OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "cinzel500.ttf", texto: "0123456789:° .ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ" } },
  };
});
