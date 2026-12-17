// Vúmetro: el frente de un amplificador de alta fidelidad. Panel de vidrio negro con dos medidores retroiluminados
// en celeste: la aguja de la izquierda marca las horas (0 a 12) y la de la derecha los minutos (0 a 60).
T.cara("vumetro", () => {
  const C = T.C, imagenes = {};
  const MED = [{ x: 38, rot: "HORAS", max: 12, paso: 1, grande: 2, fino: 0.5 }, { x: 232, rot: "MINUTOS", max: 60, paso: 5, grande: 10, fino: 1 }];
  const MY = 132, MW = 180, MH = 112, EJE = 272, RE = 100;   // ventana visible, eje de la aguja y radio de la escala
  const tinta = "#07121c";

  // ---------- las caras de los medidores (van debajo de las agujas) ----------
  const f = T.lienzo(), gf = T.g(f);
  for (const m of MED) {
    const cx = m.x + MW / 2;
    gf.save(); gf.beginPath(); gf.rect(m.x - 2, MY - 2, MW + 4, MH + 24); gf.clip();
    // la lamparita está abajo, detrás de la tapa: de ahí sale la luz
    gf.fillStyle = T.radial(gf, cx, MY + MH + 6, 190, [[0, "#f2fcff"], [0.22, "#b9ecff"], [0.5, "#63c1f0"], [0.8, "#2a86c8"], [1, "#165a96"]]); gf.fillRect(m.x - 2, MY - 2, MW + 4, MH + 24);
    const ang = (v) => -45 + (v / m.max) * 90;
    // zona roja: el último sexto de la escala
    gf.strokeStyle = "#d3261c"; gf.lineWidth = 6; gf.beginPath(); gf.arc(cx, EJE, RE - 5, T.rad(ang(m.max * 5 / 6) - 90), T.rad(45 - 90)); gf.stroke();
    gf.strokeStyle = tinta; gf.lineWidth = 1.3; gf.beginPath(); gf.arc(cx, EJE, RE, T.rad(-45 - 90), T.rad(45 - 90)); gf.stroke();
    for (let v = 0; v <= m.max + 1e-6; v += m.fino) {
      const esGrande = Math.abs(v / m.grande - Math.round(v / m.grande)) < 1e-6, esPaso = Math.abs(v / m.paso - Math.round(v / m.paso)) < 1e-6;
      T.girado(gf, ang(v), () => { gf.fillStyle = tinta; const w = esGrande ? 1.8 : esPaso ? 1.2 : 0.7, l = esGrande ? 11 : esPaso ? 8 : 4.5; gf.fillRect(cx - w / 2, EJE - RE - l, w, l); }, cx, EJE);
      if (esGrande) { const [x, y] = T.pol(RE + 17, ang(v), cx, EJE); T.texto(gf, String(Math.round(v)), x, y + 0.5, { fuente: "barlow600", tam: 11.5, color: v > m.max * 5 / 6 - 1e-6 ? "#a3150d" : tinta }); }
    }
    T.texto(gf, m.rot, cx, MY + 76, { fuente: "barlow600", tam: 10.5, color: tinta, espaciado: 3.4 });
    T.texto(gf, m.max === 12 ? "× 1 h" : "× 1 min", cx, MY + 91, { fuente: "barlow500", tam: 7, color: "rgba(7,18,28,.75)", espaciado: 1 });
    gf.restore();
  }
  T.grano(f, 3, 71);
  imagenes.fondo = f;

  // ---------- el panel de vidrio negro (va por encima de las agujas, con dos huecos) ----------
  const c = T.lienzo(), g = T.g(c);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, C, 250, [[0, "#111214"], [0.7, "#070708"], [1, "#020202"]], C - 80, C - 100); g.fill();
  g.save(); T.disco(g, C, C, 217); g.clip();
  g.fillStyle = T.lineal(g, 40, 0, 330, 450, [[0, "rgba(255,255,255,.085)"], [0.3, "rgba(255,255,255,.03)"], [0.31, "rgba(255,255,255,0)"], [0.7, "rgba(255,255,255,0)"], [0.71, "rgba(255,255,255,.035)"], [0.86, "rgba(255,255,255,0)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  // aro de aluminio
  T.cepilladoCircular(g, 217, 225, { base: "#aab0b5", lineas: 30 });
  g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1; T.disco(g, C, C, 216.5); g.stroke();
  // rótulos iluminados en verde
  const verde = (s, x, y, o) => { g.save(); g.shadowColor = "rgba(60,255,150,.85)"; g.shadowBlur = o.brillo ?? 6; T.texto(g, s, x, y, { color: "#b6ffd0", ...o }); g.restore(); };
  verde("VÚMETRO", C, 88, { fuente: "jost400", tam: 18, espaciado: 7, brillo: 8 });
  verde("ALTA FIDELIDAD · ESTÉREO", C, 109, { fuente: "inter500", tam: 6.4, espaciado: 2.6, color: "#8fe3ac", brillo: 4 });
  verde("NIVEL", 128, 378, { fuente: "inter500", tam: 6.2, espaciado: 2.2, color: "#8fe3ac", brillo: 4 });
  verde("ENTRADA", 322, 378, { fuente: "inter500", tam: 6.2, espaciado: 2.2, color: "#8fe3ac", brillo: 4 });
  // perillas cromadas moleteadas
  for (const [x, giro] of [[128, -35], [322, 40]]) {
    const y = 338, r = 25;
    T.conSombra(g, () => { T.disco(g, x, y, r); g.fillStyle = "#000"; g.fill(); }, { blur: 9, dx: 3, dy: 5, color: "rgba(0,0,0,.9)" });
    T.disco(g, x, y, r); g.fillStyle = T.metal(g, x - r, y - r, 2 * r, 2 * r, T.ACERO); g.fill();
    for (let k = 0; k < 72; k++) T.girado(g, k * 5, () => { g.fillStyle = k % 2 ? "rgba(0,0,0,.42)" : "rgba(255,255,255,.35)"; g.fillRect(x - 0.6, y - r, 1.2, 5); }, x, y);
    T.disco(g, x, y, r - 5); g.fillStyle = T.conico(g, x, y, -45, [[0, "#fbfbfc"], [0.1, "#b4b9be"], [0.25, "#eceef0"], [0.38, "#8b9298"], [0.5, "#f4f5f6"], [0.62, "#9da3a9"], [0.75, "#e6e8ea"], [0.88, "#848b91"], [1, "#fbfbfc"]]); g.fill();
    g.strokeStyle = "rgba(0,0,0,.3)"; g.lineWidth = 0.8; T.disco(g, x, y, r - 5); g.stroke();
    T.girado(g, giro, () => { g.fillStyle = "#16181a"; T.caja(g, x - 1.1, y - r + 6.5, 2.2, 10, 1); g.fill(); }, x, y);
  }
  // ventanita de la hora
  const H = { x: C - 47, y: 321, w: 94, h: 34 };
  T.caja(g, H.x - 2, H.y - 2, H.w + 4, H.h + 4, 5); g.fillStyle = T.lineal(g, H.x, H.y, H.x + H.w, H.y + H.h, [[0, "#1c1d20"], [1, "#55585c"]]); g.fill();
  T.hundido(g, (m = 0) => T.caja(g, H.x - m, H.y - m, H.w + 2 * m, H.h + 2 * m, 3.5), { fondo: "#020604", prof: 2.5 });
  // marcos de los medidores y los huecos
  for (const m of MED) {
    T.caja(g, m.x - 5, MY - 5, MW + 10, MH + 32, 7); g.fillStyle = T.lineal(g, m.x, MY, m.x + MW, MY + MH + 30, [[0, "#f3f4f5"], [0.25, "#8d9399"], [0.55, "#3d4146"], [0.8, "#b9bec2"], [1, "#4b4f54"]]); g.fill();
    T.caja(g, m.x - 2.5, MY - 2.5, MW + 5, MH + 27, 5); g.fillStyle = "#050506"; g.fill();
    // tapa de abajo, que esconde el eje
    g.fillStyle = T.lineal(g, 0, MY + MH, 0, MY + MH + 22, [[0, "#232528"], [0.15, "#131416"], [1, "#0a0a0b"]]); T.caja(g, m.x, MY + MH, MW, 22, [0, 0, 3, 3]); g.fill();
    g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(m.x, MY + MH, MW, 0.8);
    T.disco(g, m.x + MW / 2, MY + MH + 11, 3.2); g.fillStyle = T.metal(g, m.x + MW / 2 - 3, MY + MH + 8, 6, 6, T.ACERO); g.fill(); // tornillo de ajuste a cero
    g.fillStyle = "#111"; g.fillRect(m.x + MW / 2 - 2.6, MY + MH + 10.6, 5.2, 0.9);
    // el hueco
    g.save(); g.globalCompositeOperation = "destination-out"; T.caja(g, m.x, MY, MW, MH, [3, 3, 0, 0]); g.fill(); g.restore();
    // sombra del marco y reflejo del vidrio sobre la cara
    g.save(); T.caja(g, m.x, MY, MW, MH, [3, 3, 0, 0]); g.clip();
    g.fillStyle = T.lineal(g, 0, MY, 0, MY + 16, [[0, "rgba(0,0,0,.5)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(m.x, MY, MW, 16);
    g.fillStyle = T.lineal(g, m.x, 0, m.x + 12, 0, [[0, "rgba(0,0,0,.4)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(m.x, MY, 12, MH);
    g.fillStyle = T.lineal(g, m.x + MW - 8, 0, m.x + MW, 0, [[0, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.25)"]]); g.fillRect(m.x + MW - 8, MY, 8, MH);
    g.fillStyle = T.lineal(g, m.x, MY, m.x + MW * 0.6, MY + MH, [[0, "rgba(255,255,255,.22)"], [0.3, "rgba(255,255,255,.06)"], [0.31, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(m.x, MY, MW, MH);
    g.restore();
  }
  imagenes.panel = c;

  // ---------- aguja ----------
  const TAM = 236, aguja = T.chica(TAM, (gx, m) => {
    gx.fillStyle = "#0b0b0c"; T.poligono(gx, [[m - 0.45, m - 112], [m + 0.45, m - 112], [m + 1.1, m], [m - 1.1, m]]); gx.fill();
    gx.fillStyle = "#c2261c"; T.poligono(gx, [[m - 0.45, m - 112], [m + 0.45, m - 112], [m + 0.62, m - 92], [m - 0.62, m - 92]]); gx.fill(); // la punta roja
  }, { sombraBlur: 1.8, sombraAlfa: 0.38 });
  imagenes.aguja = aguja.img; imagenes.aguja_s = aguja.sombra;

  // ---------- XML ----------
  const luz = "#9DFFC0", hora = T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const partes = [T.xml.imagen("fondo", "fondo"),
    ...T.xml.giro("horas", "aguja", MED[0].x + MW / 2, EJE, TAM, "-45 + [HOUR_0_11_MINUTE] * 7.5", { sombra: "aguja_s", dx: 3, dy: 4 }),
    ...T.xml.giro("minutos", "aguja", MED[1].x + MW / 2, EJE, TAM, "-45 + [MINUTE_SECOND] * 1.5", { sombra: "aguja_s", dx: 3, dy: 4 }),
    T.xml.imagen("panel", "panel"),
    T.xml.texto("hora_f", H.x, H.y + 5, H.w, 24, "88:88", { fuente: "segmentos", tam: 24, color: luz, alpha: 16 }),
    T.xml.texto("hora", H.x, H.y + 5, H.w, 24, `<OutGlow color="#B020F080" radius="5">${hora}</OutGlow>`, { fuente: "segmentos", tam: 24, color: luz })];
  const ambiente = [T.xml.texto("hora_amb", C - 120, 193, 240, 64, hora, { fuente: "segmentos", tam: 64, color: "#4E9A66" })];
  return {
    ficha: { nombre: "Vúmetro", descripcion: "El frente de un amplificador de alta fidelidad: dos medidores retroiluminados en celeste, una aguja para las horas y otra para los minutos, perillas cromadas y la hora chica en verde.", estilo: "Analógica", acento: "#63C1F0" },
    tipo: "ANALOG", comentario: "Dos vúmetros: la aguja izquierda marca las horas (0 a 12) y la derecha los minutos (0 a 60), de -45° a +45°.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { segmentos: { archivo: "dseg7.ttf", texto: "0123456789:" } },
  };
});
