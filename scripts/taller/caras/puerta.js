// Puerta: una puerta de piedra con un arco incrustado en plata. De día las líneas apenas se ven, grabadas en la roca;
// de noche brillan en blanco azulado, y más cuanto más llena está la luna. Tiemblan, destellan y pasa niebla al pie.
// Diseño propio (dos árboles de ramas en espiral, estrella de ocho puntas, runas con una frase nuestra).
T.cara("puerta", () => {
  const C = T.C, imagenes = {}, A = { x: 225, y: 178, r: 125 }, PISO = 345;
  const frase = TM_runas("LA LUNA ABRE ESTA PUERTA");

  // ---------- el dibujo (se usa tres veces: grabado, encendido y ambiente) ----------
  const espiral = (g, cx, cy, r, a0, vueltas, sentido) => { // arranca en el ángulo a0 (radianes) y se cierra hacia adentro
    const n = Math.ceil(vueltas * 28); for (let i = 0; i <= n; i++) { const f = i / n, a = a0 + sentido * f * vueltas * 6.2832, rr = r * (1 - 0.82 * f); g.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
  };
  const rama = (g, x0, y0, c1x, c1y, c2x, c2y, cx, cy, r, a0, vueltas, sentido) => {
    g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(c1x, c1y, c2x, c2y, cx + r * Math.cos(a0), cy + r * Math.sin(a0)); espiral(g, cx, cy, r, a0, vueltas, sentido); g.stroke();
  };
  const estrella = (g, x, y, r, r2, puntas = 8) => { g.beginPath(); for (let i = 0; i < puntas * 2; i++) { const [px, py] = T.pol(i % 2 ? r2 : r, (i * 180) / puntas, x, y); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.stroke(); };
  const dibujo = (g, grosor = 1, conRunas = true) => {
    g.lineCap = "round"; g.lineJoin = "round";
    const L = (w) => { g.lineWidth = w * grosor; };
    // arco de tres filetes y columnas
    L(1.8); for (const r of [A.r, A.r - 13]) { g.beginPath(); g.arc(A.x, A.y, r, Math.PI, 0); g.stroke(); }
    L(0.9); g.beginPath(); g.arc(A.x, A.y, A.r + 5, Math.PI, 0); g.stroke();
    if (conRunas) { const col = g.strokeStyle; T.textoArco(g, frase, A.r - 6.5, 0, { fuente: "notorunic", tam: 12.5, color: col, espaciado: 3.2, cx: A.x, cy: A.y }); }
    for (const s of [-1, 1]) {
      const X = (x) => C + s * (x - C);
      L(1.8); for (const x of [342, 358]) { g.beginPath(); g.moveTo(X(x), A.y + 9); g.lineTo(X(x), PISO - 12); g.stroke(); }
      L(1.4); g.strokeRect(Math.min(X(337), X(363)), A.y, 26, 9); g.strokeRect(Math.min(X(335), X(365)), PISO - 12, 30, 12);
      L(0.8); for (let y = A.y + 22; y < PISO - 20; y += 15) { g.beginPath(); g.moveTo(X(342), y + 8); g.lineTo(X(358), y); g.stroke(); }
      // árbol: tronco y ramas que terminan en espiral
      L(2); g.beginPath(); g.moveTo(X(322), PISO); g.bezierCurveTo(X(326), 312, X(310), 270, X(318), 218); g.stroke();
      g.beginPath(); g.moveTo(X(308), PISO); g.bezierCurveTo(X(312), 318, X(320), 300, X(318), 262); g.stroke();
      L(1.5);
      const R = (x0, y0, c1x, c1y, c2x, c2y, cx, cy, r, grados, vueltas, sentido) => rama(g, X(x0), y0, X(c1x), c1y, X(c2x), c2y, X(cx), cy, r, s > 0 ? T.rad(grados) : Math.PI - T.rad(grados), vueltas, s * sentido);
      R(318, 218, 322, 180, 304, 150, 286, 152, 13, 200, 1.4, 1);      // la más alta, hacia el centro
      R(318, 232, 300, 214, 286, 200, 270, 190, 10, 30, 1.3, -1);     // baja, hacia el centro
      R(318, 226, 330, 196, 330, 170, 318, 132, 10, 80, 1.3, 1);     // derecho arriba
      R(316, 250, 300, 240, 296, 226, 300, 212, 7, 60, 1.2, -1);
      R(319, 205, 312, 180, 296, 172, 300, 118, 8, 90, 1.2, -1);
      // hojas
      L(1); for (const [x, y, a] of [[306, 170, -50], [326, 190, 40], [298, 196, -70], [327, 160, 30], [310, 142, -30], [292, 132, -60], [322, 245, 60], [304, 232, -80]]) {
        g.save(); g.translate(X(x), y); g.rotate(T.rad(s * a)); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(3.4, -5, 0, -10); g.quadraticCurveTo(-3.4, -5, 0, 0); g.stroke(); g.restore(); }
    }
    // la junta de las dos hojas y el umbral
    L(0.7); g.beginPath(); g.moveTo(C, A.y - A.r + 15); g.lineTo(C, 92); g.moveTo(C, 138); g.lineTo(C, 216); g.moveTo(C, 318); g.lineTo(C, PISO); g.stroke();
    L(1.6); g.beginPath(); g.moveTo(78, PISO); g.lineTo(372, PISO); g.stroke();
    L(1); g.beginPath(); g.moveTo(70, PISO + 9); g.lineTo(380, PISO + 9); g.moveTo(64, PISO + 19); g.lineTo(386, PISO + 19); g.stroke();
    // estrella de ocho puntas con rayos, y una guirnalda de estrellitas
    L(1.5); estrella(g, C, 115, 19, 7); L(0.9); estrella(g, C, 115, 9, 4);
    for (let a = 22.5; a < 360; a += 45) { const [x0, y0] = T.pol(13, a, C, 115), [x1, y1] = T.pol(25, a, C, 115); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
    L(1); for (const a of [-58, -40, -22, 22, 40, 58]) { const [x, y] = T.pol(96, a, A.x, A.y); estrella(g, x, y, 5.5, 1.8, 4); }
  };

  // ---------- la roca, con el dibujo apenas grabado ----------
  const c = T.lienzo(), g = T.g(c), az = T.azar(19);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, 200, 170, 300, [[0, "#3a424c"], [0.55, "#2a3038"], [1, "#14171c"]]); g.fill();
  TM_textura(c, { escala: 48, amp: 20, semilla: 4, oct: 5, ey: 1.6 });
  TM_textura(c, { escala: 4, amp: 7, semilla: 6, oct: 2 });
  g.save(); T.disco(g, C, C, 225); g.clip();
  // la losa de la puerta: un poco más lisa y clara que la pared
  const losa = () => { g.beginPath(); g.moveTo(108, PISO); g.lineTo(108, A.y); g.arc(A.x, A.y, 117, Math.PI, 0); g.lineTo(342, PISO); g.closePath(); };
  losa(); g.fillStyle = "rgba(150,165,185,.09)"; g.fill();
  g.save(); losa(); g.clip(); g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 8; g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 10; losa(); g.stroke(); g.restore();
  // vetas y grietas
  for (let i = 0; i < 16; i++) { let x = az() * 450, y = az() * 450; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += 8 + az() * 22; y += (az() - 0.45) * 16; g.lineTo(x, y); } g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 1.4; g.stroke(); g.translate(0.8, 1); g.strokeStyle = "rgba(190,205,225,.10)"; g.lineWidth = 0.8; g.stroke(); g.translate(-0.8, -1); }
  // musgo al pie
  g.fillStyle = T.lineal(g, 0, 330, 0, 450, [[0, "rgba(60,90,50,0)"], [1, "rgba(60,90,50,.35)"]]); g.fillRect(0, 330, 450, 120);
  // el dibujo grabado: surco oscuro y filo claro
  g.save(); g.translate(-0.9, -1); g.strokeStyle = "rgba(5,7,10,.7)"; dibujo(g, 1.25); g.restore();
  g.strokeStyle = "rgba(168,184,204,.62)"; dibujo(g, 0.95);
  g.save(); g.translate(0.5, 0.6); g.strokeStyle = "rgba(225,236,250,.22)"; dibujo(g, 0.4); g.restore();
  g.fillStyle = T.radial(g, C, C, 225, [[0.7, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.6)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  imagenes.roca = c;

  // ---------- el dibujo encendido ----------
  const e = T.lienzo(), ge = T.g(e);
  ge.save(); ge.shadowColor = "#3f9cff"; ge.shadowBlur = 14; ge.strokeStyle = "#6fb8ff"; dibujo(ge, 1.5); ge.shadowBlur = 7; dibujo(ge, 1.2); ge.restore();
  ge.save(); ge.shadowColor = "#bfe4ff"; ge.shadowBlur = 3; ge.strokeStyle = "#f2faff"; dibujo(ge, 0.9); ge.restore();
  imagenes.plata = e;
  // luz de luna que baña la losa
  const ba = T.lienzo(), gba = T.g(ba);
  gba.save(); gba.beginPath(); gba.moveTo(108, PISO); gba.lineTo(108, A.y); gba.arc(A.x, A.y, 117, Math.PI, 0); gba.lineTo(342, PISO); gba.closePath(); gba.clip();
  gba.fillStyle = T.radial(gba, C, 150, 230, [[0, "rgba(120,180,255,.22)"], [0.6, "rgba(80,140,230,.10)"], [1, "rgba(60,110,200,0)"]]); gba.fillRect(0, 0, 450, 450); gba.restore();
  imagenes.banio = TM_chico(ba, 2);
  // destello
  const d = T.lienzo(30, 30), gd = T.g(d);
  gd.fillStyle = T.radial(gd, 15, 15, 15, [[0, "rgba(255,255,255,.9)"], [0.25, "rgba(170,215,255,.45)"], [1, "rgba(120,180,255,0)"]]); gd.fillRect(0, 0, 30, 30);
  gd.strokeStyle = "rgba(255,255,255,.95)"; gd.lineWidth = 1; gd.beginPath(); gd.moveTo(15, 1); gd.lineTo(15, 29); gd.moveTo(1, 15); gd.lineTo(29, 15); gd.stroke();
  imagenes.destello = d;
  // niebla que pasa al pie (se repite cada 450)
  const ni = T.lienzo(450, 80), gni = T.g(ni), azn = T.azar(8); gni.scale(0.5, 0.5);
  for (let i = 0; i < 16; i++) { const x = azn() * 450, y = 70 + azn() * 60, rx = 60 + azn() * 90, ry = 22 + azn() * 22; for (const o of [-450, 0, 450, 900]) { gni.save(); gni.translate(x + o, y); gni.scale(1, ry / rx); gni.fillStyle = T.radial(gni, 0, 0, rx, [[0, "rgba(190,210,235,.20)"], [0.45, "rgba(190,210,235,.10)"], [1, "rgba(190,210,235,0)"]]); T.disco(gni, 0, 0, rx); gni.fill(); gni.restore(); } }
  imagenes.niebla = ni;
  const nb = T.lienzo(), gnb = T.g(nb); T.disco(gnb, C, C, 225); gnb.fillStyle = T.lineal(gnb, 0, 60, 0, 450, [[0, "rgba(170,185,205,.25)"], [1, "rgba(170,185,205,.6)"]]); gnb.fill(); imagenes.bruma = nb;

  // ---------- ambiente ----------
  const am = T.lienzo(), ga = T.g(am);
  ga.strokeStyle = "#2e4862"; dibujo(ga, 0.55, false);
  imagenes.amb = am;

  // ---------- partes ----------
  const LLENA = "clamp(1 - abs([MOON_PHASE_POSITION] - 14) / 14, 0, 1)";
  const NOCHE = `(1 - ${T.luz.DIA})`;
  const hora = T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const brillo = (s) => `<OutGlow color="#C03F9CFF" radius="8">${s}</OutGlow>`;
  const destellos = [[C, 115, 5, 0], [286, 152, 4, 0.3], [164, 152, 6, 0.55], [300, 118, 3, 0.8], [150, 118, 5, 0.15], [C, A.y - A.r, 10, 0.6], [350, PISO - 12, 4, 0.4], [100, A.y, 6, 0.9]]
    .map(([x, y, p, f], i) => T.xml.imagen("destello" + i, "destello", { x: x - 15, y: y - 15, w: 30, h: 30, alpha: 0, extra: T.xml.transform("alpha", `clamp(${T.anim.onda(p, f)} * 900 - 640, 0, 255)`) }));
  const FASES = ["LUNA NUEVA", "LUNA CRECIENTE", "CUARTO CRECIENTE", "GIBOSA CRECIENTE", "LUNA LLENA", "GIBOSA MENGUANTE", "CUARTO MENGUANTE", "LUNA MENGUANTE"];
  const partes = [
    T.xml.imagen("roca", "roca"),
    // de noche se enciende; con luna nueva queda en un tercio y con luna llena, entero
    T.xml.grupo("plata_g", [T.xml.imagen("banio", "banio"), T.xml.imagen("plata", "plata"), ...destellos],
      { alpha: 0, extra: T.xml.transform("alpha", `${NOCHE} * (0.34 + 0.66 * ${LLENA}) * (228 + 27 * ${T.anim.onda(6)})`) }),
    T.xml.cinta("niebla", "niebla", { x: -450, y: 312, w: 900, h: 160, dx: 450, ciclo: T.anim.ciclo(30) }),
    T.xml.cinta("niebla2", "niebla", { x: -450, y: 340, w: 900, h: 160, dx: 450, ciclo: T.anim.ciclo(20, 0.5), alpha: 150 }),
    T.clima.capa("bruma_g", [T.clima.NIEBLA, 2], [T.xml.imagen("bruma", "bruma")], 140),
    ...TM_precipitacion(imagenes, { lluvia: { color: "170,195,230", n: 180 } }),
    T.xml.texto("hora_d", C - 90, 226, 180, 64, hora, { fuente: "fina", tam: 60, color: "#CBD6E2", extra: T.xml.transform("alpha", T.luz.dia()) }),
    T.xml.texto("hora_n", C - 90, 226, 180, 64, brillo(hora), { fuente: "fina", tam: 60, color: "#EAF6FF", alpha: 0, extra: T.xml.transform("alpha", T.luz.noche()) }),
    T.xml.texto("fecha", C - 80, 294, 160, 20, T.xml.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), { fuente: "fina", tam: 15, color: "#8FA2B6", espaciado: 0.18 }),
    ...FASES.map((f, i) => T.xml.texto("fase" + i, C - 110, 382, 220, 16, f, { fuente: "fina", tam: 12.5, color: "#A9BDD2", espaciado: 0.3, alpha: 0, extra: T.xml.transform("alpha", `[MOON_PHASE_TYPE] == ${i} ? 255 : 0`) })),
  ];
  const ambiente = [T.xml.imagen("amb", "amb"), T.xml.texto("hora_amb", C - 90, 226, 180, 64, hora, { fuente: "fina", tam: 60, color: "#A9C2DA" })];
  return {
    ficha: { nombre: "Puerta", descripcion: "Una puerta de piedra con un arco, dos árboles y una estrella incrustados en plata. De día el dibujo apenas se adivina en la roca; de noche brilla en blanco azulado, y más cuanto más llena está la luna. Titila, destella y pasa niebla al pie. Abajo dice en qué fase está la luna.", estilo: "Animada", acento: "#8FC8FF" },
    tipo: "DIGITAL", comentario: "Dibujo de líneas en dos capas (grabado y encendido): la encendida depende de la hora y de [MOON_PHASE_POSITION]. Destellos y niebla por cuenta. Runas: frase propia (Noto Sans Runic, OFL). Letra: Jost (OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { fina: { archivo: "jost300.ttf", texto: "0123456789:° .ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ" } },
  };
});
