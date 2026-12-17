// Albiceleste: la espalda de una camiseta de bastones celestes y blancos. La hora es el número grande, con su
// vivo blanco cosido, y los minutos el número más chico de abajo. Llueven papelitos en tres planos (y muchos más
// cuando se cumple la meta de pasos), la roseta bordada gira y late, la tela brilla al mover la muñeca, de noche
// pasa el resplandor de los reflectores y si afuera llueve, llueve sobre la camiseta. Sin escudos ni marcas.
T.cara("albiceleste", () => {
  const C = T.C, imagenes = {}, X = T.xml;
  const CELESTE = "#74acdf", BLANCO = "#f4f7fa", MARINO = "#151a2e";
  const az = T.azar(86);

  // ---------- tela ----------
  const c = T.lienzo(), g = T.g(c);
  g.save(); T.disco(g, C, C, 225); g.clip();
  for (let k = 0; k < 5; k++) { g.fillStyle = k % 2 ? BLANCO : CELESTE; g.fillRect(k * 90, 0, 90, 450); }
  // dibujo tono sobre tono en los bastones celestes y costura entre bastón y bastón
  g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 3;
  for (const k of [0, 2, 4]) { g.save(); g.beginPath(); g.rect(k * 90, 0, 90, 450); g.clip(); for (let d = -450; d < 540; d += 18) { g.beginPath(); g.moveTo(k * 90 + d, 0); g.lineTo(k * 90 + d + 450, 450); g.stroke(); } g.restore(); }
  for (let k = 1; k < 5; k++) { g.fillStyle = "rgba(20,40,80,.16)"; g.fillRect(k * 90 - 0.6, 0, 1.2, 450); g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(k * 90 + 0.8, 0, 0.8, 450); }
  // trama del tejido: un punto cada 3 píxeles, en diagonal
  for (let y = 0; y < 450; y += 3) for (let x = (y / 3) % 2 ? 0 : 1.5; x < 450; x += 3) { g.fillStyle = "rgba(10,30,70,.07)"; g.fillRect(x, y, 1, 1); g.fillStyle = "rgba(255,255,255,.10)"; g.fillRect(x + 1, y + 1, 1, 1); }
  // cuello y costura de los hombros
  g.strokeStyle = "rgba(20,40,80,.22)"; g.lineWidth = 1; g.setLineDash([4, 3]); g.beginPath(); g.ellipse(C, -150, 330, 190, 0, 0, 6.3); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.ellipse(C, -34, 96, 62, 0, 0, 6.3); g.fillStyle = MARINO; g.fill();
  g.beginPath(); g.ellipse(C, -34, 90, 56, 0, 0, 6.3); g.strokeStyle = "#f4f7fa"; g.lineWidth = 2.2; g.stroke();
  g.beginPath(); g.ellipse(C, -34, 84, 50, 0, 0, 6.3); g.fillStyle = "#0a0d18"; g.fill();
  g.strokeStyle = "rgba(255,255,255,.14)"; g.lineWidth = 1; for (let a = 20; a < 160; a += 5) { const r = T.rad(a); g.beginPath(); g.moveTo(C + Math.cos(r) * 86, -34 + Math.sin(r) * 52); g.lineTo(C + Math.cos(r) * 95, -34 + Math.sin(r) * 61); g.stroke(); }
  g.restore();
  imagenes.tela = c;

  // pliegues y luz de la tela: van por encima de los números, que así parecen estampados
  { const n = 150, k = T.lienzo(n, n), gk = T.g(k), im = gk.createImageData(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const X3 = x * 3, Y3 = y * 3;
      let v = 0.55 * Math.sin(X3 / 34 + 1.4 * Math.sin(Y3 / 95) + 0.6) + 0.3 * Math.sin((X3 + Y3 * 0.6) / 61 + 2) + 0.22 * Math.sin(Y3 / 44 - X3 / 130);
      v += -0.5 * Math.max(0, Math.hypot(X3 - 225, Y3 - 225) - 150) / 75;      // más oscuro hacia el borde
      v += 0.35 * Math.max(0, 1 - Math.hypot(X3 - 150, Y3 - 120) / 220);       // luz de arriba a la izquierda
      const i = (y * n + x) * 4, claro = v > 0;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = claro ? 255 : 6; im.data[i + 2] = claro ? 255 : 30;
      im.data[i + 3] = Math.min(150, Math.abs(v) * (claro ? 46 : 78));
    }
    gk.putImageData(im, 0, 0); imagenes.pliegues = k; }
  // brillo que corre con la muñeca
  { const k = T.lienzo(600, 600), gk = T.g(k); gk.fillStyle = T.lineal(gk, 120, 0, 480, 600, [[0, "rgba(255,255,255,0)"], [0.4, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.16)"], [0.6, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); gk.fillRect(0, 0, 600, 600); imagenes.brillo = RT_tercio(k); }

  // ---------- números estampados con vivo blanco cosido ----------
  const medida = T.g(T.lienzo(10, 10)); medida.font = '100px "anton"';
  const m0 = medida.measureText("0123456789"), ALTO = 150, TAM = (ALTO / (m0.actualBoundingBoxAscent + m0.actualBoundingBoxDescent)) * 100, SUBE = (m0.actualBoundingBoxAscent * TAM) / 100;
  medida.font = `${TAM}px "anton"`;
  const PAD = 13, DW = Math.ceil(Math.max(...[..."0123456789"].map((d) => medida.measureText(d).width))) + 2 * PAD, DH = ALTO + 2 * PAD;
  for (let d = 0; d < 10; d++) {
    const k = T.lienzo(DW, DH), gk = T.g(k), s = String(d);
    gk.font = `${TAM}px "anton"`; gk.textAlign = "center"; gk.textBaseline = "alphabetic"; gk.lineJoin = "round";
    const x = DW / 2, y = PAD + SUBE;
    gk.save(); gk.shadowColor = "rgba(0,10,40,.45)"; gk.shadowBlur = 5; gk.shadowOffsetX = 1.5; gk.shadowOffsetY = 3; gk.strokeStyle = "#f7f9fc"; gk.lineWidth = 13; gk.strokeText(s, x, y); gk.restore();
    gk.strokeStyle = "#7f8ca3"; gk.lineWidth = 8; gk.setLineDash([4, 3]); gk.strokeText(s, x, y); gk.setLineDash([]);
    gk.strokeStyle = "#f7f9fc"; gk.lineWidth = 6; gk.strokeText(s, x, y);
    gk.fillStyle = MARINO; gk.fillText(s, x, y);
    // el estampado: trama fina y un filo de luz arriba a la izquierda
    const tinta = T.lienzo(DW, DH), gt = T.g(tinta); gt.font = gk.font; gt.textAlign = "center"; gt.fillStyle = "#fff"; gt.fillText(s, x, y);
    gt.globalCompositeOperation = "source-in"; gt.fillStyle = T.lineal(gt, 0, 0, DW, DH, [[0, "rgba(120,150,220,.30)"], [0.45, "rgba(120,150,220,0)"], [1, "rgba(0,0,0,.30)"]]); gt.fillRect(0, 0, DW, DH);
    gt.globalCompositeOperation = "source-atop"; for (let yy = 0; yy < DH; yy += 3) for (let xx = (yy / 3) % 2 ? 0 : 1.5; xx < DW; xx += 3) { gt.fillStyle = "rgba(255,255,255,.07)"; gt.fillRect(xx, yy, 1, 1); }
    gk.drawImage(tinta, 0, 0);
    imagenes[`d${d}`] = k;
  }

  // ---------- roseta bordada (dibujo propio: doce puntas de hilo dorado, sin cara) ----------
  { const t = 76, k = T.lienzo(t, t), gk = T.g(k), m = t / 2;
    T.conSombra(gk, () => { T.disco(gk, m, m, 15); gk.fillStyle = "#000"; gk.fill(); }, { blur: 3, dx: 1, dy: 2, color: "rgba(0,10,40,.5)" });
    for (let a = 0; a < 360; a += 30) T.girado(gk, a, () => {
      gk.beginPath(); gk.moveTo(m - 5.5, m - 13); gk.quadraticCurveTo(m - 2.4, m - 24, m, m - 34); gk.quadraticCurveTo(m + 2.4, m - 24, m + 5.5, m - 13); gk.closePath();
      gk.fillStyle = a % 60 ? "#e0a82a" : "#f6cf55"; gk.fill(); gk.strokeStyle = "#8a5d08"; gk.lineWidth = 0.7; gk.stroke();
      gk.strokeStyle = "rgba(255,245,200,.7)"; gk.lineWidth = 0.6; for (const dx of [-2, 0, 2]) { gk.beginPath(); gk.moveTo(m + dx, m - 14); gk.lineTo(m + dx * 0.3, m - 29); gk.stroke(); }
    }, m, m);
    T.disco(gk, m, m, 14.5); gk.fillStyle = T.radial(gk, m, m, 15, [[0, "#ffe89a"], [0.6, "#eab830"], [1, "#a8780f"]], m - 4, m - 5); gk.fill(); gk.strokeStyle = "#8a5d08"; gk.lineWidth = 0.8; gk.stroke();
    gk.setLineDash([2, 1.6]); gk.strokeStyle = "rgba(255,250,220,.85)"; gk.lineWidth = 1; for (const r of [11, 7, 3.4]) { T.disco(gk, m, m, r); gk.stroke(); } gk.setLineDash([]);
    imagenes.roseta = k; }
  { const k = T.lienzo(120, 120), gk = T.g(k); gk.fillStyle = T.radial(gk, 60, 60, 60, [[0, "rgba(255,225,120,.55)"], [0.5, "rgba(255,215,100,.18)"], [1, "rgba(255,210,90,0)"]]); gk.fillRect(0, 0, 120, 120); imagenes.halo = k; }

  // ---------- papelitos (cada capa se repite cada 450 px de alto) ----------
  const papeles = (cuantos, tam, semilla, colores, sombra = 0.28) => {
    const k = T.lienzo(450, 900), gk = T.g(k), r = T.azar(semilla);
    for (let i = 0; i < cuantos; i++) {
      const x = 12 + r() * 426, y = r() * 450, a = r() * 6.28, w = tam * (0.7 + r() * 0.6), h = tam * (1.2 + r() * 0.8) * (0.35 + r() * 0.65), col = colores[Math.floor(r() * colores.length)];
      for (const oy of [0, 450, -450]) {
        gk.save(); gk.translate(x, y + oy); gk.rotate(a);
        gk.shadowColor = `rgba(0,15,50,${sombra})`; gk.shadowBlur = tam * 0.5; gk.shadowOffsetX = tam * 0.25; gk.shadowOffsetY = tam * 0.5;
        gk.fillStyle = col; gk.fillRect(-w / 2, -h / 2, w, h); gk.shadowColor = "transparent";
        gk.fillStyle = "rgba(255,255,255,.35)"; gk.fillRect(-w / 2, -h / 2, w, h * 0.35); gk.fillStyle = "rgba(0,20,60,.12)"; gk.fillRect(-w / 2, h * 0.15, w, h * 0.35);
        gk.restore();
      }
    }
    return k;
  };
  const COLORES = ["#ffffff", "#8fc1ee", "#5b9bd8", "#eaf3fb", "#ffe27a"];
  imagenes.papel_lejos = papeles(26, 4.5, 3, COLORES, 0.2); imagenes.papel_medio = papeles(15, 7, 8, COLORES); imagenes.papel_cerca = papeles(7, 11, 21, COLORES, 0.34);
  imagenes.papel_fiesta = papeles(70, 7.5, 44, [...COLORES, "#ffd23f", "#ffffff", "#74acdf"]);
  // lluvia
  { const k = T.lienzo(450, 900), gk = T.g(k), r = T.azar(17);
    for (let i = 0; i < 90; i++) { const x = r() * 450, y = r() * 450, l = 14 + r() * 16; for (const oy of [0, 450]) { gk.strokeStyle = `rgba(235,245,255,${0.35 + r() * 0.3})`; gk.lineWidth = 1.3; gk.beginPath(); gk.moveTo(x, y + oy); gk.lineTo(x - l * 0.16, y + oy + l); gk.stroke(); gk.strokeStyle = "rgba(20,50,110,.18)"; gk.beginPath(); gk.moveTo(x + 1.4, y + oy); gk.lineTo(x + 1.4 - l * 0.16, y + oy + l); gk.stroke(); } }
    imagenes.lluvia = k; }
  // reflector: un resplandor que cruza de lado a lado, y la noche
  { const k = T.lienzo(420, 420), gk = T.g(k); gk.fillStyle = T.radial(gk, 210, 210, 210, [[0, "rgba(255,255,245,.50)"], [0.35, "rgba(235,245,255,.20)"], [1, "rgba(230,240,255,0)"]]); gk.fillRect(0, 0, 420, 420); imagenes.reflector = RT_tercio(k); }

  // ---------- escena ----------
  const H = "[HOUR_0_23]", GAP = -12;                       // los números se montan un poco, como en una camiseta
  const HX = { centro: Math.round(C - DW / 2), izq: Math.round(C - DW - GAP / 2), der: Math.round(C + GAP / 2) }, HY = 98;
  const ESC = 0.6, MW = Math.round(DW * ESC), MH = Math.round(DH * ESC), MY = HY + DH - 10;
  const numeros = [];
  for (const d of [1, 2]) numeros.push(X.imagen(`hd${d}`, `d${d}`, { x: HX.izq, y: HY, w: DW, h: DH, alpha: 0, extra: X.transform("alpha", RT_si(`floor(${H} / 10) == ${d}`)) }));
  for (let d = 0; d < 10; d++) numeros.push(X.imagen(`hu${d}`, `d${d}`, { x: HX.centro, y: HY, w: DW, h: DH, alpha: 0, extra: X.transform("x", `${H} >= 10 ? ${HX.der} : ${HX.centro}`) + X.transform("alpha", RT_si(`${H} % 10 == ${d}`)) }));
  for (let d = 0; d < 6; d++) numeros.push(X.imagen(`md${d}`, `d${d}`, { x: Math.round(C - MW - GAP * ESC / 2), y: MY, w: MW, h: MH, alpha: 0, extra: X.transform("alpha", RT_si(`floor([MINUTE] / 10) == ${d}`)) }));
  for (let d = 0; d < 10; d++) numeros.push(X.imagen(`mu${d}`, `d${d}`, { x: Math.round(C + GAP * ESC / 2), y: MY, w: MW, h: MH, alpha: 0, extra: X.transform("alpha", RT_si(`[MINUTE] % 10 == ${d}`)) }));
  const papel = (nombre, periodo, vaiven, fase, cuenta) => X.imagen(nombre, nombre, { x: 0, y: -450, w: 450, h: 900, alpha: cuenta ? 0 : undefined,
    extra: X.transform("y", `-450 + ${T.anim.ciclo(periodo, fase)} * 450`) + X.transform("x", `${T.anim.onda(vaiven, fase)} * 9`) + (cuenta ? X.transform("alpha", cuenta) : "") });
  const capa = (nombre, color, cuenta) => `<PartDraw ${X.attrs({ name: nombre, x: 0, y: 0, width: 450, height: 450, alpha: 0 })}><Rectangle x="0" y="0" width="450" height="450"><Fill color="${color}"/></Rectangle>${X.transform("alpha", cuenta)}</PartDraw>`;
  const marino = (nombre, x, y, w, tam, contenido) => X.texto(nombre, x, y, w, tam + 4, contenido, { fuente: "dorsal", tam, color: MARINO, alinear: "CENTER", espaciado: 0.06 });
  const partes = [X.imagen("tela", "tela"),
    X.imagen("halo", "halo", { x: C - 55, y: -3, w: 110, h: 110, extra: X.transform("alpha", `150 + ${T.anim.onda(4)} * 100`) }),
    X.imagen("roseta", "roseta", { x: C - 33, y: 19, w: 66, h: 66, extra: X.transform("angle", `360 * ${T.anim.ciclo(60)}`) }),
    marino("fecha", C - 110, 85, 220, 19, X.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true)),
    ...numeros,
    marino("pasos", C - 100, 373, 200, 17, X.plantilla("%d PASOS", ["[STEP_COUNT]"])),
    X.imagen("pliegues", "pliegues"),
    X.imagen("brillo", "brillo", { x: -75, y: -75, w: 600, h: 600, extra: X.gyro(1.6, 1.2) }),
    capa("mojada", "#0A1E46", T.clima.alfa([T.clima.LLUVIA, T.clima.TORMENTA], 45)),
    capa("noche", "#050B24", T.luz.noche(125)),
    X.imagen("reflector", "reflector", { x: 15, y: -150, w: 420, h: 420, alpha: 0, extra: X.transform("x", `15 + ${T.anim.onda(20)} * 190`) + X.transform("alpha", T.luz.noche(230)) }),
    papel("papel_lejos", 12, 6, 0), papel("papel_medio", 6, 5, 0.3), papel("papel_cerca", 4, 4, 0.6),
    papel("papel_fiesta", 5, 10, 0.15, RT_si("[STEP_PERCENT] >= 100")),
    T.clima.capa("lluvia_g", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { y: -450, h: 900, dy: 450, ciclo: T.anim.ciclo(1) })]),
  ];
  const ambiente = [
    X.texto("hora_amb", C - 120, 118, 240, 116, X.plantilla("%d", [H]), { fuente: "dorsal", tam: 108, color: "#74ACDF", alinear: "CENTER" }),
    X.texto("min_amb", C - 100, 246, 200, 76, X.plantilla("%02d", ["[MINUTE]"]), { fuente: "dorsal", tam: 68, color: "#C8D4E0", alinear: "CENTER" }),
  ];
  return {
    ficha: { nombre: "Albiceleste", descripcion: "La espalda de una camiseta celeste y blanca: la hora es el número grande cosido y los minutos, el de abajo. Caen papelitos en tres planos (y una lluvia de ellos cuando llegás a la meta de pasos), la roseta bordada gira y late, la tela brilla al mover la muñeca, de noche pasa el resplandor de los reflectores y si llueve, llueve sobre la camiseta.", estilo: "Animada", acento: "#74ACDF" },
    tipo: "DIGITAL", comentario: "Camiseta de bastones: números estampados por imágenes, papelitos en capas que caen, roseta que gira, brillo con giroscopio, reflector de noche y lluvia según el clima (Anton, licencia OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { dorsal: { archivo: "anton.ttf", texto: "0123456789 .PASOABCDEFGHIJKLMNÑQRTUVWXYZÁÉÍÓÚabcdefghijklmnñopqrstuvwxyzáéíóú" } },
  };
});
