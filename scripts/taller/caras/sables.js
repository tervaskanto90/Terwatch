// Sables: dos hojas de energía hacen de agujas (azul la de las horas, roja la de los minutos) con el núcleo blanco y un
// resplandor que zumba; una chispa da la vuelta marcando los segundos. De fondo, estrellas que derivan en dos planos y
// el horizonte de un planeta: de día asoma el sol por el borde, de noche se ve la luna según su fase. Con lluvia caen
// rayas finas, con tormenta relampaguea y con poca batería las hojas titilan.
T.cara("sables", () => {
  const C = T.C, imagenes = {}, X = T.xml;

  // ---------- cielo (a media resolución) y estrellas en dos tiras que derivan ----------
  const f = T.lienzo(225, 225), gf = T.g(f);
  gf.fillStyle = T.lineal(gf, 0, 0, 0, 225, [[0, "#020308"], [0.6, "#050a1c"], [1, "#0a1230"]]); gf.fillRect(0, 0, 225, 225);
  for (const [x, y, r, col] of [[55, 60, 95, "rgba(80,45,170,.36)"], [175, 105, 85, "rgba(20,100,180,.3)"], [125, 28, 62, "rgba(170,45,100,.2)"], [30, 150, 60, "rgba(20,120,130,.16)"]]) { gf.fillStyle = T.radial(gf, x, y, r, [[0, col], [1, "rgba(0,0,0,0)"]]); gf.fillRect(0, 0, 225, 225); }
  imagenes.cielo = f;
  const estrellas = (n, semilla, tmax, amax) => {
    const c = T.lienzo(900, 450), g = T.g(c), az = T.azar(semilla);
    for (let i = 0; i < n; i++) {
      const x = az() * 450, y = az() * 450, r = 0.35 + Math.pow(az(), 3) * tmax, a = 0.25 + az() * amax, t = az();
      const col = t < 0.6 ? "255,255,255" : t < 0.8 ? "170,200,255" : "255,220,180";
      for (const o of [0, 450]) {
        if (r > 1.1) { g.fillStyle = T.radial(g, x + o, y, r * 4, [[0, `rgba(${col},${a * 0.5})`], [1, `rgba(${col},0)`]]); g.beginPath(); g.arc(x + o, y, r * 4, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = `rgba(${col},${Math.min(1, a)})`; g.beginPath(); g.arc(x + o, y, r, 0, Math.PI * 2); g.fill();
      }
    }
    return c;
  };
  imagenes.lejos = estrellas(420, 3, 0.9, 0.45);
  imagenes.cerca = estrellas(70, 8, 1.9, 0.75);

  // ---------- planeta: horizonte abajo, con su atmósfera ----------
  const PR = 560, PY = 340 + PR;
  const p = T.lienzo(), gp = T.g(p);
  gp.save(); T.disco(gp, C, C, 225); gp.clip();
  gp.fillStyle = T.radial(gp, C, PY, PR + 26, [[0, "rgba(60,140,255,0)"], [PR / (PR + 26) - 0.002, "rgba(60,140,255,0)"], [PR / (PR + 26), "rgba(120,190,255,.55)"], [1, "rgba(60,140,255,0)"]]); gp.fillRect(0, 280, 450, 170);
  T.disco(gp, C, PY, PR); gp.fillStyle = T.lineal(gp, 0, 338, 0, 450, [[0, "#16305c"], [0.12, "#0c1c3c"], [0.5, "#060d1f"], [1, "#02040a"]]); gp.fill();
  gp.save(); T.disco(gp, C, PY, PR); gp.clip();
  const azp = T.azar(21);
  for (let i = 0; i < 60; i++) { const x = azp() * 450, y = 345 + azp() * 100, w = 20 + azp() * 90; gp.fillStyle = `rgba(${azp() < 0.5 ? "90,150,220" : "10,20,40"},${0.04 + azp() * 0.07})`; gp.beginPath(); gp.ellipse(x, y, w, 2 + azp() * 5, 0, 0, Math.PI * 2); gp.fill(); }
  gp.strokeStyle = "rgba(170,215,255,.8)"; gp.lineWidth = 1.4; T.disco(gp, C, PY, PR - 0.5); gp.stroke();
  gp.restore(); gp.restore();
  imagenes.planeta = p;
  // de día: el sol asoma por el borde del planeta
  const s = T.lienzo(300, 150), gs = T.g(s);
  gs.fillStyle = T.radial(gs, 150, 100, 96, [[0, "rgba(255,255,255,1)"], [0.07, "rgba(255,244,210,.95)"], [0.22, "rgba(255,200,120,.5)"], [0.55, "rgba(120,170,255,.16)"], [1, "rgba(80,140,255,0)"]]); gs.fillRect(0, 0, 300, 150);
  gs.fillStyle = T.lineal(gs, 0, 96, 300, 96, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.9)"], [1, "rgba(255,255,255,0)"]]); gs.fillRect(0, 98.8, 300, 2.4);
  imagenes.sol = s;
  // la luna (se ve más cuanto más llena)
  const l = T.lienzo(60, 60), gl = T.g(l), azl = T.azar(5);
  gl.fillStyle = T.radial(gl, 30, 30, 30, [[0, "rgba(220,230,255,.35)"], [0.55, "rgba(200,215,255,.12)"], [1, "rgba(200,215,255,0)"]]); gl.fillRect(0, 0, 60, 60);
  gl.beginPath(); gl.arc(30, 30, 15, 0, Math.PI * 2); gl.fillStyle = T.radial(gl, 30, 30, 17, [[0, "#f4f1e6"], [0.7, "#d5d2c6"], [1, "#9c9a92"]], 25, 24); gl.fill();
  gl.save(); gl.clip(); for (let i = 0; i < 9; i++) { gl.fillStyle = `rgba(110,108,100,${0.15 + azl() * 0.2})`; gl.beginPath(); gl.arc(18 + azl() * 24, 18 + azl() * 24, 1 + azl() * 3.4, 0, Math.PI * 2); gl.fill(); } gl.restore();
  imagenes.luna = l;

  // ---------- aro de minutos ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let i = 0; i < 60; i++) {
    const [x, y] = T.pol(207, i * 6);
    if (i % 15 === 0) { T.girado(ga, i * 6, () => { ga.fillStyle = "rgba(225,235,255,.95)"; T.caja(ga, C - 1.6, C - 214, 3.2, 15, 1.6); ga.fill(); }); }
    else if (i % 5 === 0) { ga.fillStyle = "rgba(215,228,255,.9)"; ga.beginPath(); ga.arc(x, y, 2.6, 0, Math.PI * 2); ga.fill(); }
    else { ga.fillStyle = "rgba(170,190,235,.5)"; ga.beginPath(); ga.arc(x, y, 1.1, 0, Math.PI * 2); ga.fill(); }
  }
  imagenes.aro = a;

  // ---------- sables ----------
  const empuñadura = (g, estilo) => {
    const y0 = C - 46, y1 = C + 17, w = 13;
    const acero = [[0, "#f4f5f6"], [0.3, "#9aa1a8"], [0.55, "#3a3f45"], [0.8, "#a8aeb4"], [1, "#2c3035"]], negro = [[0, "#6a6f76"], [0.3, "#2a2d31"], [0.6, "#0c0d0f"], [0.85, "#3a3d42"], [1, "#08090a"]];
    const oro = [[0, "#fff3c4"], [0.3, "#e2c069"], [0.6, "#8a6620"], [0.85, "#f1d78a"], [1, "#6a4e16"]];
    const tramo = (ya, yb, ww, paradas, r = 1.5) => { T.caja(g, C - ww / 2, ya, ww, yb - ya, r); g.fillStyle = T.lineal(g, C - ww / 2, 0, C + ww / 2, 0, paradas); g.fill(); g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 0.6; g.stroke(); };
    tramo(y0 + 6, y1 - 5, w, estilo ? acero : negro);
    for (let y = C - 26; y < y1 - 8; y += 5.5) { g.fillStyle = estilo ? "#141618" : "#b9a05a"; g.fillRect(C - w / 2, y, w, 2.6); g.fillStyle = "rgba(255,255,255,.3)"; g.fillRect(C - w / 2 + 1.5, y, 2.6, 2.6); }
    tramo(y0, y0 + 8, w + 4, estilo ? negro : oro, 2); tramo(y0 - 3, y0 + 1, w - 3, estilo ? acero : negro, 1);
    tramo(y1 - 6, y1, w + 2.5, estilo ? negro : oro, 2.5);
    g.fillStyle = estilo ? "#ff4a3c" : "#4c9cff"; g.beginPath(); g.arc(C, C - 31, 1.7, 0, Math.PI * 2); g.fill();
  };
  const hoja = (largo, rgb, estilo) => T.aguja((g) => {
    const y0 = C - 44, y1 = C - largo;
    g.lineCap = "round";
    g.save(); g.filter = "blur(2.2px)"; g.strokeStyle = `rgba(${rgb},1)`; g.lineWidth = 10.5; g.beginPath(); g.moveTo(C, y0); g.lineTo(C, y1); g.stroke(); g.restore();
    g.strokeStyle = `rgba(${rgb},.9)`; g.lineWidth = 7; g.beginPath(); g.moveTo(C, y0); g.lineTo(C, y1); g.stroke();
    g.strokeStyle = "#ffffff"; g.lineWidth = 4.2; g.beginPath(); g.moveTo(C, y0); g.lineTo(C, y1 + 0.5); g.stroke();
    empuñadura(g, estilo);
  }, 22);
  const resplandor = (largo, rgb) => T.aguja((g) => {
    const y0 = C - 44, y1 = C - largo; g.lineCap = "round";
    g.save(); g.filter = "blur(15px)"; g.strokeStyle = `rgba(${rgb},1)`; g.lineWidth = 36; g.beginPath(); g.moveTo(C, y0 - 6); g.lineTo(C, y1); g.stroke(); g.restore();
    g.save(); g.filter = "blur(6px)"; g.strokeStyle = `rgba(${rgb},1)`; g.lineWidth = 18; g.beginPath(); g.moveTo(C, y0 - 2); g.lineTo(C, y1); g.stroke(); g.restore();
  }, 120);
  const AZUL = "60,140,255", ROJO = "255,50,40";
  const H = hoja(122, AZUL, 0), M = hoja(190, ROJO, 1), RH = resplandor(122, AZUL), RM = resplandor(190, ROJO);
  imagenes.hora = H.img; imagenes.minuto = M.img; imagenes.hora_r = RH.img; imagenes.minuto_r = RM.img;
  // chispa de los segundos: un punto con cola que corre por el aro
  const SG = T.aguja((g) => {
    for (let k = 0; k < 26; k++) { const [x, y] = T.pol(207, -k * 0.55); g.fillStyle = `rgba(190,225,255,${0.5 * (1 - k / 26)})`; g.beginPath(); g.arc(x, y, 1.9 * (1 - k / 34), 0, Math.PI * 2); g.fill(); }
    const [x, y] = T.pol(207, 0); g.shadowColor = "#bfe0ff"; g.shadowBlur = 9; g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill(); g.fill();
  }, 130);
  imagenes.segundo = SG.img;
  // tapa del centro
  const t = T.lienzo(40, 40), gt = T.g(t); T.eje(gt, 9, { cx: 20, cy: 20, paradas: [[0, "#f4f5f6"], [0.4, "#8d949b"], [1, "#22252a"]] });
  imagenes.tapa = t;
  // versiones de ambiente: sólo el filo
  const filo = (largo, col) => T.aguja((g) => { g.lineCap = "round"; g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(C, C - 30); g.lineTo(C, C - largo); g.stroke(); g.lineWidth = 5; g.strokeStyle = "#4a4e54"; g.beginPath(); g.moveTo(C, C + 12); g.lineTo(C, C - 28); g.stroke(); }, 10);
  const AH = filo(122, "#5f9cff"), AM = filo(190, "#ff5a4a");
  imagenes.amb_hora = AH.img; imagenes.amb_minuto = AM.img;

  // ---------- lluvia y vidrio ----------
  const ll = T.lienzo(450, 750), gll = T.g(ll), azr = T.azar(12);
  for (let i = 0; i < 170; i++) { const x = azr() * 470 - 10, y = azr() * 300, len = 10 + azr() * 16, al = 0.25 + azr() * 0.4; for (const o of [0, 300, 600]) { gll.strokeStyle = `rgba(190,215,255,${al})`; gll.lineWidth = 0.9; gll.beginPath(); gll.moveTo(x, y + o); gll.lineTo(x - len * 0.18, y + o + len); gll.stroke(); } }
  imagenes.lluvia = ll;
  imagenes.cristal = T.cristal(225, 0.08);

  // ---------- escena ----------
  const baja = "([BATTERY_PERCENT] < 20)";
  const zumbido = (fase) => `${baja} ? (floor([SECOND_MILLISECOND] * 10 + ${fase * 10}) % 4 == 0 ? 60 : 190) : 215 + ${T.anim.onda(1, fase)} * 28 + ${T.anim.onda(0.25, fase)} * 12`;
  const partes = [
    X.imagen("cielo", "cielo"),
    X.grupo("g_lejos", [X.cinta("lejos", "lejos", { x: -450, w: 900, dx: 450, ciclo: T.anim.cicloLento(4) })], { extra: X.gyro(0.1) + X.transform("alpha", `150 + (1 - ${T.luz.DIA}) * 105`) }),
    X.grupo("g_cerca", [X.cinta("cerca", "cerca", { x: -450, w: 900, dx: 450, ciclo: T.anim.cicloLento(1) })], { extra: X.gyro(0.22) }),
    T.luz.capaNoche("g_luna", [X.imagen("luna", "luna", { x: 296, y: 66, w: 60, h: 60, extra: X.transform("alpha", "60 + (1 - abs([MOON_PHASE_POSITION] - 14.5) / 14.5) * 195") })]),
    X.grupo("g_planeta", [T.luz.capaDia("g_sol", [X.imagen("sol", "sol", { x: 0, y: 190, w: 450, h: 225, extra: X.transform("alpha", `225 + ${T.anim.onda(6)} * 30`) })]), X.imagen("planeta", "planeta")], { extra: X.gyro(0.3, 0.12) }),
    T.clima.capa("g_lluvia", [T.clima.LLUVIA, T.clima.TORMENTA], [X.cinta("lluvia", "lluvia", { y: -300, h: 750, dy: 300, ciclo: T.anim.ciclo(1) })], 200),
    X.imagen("aro", "aro"),
    X.texto("fecha", 150, 112, 150, 18, X.plantilla("%s %d", ["[DAY_OF_WEEK_S]", "[DAY]"], true), { fuente: "nave", tam: 12, color: "#9FB6E8", espaciado: 0.18 }),
    X.grupo("r_hora", [X.agujas([{ tipo: "Hour", recurso: "hora_r", a: RH }])], { extra: X.transform("alpha", zumbido(0)) }),
    X.grupo("r_minuto", [X.agujas([{ tipo: "Minute", recurso: "minuto_r", a: RM }])], { extra: X.transform("alpha", zumbido(0.37)) }),
    X.agujas([{ tipo: "Hour", recurso: "hora", a: H }, { tipo: "Minute", recurso: "minuto", a: M }, { tipo: "Second", recurso: "segundo", a: SG }]),
    X.imagen("tapa", "tapa", { x: 205, y: 205, w: 40, h: 40 }),
    X.texto("hora_c", 150, 364, 150, 32, `<Outline color="#E0020510" width="3">${X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"])}</Outline>`, { fuente: "nave", tam: 27, color: "#020510" }),
    X.texto("hora", 150, 364, 150, 32, `<OutGlow color="#A04C8CFF" radius="6">${X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"])}</OutGlow>`, { fuente: "nave", tam: 27, color: "#EEF3FF" }),
    // relámpago: dos destellos cada 5 segundos, sólo con tormenta
    `<PartDraw name="relampago" x="0" y="0" width="450" height="450" alpha="0"><Ellipse x="0" y="0" width="450" height="450"><Fill color="#DCE8FF"/></Ellipse>${X.transform("alpha", `${T.clima.es(T.clima.TORMENTA)} ? ((floor([SECOND_MILLISECOND] * 10) % 50 == 0 || floor([SECOND_MILLISECOND] * 10) % 50 == 2) ? 110 : 0) : 0`)}</PartDraw>`,
    X.imagen("cristal", "cristal", { extra: X.gyro(0.25) }),
  ];
  const ambiente = [
    X.agujas([{ tipo: "Hour", recurso: "amb_hora", a: AH }, { tipo: "Minute", recurso: "amb_minuto", a: AM }]),
    X.texto("hora_amb", 150, 364, 150, 32, X.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "nave", tam: 27, color: "#8C97B0" }),
  ];
  return {
    ficha: { nombre: "Sables", descripcion: "Dos hojas de energía hacen de agujas: azul la de las horas y roja la de los minutos, con un resplandor que zumba y una chispa que da la vuelta con los segundos. Atrás derivan las estrellas sobre el horizonte de un planeta: de día asoma el sol, de noche se ve la luna según su fase. Con lluvia caen rayas, con tormenta relampaguea y con poca batería las hojas titilan.", estilo: "Animada", acento: "#4C8CFF" },
    tipo: "ANALOG", comentario: "Agujas de luz: núcleo y resplandor en capas separadas (el resplandor cambia de alpha con sin([SECOND_MILLISECOND])), estrellas en cinta, sol y luna según la hora y la fase. Tipografía Orbitron (OFL).",
    imagenes, xml: X.soloActiva(partes) + X.soloAmbiente(ambiente),
    fuentes: { nave: { archivo: "orbitron600.ttf", texto: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ0123456789:. " } },
  };
});
