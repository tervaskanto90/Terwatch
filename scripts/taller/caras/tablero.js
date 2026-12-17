// Tablero: el tacómetro de un deportivo. Fibra de carbono, aro cromado, números inclinados, zona roja de 10 a 12 y
// agujas naranjas con luz de fondo. El odómetro cuenta los pasos, el medidor de combustible es la batería y el
// relojito de la derecha son los segundos.
T.cara("tablero", () => {
  const C = T.C, imagenes = {}, R = 197, blanco = "#f4f4f1", naranja = "#ff5a1f", rojo = "#e0201a";
  const fx = C - 74, fy = C + 26, fr = 36;   // medidor de combustible (batería)
  const qx = C + 74, qy = C + 26;            // segundos
  const c = T.lienzo(), g = T.g(c);

  // ---------- aro cromado ----------
  g.save(); T.aro(g, C, C, R + 6, 225); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -45, [[0, "#ffffff"], [0.06, "#e3e6e9"], [0.14, "#5b6168"], [0.2, "#15171a"], [0.27, "#8d949b"], [0.36, "#f4f5f6"], [0.44, "#aab0b6"], [0.5, "#ffffff"], [0.57, "#7b8289"], [0.66, "#1b1d20"], [0.74, "#6b7279"], [0.84, "#dfe2e5"], [0.93, "#9aa1a7"], [1, "#ffffff"]]);
  g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.radial(g, C, C, 225, [[0.9, "rgba(0,0,0,.35)"], [0.94, "rgba(255,255,255,.25)"], [0.97, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.45)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
  g.save(); T.aro(g, C, C, R, R + 6.5); g.fillStyle = "#0a0a0b"; g.fill("evenodd"); g.restore(); // junta de goma

  // ---------- fibra de carbono (sarga 2 × 2) ----------
  g.save(); T.disco(g, C, C, R); g.clip();
  g.fillStyle = "#0b0c0e"; g.fillRect(0, 0, 450, 450);
  const paso = 7;
  for (let j = 0; j * paso < 450; j++) for (let i = 0; i * paso < 450; i++) {
    const x = i * paso, y = j * paso, horizontal = (((i - j) % 4) + 4) % 4 < 2;
    g.fillStyle = horizontal
      ? T.lineal(g, 0, y, 0, y + paso, [[0, "#0a0b0c"], [0.45, "#34373c"], [0.55, "#2a2d31"], [1, "#08090a"]])
      : T.lineal(g, x, 0, x + paso, 0, [[0, "#070809"], [0.45, "#1e2023"], [0.55, "#191b1e"], [1, "#060607"]]);
    g.fillRect(x, y, paso, paso);
  }
  // barniz: un brillo ancho en diagonal y el borde más oscuro
  g.fillStyle = T.lineal(g, 40, 20, 400, 430, [[0, "rgba(255,255,255,.13)"], [0.3, "rgba(255,255,255,.02)"], [0.55, "rgba(255,255,255,.06)"], [0.8, "rgba(0,0,0,.25)"], [1, "rgba(0,0,0,.5)"]]); g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.radial(g, C, C, R, [[0, "rgba(0,0,0,.25)"], [0.55, "rgba(0,0,0,.2)"], [0.72, "rgba(0,0,0,.72)"], [1, "rgba(0,0,0,.9)"]]); g.fillRect(0, 0, 450, 450); // el aro de la escala, casi negro
  g.restore();
  T.hundido(g, () => T.disco(g, C, C, R), { prof: 6, cx: C, cy: C, r: R });

  // ---------- escala ----------
  // zona roja de 10 a 12
  g.save(); g.strokeStyle = T.lineal(g, 0, 0, 450, 450, [[0, "#ff3a30"], [1, "#b9140f"]]); g.lineWidth = 9; g.shadowColor = "rgba(255,40,20,.6)"; g.shadowBlur = 7;
  g.beginPath(); g.arc(C, C, 188.5, T.rad(300 - 90), T.rad(360 - 90)); g.stroke(); g.restore();
  const luz = (fn, color = "rgba(255,255,255,.45)", blur = 5) => { g.save(); g.shadowColor = color; g.shadowBlur = blur; fn(); g.restore(); };
  luz(() => {
    for (let i = 0; i < 60; i++) T.girado(g, i * 6, () => {
      g.fillStyle = blanco;
      if (i % 5 === 0) g.fillRect(C - 2, C - 194, 4, 20); else g.fillRect(C - 0.7, C - 194, 1.4, 10);
    });
    // números inclinados, como en un instrumento de competición
    for (let h = 1; h <= 12; h++) {
      const [x, y] = T.pol(151, h * 30);
      g.save(); g.translate(x, y + 1); g.transform(1, 0, -0.2, 1, 0, 0);
      g.font = `38px "sairacond600"`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = h >= 10 ? "#ff5148" : blanco; g.fillText(String(h), 0, 0); g.restore();
    }
  });
  g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1; T.disco(g, C, C, 172.5); g.stroke();
  g.save(); g.transform(1, 0, -0.2, 1, 0.2 * 150, 0); T.texto(g, "TABLERO", C, 150, { fuente: "sairacond600", tam: 17, color: blanco, espaciado: 3.4 }); g.restore();
  T.texto(g, "HORAS × 1", C, 168, { fuente: "barlow500", tam: 7.4, color: "#b9bbbf", espaciado: 2 });

  // ---------- medidores chicos ----------
  const chico = (cx, cy) => {
    T.conSombra(g, () => { T.disco(g, cx, cy, fr + 3); g.fillStyle = "#000"; g.fill(); }, { blur: 3, dx: 1, dy: 1.5, color: "rgba(0,0,0,.6)" });
    T.chaflan(g, fr, fr + 3, { cx, cy });
    T.hundido(g, () => T.disco(g, cx, cy, fr), { fondo: "#08080a", prof: 2.4, cx, cy, r: fr });
  };
  // combustible: de −60° (vacío) a +60° (lleno)
  chico(fx, fy);
  luz(() => {
    g.strokeStyle = blanco; g.lineWidth = 1.3; g.beginPath(); g.arc(fx, fy, fr - 8, T.rad(-60 - 90), T.rad(60 - 90)); g.stroke();
    for (let i = 0; i <= 8; i++) T.girado(g, -60 + i * 15, () => { g.fillStyle = i === 0 ? rojo : blanco; g.fillRect(fx - (i % 2 ? 0.5 : 0.9), fy - fr + 3, i % 2 ? 1 : 1.8, i % 4 === 0 ? 8 : 5); }, fx, fy);
    g.strokeStyle = rojo; g.lineWidth = 2.6; g.beginPath(); g.arc(fx, fy, fr - 8, T.rad(-60 - 90), T.rad(-42 - 90)); g.stroke();
    T.texto(g, "0", fx - 19, fy - 5, { fuente: "barlow600", tam: 8.5, color: rojo });
    T.texto(g, "1", fx + 19, fy - 5, { fuente: "barlow600", tam: 8.5, color: blanco });
  }, "rgba(255,255,255,.35)", 3);
  // pictograma de batería
  g.strokeStyle = "#c9cbd0"; g.lineWidth = 1; g.strokeRect(fx - 6.5, fy + 14.5, 12, 6.5); g.fillStyle = "#c9cbd0"; g.fillRect(fx + 5.8, fy + 16.3, 1.6, 3); g.fillRect(fx - 5, fy + 16, 6, 3.5);
  // segundos
  chico(qx, qy);
  luz(() => {
    for (let i = 0; i < 12; i++) T.girado(g, i * 30, () => { g.fillStyle = blanco; g.fillRect(qx - (i % 3 ? 0.5 : 0.9), qy - fr + 3, i % 3 ? 1 : 1.8, i % 3 ? 4.5 : 7.5); }, qx, qy);
    [["60", 0], ["15", 90], ["30", 180], ["45", 270]].forEach(([n, a2]) => { const [x, y] = T.pol(fr - 17, a2, qx, qy); T.texto(g, n, x, y + 0.5, { fuente: "barlow600", tam: 7.6, color: blanco }); });
  }, "rgba(255,255,255,.35)", 3);

  // ---------- odómetro (pasos) ----------
  g.font = `25px "sharetech"`; const av = Math.round(g.measureText("0").width * 100) / 100; // ancho de cada cifra
  const ow = Math.round(av * 5) + 8, oh = 30, ox = Math.round(C - ow / 2), oy = 290;
  T.caja(g, ox - 3, oy - 3, ow + 6, oh + 6, 4); g.fillStyle = T.metal(g, ox - 3, oy - 3, ow + 6, oh + 6); g.fill();
  T.hundido(g, (m = 0) => T.caja(g, ox - m, oy - m, ow + 2 * m, oh + 2 * m, 2), { fondo: "#060607", prof: 2 });
  g.save(); T.caja(g, ox, oy, ow, oh, 2); g.clip();
  // tambores: cada cifra en su rueda, curvada (más oscura arriba y abajo)
  for (let i = 0; i < 5; i++) { const x = ox + 4 + i * av; g.fillStyle = i === 4 ? "#7a1814" : "#1d1d20"; g.fillRect(x + 0.7, oy, av - 1.4, oh); }
  g.fillStyle = T.lineal(g, 0, oy, 0, oy + oh, [[0, "rgba(0,0,0,.85)"], [0.3, "rgba(0,0,0,0)"], [0.5, "rgba(255,255,255,.08)"], [0.7, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.85)"]]); g.fillRect(ox, oy, ow, oh);
  g.restore();
  T.texto(g, "PASOS", C, oy + oh + 12, { fuente: "barlow500", tam: 6.8, color: "#b9bbbf", espaciado: 2.2 });
  T.grano(c, 1.6, 8);
  imagenes.esfera = c;
  // sombra de los tambores por encima de las cifras
  const v = T.cristal(R, 0.06), gv = T.g(v);
  gv.fillStyle = T.lineal(gv, 0, oy, 0, oy + oh, [[0, "rgba(0,0,0,.7)"], [0.32, "rgba(0,0,0,0)"], [0.68, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.7)"]]); gv.fillRect(ox, oy, ow, oh);
  imagenes.cristal = v;

  // ---------- ambiente ----------
  const a = T.lienzo(), ga = T.g(a);
  for (let h = 1; h <= 12; h++) {
    T.girado(ga, h * 30, () => { ga.fillStyle = "#77797d"; ga.fillRect(C - 1.2, C - 194, 2.4, 16); });
    const [x, y] = T.pol(151, h * 30);
    ga.save(); ga.translate(x, y + 1); ga.transform(1, 0, -0.2, 1, 0, 0); ga.font = `38px "sairacond600"`; ga.textAlign = "center"; ga.textBaseline = "middle"; ga.lineWidth = 1.1; ga.strokeStyle = h >= 10 ? "#8a3a34" : "#7d7f84"; ga.strokeText(String(h), 0, 0); ga.restore();
  }
  imagenes.esfera_amb = a;

  // ---------- agujas ----------
  // Aguja de instrumento: afinada hacia la punta, translúcida y encendida desde abajo.
  const aguja = (ancho, largo, cola, tapa) => T.aguja((g2) => {
    const pts = [[C - ancho / 2, C + cola], [C - ancho / 2, C - largo * 0.1], [C - 0.9, C - largo], [C + 0.9, C - largo], [C + ancho / 2, C - largo * 0.1], [C + ancho / 2, C + cola]];
    g2.save(); g2.shadowColor = "rgba(255,90,20,.8)"; g2.shadowBlur = 7; T.poligono(g2, [[C - ancho / 2, C - 26], pts[1], pts[2], pts[3], pts[4], [C + ancho / 2, C - 26]]); g2.fillStyle = naranja; g2.fill(); g2.restore();
    T.poligono(g2, pts); g2.fillStyle = T.lineal(g2, C - ancho / 2, 0, C + ancho / 2, 0, [[0, "#ff8a4a"], [0.35, "#ffb38a"], [0.5, "#ff5a1f"], [1, "#c9360a"]]); g2.fill();
    g2.fillStyle = "#0d0d0e"; g2.fillRect(C - ancho / 2 - 1, C + 4, ancho + 2, cola - 4); // contrapeso negro
    if (tapa) {
      T.disco(g2, C, C, tapa); g2.fillStyle = T.radial(g2, C, C, tapa, [[0, "#2c2d30"], [0.55, "#161718"], [0.86, "#0a0a0b"], [0.93, "#3a3c40"], [1, "#050505"]]); g2.fill();
      T.disco(g2, C, C, tapa * 0.34); g2.fillStyle = T.radial(g2, C, C, tapa * 0.34, [[0, "#0a0a0b"], [0.8, "#1d1e20"], [1, "#48494d"]]); g2.fill();
    }
  }, Math.max(ancho, tapa ? tapa * 2 : 0) + 10, { sombraAlfa: 0.75, sombraBlur: 3.5 });
  const hora = aguja(9, 112, 30, 0), minuto = aguja(7, 170, 34, 23);
  // agujitas de los medidores chicos
  const ch = T.chica(74, (g2, c0) => {
    g2.save(); g2.shadowColor = "rgba(255,90,20,.8)"; g2.shadowBlur = 4;
    g2.fillStyle = naranja; T.poligono(g2, [[c0 - 1.6, c0 + 7], [c0 - 0.5, c0 - 28], [c0 + 0.5, c0 - 28], [c0 + 1.6, c0 + 7]]); g2.fill(); g2.restore();
    T.disco(g2, c0, c0, 5.5); g2.fillStyle = T.radial(g2, c0, c0, 5.5, [[0, "#2c2d30"], [0.8, "#0d0d0e"], [1, "#3a3c40"]]); g2.fill();
  }, { sombraAlfa: 0.7 });
  imagenes.chica = ch.img; imagenes.chica_s = ch.sombra;

  const apagar = T.xml.ambiente("alpha", 0);
  const pasos = T.xml.texto("pasos", ox, oy, ow, oh, T.xml.plantilla("%05d", ["[STEP_COUNT]"]), { fuente: "odometro", tam: 25, color: "#F2F2EE" });
  const xml = T.xml.soloActiva([T.xml.imagen("esfera", "esfera"), pasos,
    ...T.xml.giro("combustible", "chica", fx, fy, 74, "-60 + [BATTERY_PERCENT] * 1.2", { sombra: "chica_s" })])
    + T.xml.soloAmbiente([T.xml.imagen("esfera_amb", "esfera_amb")])
    + T.xml.vueltaPorMinuto("chica_s", qx, qy, 74, { dx: 1, dy: 2, extra: apagar }) + T.xml.vueltaPorMinuto("chica", qx, qy, 74, { extra: apagar })
    + T.xml.soloActiva([T.xml.imagen("cristal", "cristal")], "cristal_g")
    + T.juegoDeAgujas(imagenes, { hora, minuto });
  return {
    ficha: { nombre: "Tablero", descripcion: "El tacómetro de un deportivo: fibra de carbono, aro cromado, zona roja y agujas naranjas encendidas. El odómetro cuenta los pasos y el medidor de combustible es la batería.", estilo: "Analógica", acento: "#FF5A1F" },
    tipo: "ANALOG", comentario: "Tacómetro: odómetro con los pasos (texto vivo), combustible = batería, relojito de segundos.",
    imagenes, xml,
    fuentes: { odometro: { archivo: "sharetech.ttf", texto: "0123456789" } },
  };
});
