// Anillo: un anillo de oro visto desde arriba, apoyado sobre piedra caliente. Las runas grabadas brillan como brasas,
// laten despacio y una ola de fuego les da la vuelta; una chispa recorre el anillo una vez por minuto.
// Las runas son una frase propia en español ("el tiempo es oro y cada hora cuenta") pasada a futhark.
T.cara("anillo", () => {
  const C = T.C, imagenes = {}, R0 = 126, R1 = 188, RM = (R0 + R1) / 2;
  const frase = TM_runas("EL TIEMPO ES ORO Y CADA HORA CUENTA "), N = [...frase].length;   // 36 runas: 3 por cada tramo de 30°

  // ---------- piedra y anillo ----------
  const c = T.lienzo(), g = T.g(c);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, C, 225, [[0, "#2a1309"], [0.55, "#24130c"], [0.86, "#1c0f0a"], [1, "#0a0504"]]); g.fill();
  TM_textura(c, { escala: 26, amp: 26, semilla: 11, tinte: [1, 0.75, 0.6] });
  TM_textura(c, { escala: 5, amp: 7, semilla: 12, oct: 2, tinte: [1, 0.8, 0.7] });
  // grietas con brasa adentro
  const az = T.azar(31);
  g.save(); T.disco(g, C, C, 225); g.clip(); g.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    let a = az() * 360, r = 190 + az() * 30, [x, y] = T.pol(r, a);
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 6; k++) { a += (az() - 0.5) * 16; r -= 6 + az() * 10; [x, y] = T.pol(r, a); g.lineTo(x, y); }
    g.strokeStyle = "rgba(0,0,0,.7)"; g.lineWidth = 2.2; g.stroke();
    g.strokeStyle = "rgba(255,110,20,.5)"; g.lineWidth = 0.9; g.stroke();
  }
  g.restore();
  // el pozo de brasas en el centro
  g.fillStyle = T.radial(g, C, C, R0 + 6, [[0, "rgba(255,120,30,.30)"], [0.6, "rgba(200,60,10,.16)"], [1, "rgba(0,0,0,0)"]]); T.disco(g, C, C, R0 + 6); g.fill();
  // sombra del anillo y resplandor que tira sobre la piedra
  g.fillStyle = T.radial(g, C, C, 225, [[0.78, "rgba(255,110,20,0)"], [0.84, "rgba(255,110,20,.16)"], [1, "rgba(255,110,20,0)"]]); T.disco(g, C, C, 225); g.fill();
  T.conSombra(g, () => { T.aro(g, C, C, R0, R1); g.fillStyle = "#000"; g.fill("evenodd"); }, { blur: 16, dx: 5, dy: 8, color: "rgba(0,0,0,.9)" });
  // oro: reflejos alrededor y perfil redondeado
  T.aro(g, C, C, R0, R1);
  g.fillStyle = T.conico(g, C, C, -52, [[0, "#fff1b8"], [0.07, "#efc65a"], [0.2, "#9a6f1c"], [0.3, "#d9a93f"], [0.42, "#f6d981"], [0.5, "#b98a2a"], [0.62, "#7a5512"], [0.72, "#c99a35"], [0.84, "#f1cf6e"], [0.93, "#d8ab45"], [1, "#fff1b8"]]);
  g.fill("evenodd");
  const perfil = g.createRadialGradient(C, C, R0, C, C, R1);
  [[0, "rgba(40,20,0,.85)"], [0.07, "rgba(60,30,0,.35)"], [0.16, "rgba(255,240,190,.55)"], [0.27, "rgba(255,235,170,.08)"], [0.5, "rgba(0,0,0,0)"], [0.72, "rgba(90,50,0,.10)"],
    [0.85, "rgba(255,248,210,.6)"], [0.93, "rgba(70,40,0,.3)"], [1, "rgba(30,15,0,.9)"]].forEach(([t, col]) => perfil.addColorStop(t, col));
  T.aro(g, C, C, R0, R1); g.fillStyle = perfil; g.fill("evenodd");
  // pulido fino en círculo
  g.save(); T.aro(g, C, C, R0, R1); g.clip("evenodd");
  for (let i = 0; i < 70; i++) { g.strokeStyle = az() < 0.5 ? `rgba(255,255,230,${az() * 0.09})` : `rgba(60,30,0,${az() * 0.1})`; g.lineWidth = 0.5; g.beginPath(); g.arc(C, C, R0 + az() * (R1 - R0), 0, 7); g.stroke(); }
  // el fuego de abajo se refleja en la panza interior del anillo
  g.strokeStyle = "rgba(255,110,20,.35)"; g.lineWidth = 5; g.beginPath(); g.arc(C, C, R0 + 3, 0, 7); g.stroke();
  g.restore();

  // runas grabadas (apagadas) y, aparte, encendidas en 12 tramos
  const runa = (gg, i, pintar) => { const ang = (i + 0.5) * (360 / N); gg.save(); gg.translate(C, C); gg.rotate(T.rad(ang)); gg.translate(0, -RM); pintar(gg, [...frase][i]); gg.restore(); };
  const fuenteRuna = `29px "notorunic"`;
  for (let i = 0; i < N; i++) runa(g, i, (gg, ch) => {
    gg.font = fuenteRuna; gg.textAlign = "center"; gg.textBaseline = "middle";
    gg.fillStyle = "rgba(255,246,205,.55)"; gg.fillText(ch, 0.9, 1.1);
    gg.fillStyle = "#2a1500"; gg.fillText(ch, 0, 0);
    gg.fillStyle = "rgba(170,50,0,.4)"; gg.fillText(ch, 0, 0);
  });
  imagenes.fondo = c;

  const tramos = [];
  for (let k = 0; k < 12; k++) {
    const t = T.lienzo(), gt = T.g(t);
    for (let i = k * 3; i < k * 3 + 3; i++) runa(gt, i, (gg, ch) => {
      gg.font = fuenteRuna; gg.textAlign = "center"; gg.textBaseline = "middle";
      gg.shadowColor = "#ff3c00"; gg.shadowBlur = 14; gg.fillStyle = "#ff6a10"; gg.fillText(ch, 0, 0); gg.fillText(ch, 0, 0); gg.fillText(ch, 0, 0);
      gg.shadowBlur = 5; gg.shadowColor = "#ffb030"; gg.fillStyle = "#fff3c0"; gg.fillText(ch, 0, 0); gg.fillText(ch, 0, 0);
    });
    const r = TM_recorte(t, 3); imagenes["runa" + k] = r.img; tramos.push(r);
  }

  // brillo del oro: dos reflejos que giran con la muñeca
  const b = T.lienzo(), gb = T.g(b);
  gb.save(); gb.filter = "blur(5px)"; gb.lineCap = "round";
  const reflejo = (desde, hasta, r, grosor, a) => { gb.strokeStyle = `rgba(255,252,235,${a})`; gb.lineWidth = grosor; gb.beginPath(); gb.arc(C, C, r, T.rad(desde - 90), T.rad(hasta - 90)); gb.stroke(); };
  reflejo(-62, -34, R1 - 9, 7, 0.85); reflejo(-58, -44, R0 + 10, 4, 0.6); reflejo(124, 146, R1 - 10, 5, 0.5); reflejo(128, 138, R0 + 9, 3, 0.35);
  gb.restore();
  imagenes.brillo = b;

  // fuego del centro (late) y chispa que da la vuelta
  imagenes.fuego = TM_halo(R0, [[0, "rgba(255,150,40,.55)"], [0.45, "rgba(255,90,10,.28)"], [0.85, "rgba(180,30,0,.08)"], [1, "rgba(0,0,0,0)"]]);
  const ch = T.lienzo(), gc = T.g(ch);
  for (let i = 0; i < 16; i++) { const [x, y] = T.pol(RM, -i * 2.2), a = (1 - i / 16) ** 2; gc.fillStyle = T.radial(gc, x, y, 9 - i * 0.4, [[0, `rgba(255,200,90,${a * 0.6})`], [1, "rgba(255,90,0,0)"]]); T.disco(gc, x, y, 9 - i * 0.4); gc.fill(); }
  const [sx, sy] = T.pol(RM, 0);
  gc.fillStyle = T.radial(gc, sx, sy, 16, [[0, "rgba(255,255,240,1)"], [0.2, "rgba(255,225,130,.95)"], [0.5, "rgba(255,120,20,.45)"], [1, "rgba(255,60,0,0)"]]); T.disco(gc, sx, sy, 16); gc.fill();
  imagenes.chispa = ch;

  // ---------- ambiente: el contorno del anillo ----------
  const am = T.lienzo(), ga = T.g(am);
  ga.strokeStyle = "#7a5a1c"; ga.lineWidth = 1.6; T.disco(ga, C, C, R1 - 1); ga.stroke(); T.disco(ga, C, C, R0 + 1); ga.stroke();
  for (let i = 0; i < N; i++) runa(ga, i, (gg, chx) => { gg.font = `24px "notorunic"`; gg.textAlign = "center"; gg.textBaseline = "middle"; gg.fillStyle = "rgba(150,70,20,.5)"; gg.fillText(chx, 0, 0); });
  imagenes.amb = am;

  // ---------- partes ----------
  const ola = (k) => `clamp(1 - abs(fract(${T.anim.ciclo(12)} - ${(k / 12).toFixed(4)} + 0.5) - 0.5) * 7, 0, 1)`;
  const runas = tramos.map((r, k) => T.xml.imagen("runa" + k, "runa" + k, { x: r.x, y: r.y, w: r.w, h: r.h, alpha: 90,
    extra: T.xml.transform("alpha", `clamp(120 + 35 * ${T.anim.onda(4, k / 12)} + 135 * ${ola(k)}, 0, 255)`) }));
  const glow = (s, col = "#C0FF5A00", r = 8) => `<OutGlow color="${col}" radius="${r}">${s}</OutGlow>`;
  const hora = T.xml.plantilla("%d:%02d", ["[HOUR_0_23]", "[MINUTE]"]);
  const DIAS = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];
  const partes = [
    T.xml.imagen("fondo", "fondo"),
    T.xml.imagen("fuego", "fuego", { x: C - R0, y: C - R0, w: 2 * R0, h: 2 * R0, extra: T.xml.transform("alpha", `clamp(170 + 55 * ${T.anim.onda(3)} + 30 * ${T.anim.onda(2, 0.3)}, 0, 255)`) }),
    // de día las runas apenas se insinúan; de noche arden
    T.xml.grupo("runas", runas, { extra: T.xml.transform("alpha", `130 + 125 * (1 - ${T.luz.DIA})`) }),
    T.xml.imagen("brillo", "brillo", { extra: T.xml.transform("angle", `clamp([ACCELEROMETER_ANGLE_X], -40, 40) * 0.9 + 5 * ${T.anim.onda(20)}`) }),
    ...T.xml.giro("chispa", "chispa", C, C, 450, "[SECOND_MILLISECOND] * 6"),
    T.xml.texto("hora", C - 115, 182, 230, 74, glow(hora), { fuente: "letra", tam: 66, color: "#FFE2A0" }),
    ...DIAS.map((d, i) => T.xml.texto("dia" + i, C - 80, 262, 160, 24, T.xml.plantilla(d + " %d", ["[DAY]"]), { fuente: "letra", tam: 19, color: "#D89A4A", espaciado: 0.08, alpha: 0,
      extra: T.xml.transform("alpha", `[DAY_OF_WEEK] == ${i + 1} ? 255 : 0`) })),
    T.xml.texto("pasos", C - 80, 160, 160, 20, T.xml.plantilla("%d pasos", ["[STEP_COUNT]"]), { fuente: "letra", tam: 14, color: "#A8733A" }),
  ];
  const ambiente = [T.xml.imagen("amb", "amb"), T.xml.texto("hora_amb", C - 115, 188, 230, 74, hora, { fuente: "letra", tam: 66, color: "#B88A4A" })];
  return {
    ficha: { nombre: "Anillo", descripcion: "Un anillo de oro sobre piedra caliente. Las runas grabadas brillan como brasas y una ola de fuego les da la vuelta; una chispa recorre el anillo cada minuto, el reflejo del oro se mueve al girar la muñeca y de noche las runas arden más.", estilo: "Animada", acento: "#FF8A1E" },
    tipo: "DIGITAL", comentario: "Anillo de oro con runas que laten (tramos con alpha por cuenta), chispa-segundero y reflejo que gira con el acelerómetro. Runas: frase propia en futhark (Noto Sans Runic, OFL). Letra: Uncial Antiqua (OFL).",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { letra: { archivo: "uncial.ttf", texto: "0123456789: DOMLUNARIÉJVSÁBpasos" } },
  };
});
