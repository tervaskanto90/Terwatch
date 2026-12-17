// Ojo: un gran ojo de fuego entre los cuernos de una torre oscura. Las llamas se mueven cuadro a cuadro, la pupila
// sigue la inclinación de la muñeca, suben brasas y la hora arde al pie. Batería y pasos en dos arcos de brasa.
T.cara("ojo", () => {
  const C = T.C, imagenes = {}, E = { x: 225, y: 176, a: 120, b: 62 };   // el ojo: centro y medios ejes
  const almendra = (g, k = 1, cx = E.x, cy = E.y) => { g.beginPath(); g.moveTo(cx - E.a * k, cy); g.quadraticCurveTo(cx, cy - E.b * 2 * k, cx + E.a * k, cy); g.quadraticCurveTo(cx, cy + E.b * 2 * k, cx - E.a * k, cy); g.closePath(); };
  // punto del párpado y su normal hacia afuera: u de 0 a 1 por arriba (izq → der) y de 1 a 2 por abajo (der → izq)
  const parpado = (u) => {
    const abajo = u >= 1, t = abajo ? u - 1 : u, s = abajo ? -1 : 1;
    const x0 = E.x - s * E.a, x2 = E.x + s * E.a, yc = E.y - s * E.b * 2;
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * E.x + t * t * x2, y = (1 - t) ** 2 * E.y + 2 * (1 - t) * t * yc + t * t * E.y;
    const dx = 2 * (1 - t) * (E.x - x0) + 2 * t * (x2 - E.x), dy = 2 * (1 - t) * (yc - E.y) + 2 * t * (E.y - yc), l = Math.hypot(dx, dy);
    return { x, y, nx: dy / l, ny: -dx / l };
  };

  // ---------- cielo de ceniza ----------
  const c = T.lienzo(), g = T.g(c);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, E.x, E.y, 300, [[0, "#5a1606"], [0.3, "#3a0d05"], [0.65, "#1a0705"], [1, "#070303"]]); g.fill();
  TM_textura(c, { escala: 70, amp: 34, semilla: 3, oct: 5, tinte: [1, 0.32, 0.18], ey: 2.2 });
  g.save(); T.disco(g, C, C, 225); g.clip();
  // resplandor del ojo sobre las nubes
  g.globalCompositeOperation = "lighter";
  g.fillStyle = T.radial(g, E.x, E.y, 210, [[0, "rgba(255,120,20,.55)"], [0.35, "rgba(220,60,5,.28)"], [0.7, "rgba(120,20,0,.10)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, 450, 450);
  g.globalCompositeOperation = "source-over";
  // montañas lejanas con lava al pie
  const az = T.azar(5);
  for (const [base, alto, col] of [[300, 46, "#1d0a07"], [326, 38, "#120605"]]) {
    g.beginPath(); g.moveTo(0, 460);
    for (let x = 0; x <= 450; x += 15) g.lineTo(x, base - az() * alto * (0.4 + 0.6 * Math.abs(x - 225) / 225));
    g.lineTo(450, 460); g.closePath(); g.fillStyle = col; g.fill();
  }
  g.fillStyle = T.lineal(g, 0, 300, 0, 450, [[0, "rgba(255,70,0,0)"], [1, "rgba(255,70,0,.16)"]]); g.fillRect(0, 300, 450, 150);
  g.restore();
  imagenes.cielo = c;
  // de día el cielo es ceniza parda; de noche, negro y rojo
  const dia = T.lienzo(), gdia = T.g(dia);
  T.disco(gdia, C, C, 225); gdia.fillStyle = T.lineal(gdia, 0, 0, 0, 330, [[0, "rgba(150,112,92,.62)"], [0.7, "rgba(160,96,60,.38)"], [1, "rgba(120,60,30,0)"]]); gdia.fill();
  imagenes.dia = dia;

  // ---------- torre: base almenada y dos cuernos que abrazan al ojo ----------
  const t = T.lienzo(), gt = T.g(t);
  const torre = (gg) => {
    gg.beginPath();
    const mitad = [[96, 460], [112, 338], [124, 322], [134, 338], [148, 316], [160, 334], [176, 308], [190, 326], [206, 302], [225, 318]];
    mitad.forEach(([x, y], i) => (i ? gg.lineTo(x, y) : gg.moveTo(x, y)));
    [...mitad].reverse().slice(1).forEach(([x, y]) => gg.lineTo(450 - x, y));
    gg.closePath();
    for (const s of [1, -1]) { // cuernos
      const X = (x) => C + s * (x - C);
      gg.moveTo(X(280), 322); gg.bezierCurveTo(X(326), 300, X(372), 256, X(380), 204); gg.bezierCurveTo(X(386), 152, X(376), 112, X(350), 76);
      gg.bezierCurveTo(X(366), 122, X(364), 162, X(356), 206); gg.bezierCurveTo(X(348), 250, X(318), 284, X(262), 312); gg.closePath();
      // espolón
      gg.moveTo(X(372), 236); gg.lineTo(X(408), 196); gg.lineTo(X(380), 208); gg.closePath();
    }
  };
  gt.save(); T.disco(gt, C, C, 225); gt.clip();
  torre(gt); gt.fillStyle = T.lineal(gt, 0, 80, 0, 450, [[0, "#1c0c08"], [0.5, "#0d0605"], [1, "#030202"]]); gt.fill();
  gt.save(); torre(gt); gt.clip();
  gt.globalCompositeOperation = "lighter";
  // luz del ojo en los cantos que lo miran
  gt.fillStyle = T.radial(gt, E.x, E.y, 190, [[0, "rgba(255,110,20,.75)"], [0.72, "rgba(255,80,10,.38)"], [0.86, "rgba(200,40,0,.10)"], [1, "rgba(0,0,0,0)"]]); gt.fillRect(0, 0, 450, 450);
  gt.globalCompositeOperation = "source-over";
  // el cuerpo de los cuernos vuelve a lo oscuro: queda sólo el filo iluminado
  for (const s of [1, -1]) { const X = (x) => C + s * (x - C); gt.strokeStyle = "rgba(8,4,3,.93)"; gt.lineWidth = 19; gt.lineCap = "round"; gt.beginPath(); gt.moveTo(X(292), 324); gt.bezierCurveTo(X(336), 302, X(382), 258, X(390), 206); gt.bezierCurveTo(X(396), 152, X(386), 112, X(362), 80); gt.stroke(); }
  gt.fillStyle = T.lineal(gt, 0, 300, 0, 345, [[0, "rgba(5,3,2,0)"], [1, "rgba(5,3,2,.96)"]]); gt.fillRect(0, 300, 450, 160);
  // sillares
  gt.strokeStyle = "rgba(255,90,20,.05)"; gt.lineWidth = 1;
  for (let y = 346; y < 450; y += 14) { gt.beginPath(); gt.moveTo(0, y); gt.lineTo(450, y); gt.stroke(); }
  gt.restore(); gt.restore();
  imagenes.torre = t;

  // ---------- el ojo ----------
  const o = T.lienzo(), go = T.g(o);
  go.save(); go.shadowColor = "rgba(255,90,0,.95)"; go.shadowBlur = 26; almendra(go); go.fillStyle = "#ff7a00"; go.fill(); go.fill(); go.restore();
  almendra(go); go.fillStyle = T.radial(go, E.x, E.y, E.a, [[0, "#fffbd8"], [0.16, "#ffe24a"], [0.34, "#ffa400"], [0.58, "#f04c00"], [0.82, "#a31400"], [1, "#4a0600"]]); go.fill();
  go.save(); almendra(go); go.clip();
  const azo = T.azar(9);
  for (let i = 0; i < 220; i++) { const a = azo() * 360, r0 = 14 + azo() * 20, r1 = 50 + azo() * 80, [x0, y0] = T.pol(r0, a, E.x, E.y), [x1, y1] = T.pol(r1, a, E.x, E.y); go.strokeStyle = azo() < 0.55 ? `rgba(255,240,150,${azo() * 0.4})` : `rgba(110,10,0,${azo() * 0.45})`; go.lineWidth = 0.6 + azo() * 1.4; go.beginPath(); go.moveTo(x0, y0); go.lineTo(x1, y1); go.stroke(); }
  go.strokeStyle = "rgba(60,5,0,.7)"; go.lineWidth = 7; almendra(go); go.stroke();
  go.restore();
  go.strokeStyle = "rgba(255,200,90,.85)"; go.lineWidth = 1.4; almendra(go); go.stroke();
  const ro = TM_recorte(o, 2); imagenes.ojo = ro.img;

  // llamas alrededor del ojo: 8 cuadros a media resolución
  const F = { x: 45, y: 46, w: 360, h: 260, n: 8 };
  const azf = T.azar(77), lenguas = Array.from({ length: 34 }, (_, i) => ({ u: (i + azf() * 0.7) / 17, largo: 24 + azf() * 34, f1: azf() * 6.28, f2: azf() * 6.28, v: 1 + Math.floor(azf() * 2), ancho: 9 + azf() * 7 }));
  for (let k = 0; k < F.n; k++) {
    const f = T.lienzo(F.w / 2, F.h / 2), gf = T.g(f), tt = (k / F.n) * Math.PI * 2;
    gf.scale(0.5, 0.5); gf.translate(-F.x, -F.y); gf.filter = "blur(2px)"; gf.globalCompositeOperation = "lighter";
    for (const l of lenguas) {
      const p = parpado(l.u % 2), punta = Math.abs((l.u % 1) - 0.5) * 2;    // en las puntas del ojo las llamas son más largas
      const largo = l.largo * (0.75 + 0.7 * punta) * (0.72 + 0.28 * Math.sin(tt * l.v + l.f1)), lado = Math.sin(tt + l.f2) * 9;
      const tx = -p.ny, ty = p.nx, bx = p.x - p.nx * 6, by = p.y - p.ny * 6;
      const px = bx + p.nx * largo + tx * lado, py = by + p.ny * largo + ty * lado - largo * 0.25;   // las llamas tiran hacia arriba
      for (const [ka, kl, col0, col1] of [[1, 1, "rgba(255,90,0,.85)", "rgba(150,10,0,0)"], [0.55, 0.62, "rgba(255,190,50,.9)", "rgba(255,100,0,0)"]]) {
        const lx = bx + (px - bx) * kl, ly = by + (py - by) * kl, an = l.ancho * ka;
        gf.beginPath(); gf.moveTo(bx - tx * an, by - ty * an);
        gf.quadraticCurveTo(bx - tx * an * 0.9 + (lx - bx) * 0.5, by - ty * an * 0.9 + (ly - by) * 0.5, lx, ly);
        gf.quadraticCurveTo(bx + tx * an * 0.9 + (lx - bx) * 0.5, by + ty * an * 0.9 + (ly - by) * 0.5, bx + tx * an, by + ty * an);
        gf.closePath(); gf.fillStyle = T.lineal(gf, bx, by, lx, ly, [[0, col0], [0.5, col0], [1, col1]]); gf.fill();
      }
    }
    imagenes["llama" + k] = f;
  }
  // pupila: una rendija
  const pu = T.lienzo(64, 124), gp = T.g(pu);
  const rendija = (k) => { gp.beginPath(); gp.moveTo(32, 62 - 56 * k); gp.quadraticCurveTo(32 + 26 * k, 62, 32, 62 + 56 * k); gp.quadraticCurveTo(32 - 26 * k, 62, 32, 62 - 56 * k); gp.closePath(); };
  gp.save(); gp.shadowColor = "rgba(90,0,0,.9)"; gp.shadowBlur = 8; rendija(1); gp.fillStyle = "#1a0200"; gp.fill(); gp.restore();
  rendija(0.9); gp.fillStyle = T.radial(gp, 32, 62, 50, [[0, "#000"], [0.7, "#080000"], [1, "#2a0400"]]); gp.fill();
  imagenes.pupila = pu;
  // halo que late y brasas que suben
  imagenes.halo = TM_halo(200, [[0, "rgba(255,140,30,.5)"], [0.4, "rgba(255,70,0,.22)"], [1, "rgba(255,40,0,0)"]]);
  const br = T.lienzo(225, 450), gb = T.g(br), azb = T.azar(41);
  for (let i = 0; i < 46; i++) { const x = azb() * 225, y = azb() * 225, r = 0.5 + azb() * 1.1, a = 0.4 + azb() * 0.6; for (const dy of [-225, 0, 225, 450]) { gb.fillStyle = T.radial(gb, x, y + dy, r * 2.4, [[0, `rgba(255,230,150,${a})`], [0.35, `rgba(255,130,30,${a * 0.7})`], [1, "rgba(255,60,0,0)"]]); T.disco(gb, x, y + dy, r * 2.4); gb.fill(); } }
  imagenes.brasas = br;
  // rótulos de los arcos
  const ro2 = T.lienzo(), gr = T.g(ro2);
  T.textoArco(gr, "BATERÍA", 199, 236, { fuente: "cinzel500", tam: 9.5, color: "#b85a22", espaciado: 2, abajo: true });
  T.textoArco(gr, "PASOS", 199, 124, { fuente: "cinzel500", tam: 9.5, color: "#b85a22", espaciado: 2, abajo: true });
  const rr = TM_recorte(ro2, 1); imagenes.rotulos = rr.img;

  // ---------- ambiente ----------
  const am = T.lienzo(), ga = T.g(am);
  ga.strokeStyle = "#8a2408"; ga.lineWidth = 1.8; almendra(ga); ga.stroke();
  ga.strokeStyle = "#b8501a"; ga.lineWidth = 1.5; ga.beginPath(); ga.moveTo(E.x, E.y - 50); ga.quadraticCurveTo(E.x + 22, E.y, E.x, E.y + 50); ga.quadraticCurveTo(E.x - 22, E.y, E.x, E.y - 50); ga.stroke();
  const ra = TM_recorte(am, 2); imagenes.amb = ra.img;

  // ---------- partes ----------
  const brillo = (s, col = "#D0FF3A00", r = 9) => `<OutGlow color="${col}" radius="${r}">${s}</OutGlow>`;
  const hora = T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const arco = (nombre, ini, fin, color, grosor, extra = "") => `<PartDraw name="${nombre}" x="0" y="0" width="450" height="450"><Arc centerX="225" centerY="225" width="424" height="424" startAngle="${ini}" endAngle="${fin}"><Stroke color="${color}" thickness="${grosor}" cap="ROUND"/>${extra}</Arc></PartDraw>`;
  const partes = [
    T.xml.imagen("cielo", "cielo"),
    T.luz.capaDia("dia_g", [T.xml.imagen("dia", "dia")]),
    T.xml.imagen("halo", "halo", { x: E.x - 200, y: E.y - 200, w: 400, h: 400, extra: T.xml.transform("alpha", `clamp(170 + 70 * ${T.anim.onda(4)}, 0, 255)`) }),
    T.xml.cinta("brasas_lejos", "brasas", { x: -60, y: 0, w: 450, h: 900, dy: -450, ciclo: T.anim.ciclo(20, 0.3), alpha: 130 }),
    T.xml.imagen("torre", "torre"),
    // con la batería baja el fuego se achica
    T.xml.grupo("fuego", [...T.xml.cuadros("llama", "llama", F.n, F.x, F.y, F.w, F.h, 8)], { extra: T.xml.transform("alpha", "clamp(120 + [BATTERY_PERCENT] * 3, 0, 255)") }),
    T.xml.imagen("ojo", "ojo", { x: ro.x, y: ro.y, w: ro.w, h: ro.h }),
    T.xml.imagen("pupila", "pupila", { x: E.x - 32, y: E.y - 62, w: 64, h: 124,
      extra: T.xml.gyro(0.55, 0.15) + T.xml.transform("x", `${E.x - 32} + 9 * ${T.anim.onda(12)}`) + T.xml.transform("scaleX", `1 + 0.2 * ${T.anim.onda(6, 0.2)}`) }),
    T.xml.cinta("brasas", "brasas", { x: 0, y: 0, w: 450, h: 900, dy: -450, ciclo: T.anim.ciclo(10) }),
    ...TM_precipitacion(imagenes, { lluvia: { color: "255,190,150" } }),
    T.clima.capa("tormenta_g", [T.clima.TORMENTA], [T.xml.imagen("relampago", "dia", { alpha: 0, extra: T.xml.transform("alpha", `clamp(1 - abs(${T.anim.ciclo(10)} - 0.40) * 70, 0, 1) * 255 + clamp(1 - abs(${T.anim.ciclo(10)} - 0.45) * 90, 0, 1) * 160`) })]),
    T.xml.imagen("rotulos", "rotulos", { x: rr.x, y: rr.y, w: rr.w, h: rr.h }),
    arco("bat_f", 205, 265, "#38FF5A00", 4), arco("bat", 205, 205, "#FF8A28", 4, T.xml.transform("endAngle", "205 + clamp([BATTERY_PERCENT], 1, 100) * 0.6")),
    arco("pasos_f", 95, 155, "#38FF5A00", 4), arco("pasos", 155, 155, "#FF8A28", 4, T.xml.transform("startAngle", "155 - clamp([STEP_PERCENT], 1, 100) * 0.6")),
    T.xml.texto("hora", C - 120, 318, 240, 76, brillo(hora), { fuente: "letra", tam: 68, color: "#FFC85A" }),
    T.xml.texto("fecha", C - 80, 394, 160, 22, T.xml.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), { fuente: "letra", tam: 15, color: "#D0682A", espaciado: 0.1 }),
  ];
  const ambiente = [T.xml.imagen("amb", "amb", { x: ra.x, y: ra.y, w: ra.w, h: ra.h }), T.xml.texto("hora_amb", C - 120, 318, 240, 76, hora, { fuente: "letra", tam: 68, color: "#C0602A" })];
  return {
    ficha: { nombre: "Ojo", descripcion: "Un gran ojo de fuego entre los cuernos de una torre oscura. Las llamas se mueven, suben brasas y la pupila sigue la inclinación de tu muñeca. De día el cielo es ceniza y de noche, negro y rojo; con la batería baja el fuego se achica. Batería y pasos en dos arcos de brasa.", estilo: "Animada", acento: "#FF5A00" },
    tipo: "DIGITAL", comentario: "Ojo de fuego: llamas en 8 cuadros a media resolución, pupila con Gyro, brasas en cinta que sube, arcos de batería y pasos. Letra: Cinzel (OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "cinzel500.ttf", texto: "0123456789:° .ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ" } },
  };
});
