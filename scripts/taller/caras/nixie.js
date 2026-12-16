// Nixie: cuatro válvulas de neón sobre una base de nogal. Cada número es una imagen ya dibujada con su resplandor;
// el reloj sólo prende la que toca. Siempre en 24 horas.
T.cara("nixie", () => {
  const C = T.C, imagenes = {};
  const W = 80, H = 176, Y = 122;            // caja de cada válvula
  const X = [41, 129, 241, 329];             // las cuatro, con el hueco de los dos puntos en el medio
  const DX = 40, DY = 104, TAM = 104;        // dónde va el número dentro de la válvula
  const numero = (g, n, estilo, ancho) => { g.font = `${TAM}px "outfit300"`; g.textAlign = "center"; g.textBaseline = "middle"; if (ancho) { g.lineWidth = ancho; g.strokeStyle = estilo; g.strokeText(n, DX, DY); } else { g.fillStyle = estilo; g.fillText(n, DX, DY); } };

  const c = T.lienzo(), g = T.g(c);
  T.disco(g, C, C, 225); g.fillStyle = T.radial(g, C, C + 10, 240, [[0, "#1a100a"], [0.55, "#0b0705"], [1, "#030202"]]); g.fill();

  // ---------- base de nogal con filete de bronce ----------
  const B = { x: 30, y: 300, w: 390, h: 44 };
  T.conSombra(g, () => { T.caja(g, B.x, B.y, B.w, B.h, 7); g.fillStyle = "#000"; g.fill(); }, { blur: 10, dx: 0, dy: 6, color: "rgba(0,0,0,.9)" });
  g.save(); T.caja(g, B.x, B.y, B.w, B.h, 7); g.clip();
  g.fillStyle = T.lineal(g, 0, B.y, 0, B.y + B.h, [[0, "#6b4226"], [0.12, "#54321c"], [0.7, "#371f10"], [1, "#1f1108"]]); g.fillRect(B.x, B.y, B.w, B.h);
  const az = T.azar(5);
  for (let i = 0; i < 90; i++) { // veta
    const y = B.y + az() * B.h; g.strokeStyle = az() < 0.6 ? `rgba(20,8,2,${0.1 + az() * 0.25})` : `rgba(190,130,80,${az() * 0.14})`; g.lineWidth = 0.5 + az() * 1.1;
    g.beginPath(); g.moveTo(B.x, y); g.bezierCurveTo(B.x + 130, y + (az() - 0.5) * 7, B.x + 260, y + (az() - 0.5) * 7, B.x + B.w, y + (az() - 0.5) * 4); g.stroke();
  }
  g.fillStyle = "rgba(255,210,170,.22)"; g.fillRect(B.x, B.y, B.w, 1.4);
  g.restore();
  g.fillStyle = T.lineal(g, B.x, 0, B.x + B.w, 0, [[0, "#6d5220"], [0.3, "#e8cf86"], [0.5, "#b08f3c"], [0.75, "#f0dca0"], [1, "#6d5220"]]); g.fillRect(B.x + 14, B.y + 30, B.w - 28, 1.6);
  T.texto(g, "NIXIE", C, B.y + 17, { fuente: "jost400", tam: 10.5, color: "#e3c67c", espaciado: 6 });

  // ---------- válvulas ----------
  const vidrio = (x) => { g.beginPath(); g.roundRect(x, Y, W, H, [38, 38, 7, 7]); };
  for (const x of X) {
    // zócalo
    g.fillStyle = T.lineal(g, x + 6, 0, x + W - 6, 0, [[0, "#2a2018"], [0.25, "#8d7444"], [0.5, "#4b3b22"], [0.8, "#a58a52"], [1, "#241b13"]]); T.caja(g, x + 6, Y + H - 4, W - 12, 12, 2); g.fill();
    // interior oscuro, con el resplandor tibio del número prendido
    g.save(); vidrio(x); g.clip();
    g.fillStyle = "#070504"; g.fillRect(x, Y, W, H);
    g.fillStyle = T.radial(g, x + DX, Y + DY, 78, [[0, "rgba(255,120,40,.30)"], [0.5, "rgba(255,90,20,.10)"], [1, "rgba(255,90,20,0)"]]); g.fillRect(x, Y, W, H);
    // malla del ánodo (panal fino)
    g.strokeStyle = "rgba(210,170,130,.085)"; g.lineWidth = 0.6;
    for (let k = -H; k < W + H; k += 5) { g.beginPath(); g.moveTo(x + k, Y + 34); g.lineTo(x + k + 120, Y + 154); g.stroke(); g.beginPath(); g.moveTo(x + k + 120, Y + 34); g.lineTo(x + k, Y + 154); g.stroke(); }
    g.fillStyle = "#070504"; g.fillRect(x, Y, W, 34); g.fillRect(x, Y + 154, W, H - 154);
    // los otros nueve números, apagados, uno detrás del otro
    g.save(); g.translate(x, Y); for (const n of "0123456789") numero(g, n, "rgba(190,140,100,.07)", 1.1); g.restore();
    // soporte y pasadores abajo
    g.fillStyle = "rgba(170,150,130,.22)"; g.fillRect(x + 16, Y + 156, W - 32, 1.2);
    for (let k = 0; k < 6; k++) { g.fillStyle = "rgba(170,150,130,.16)"; g.fillRect(x + 20 + k * 8, Y + 157, 0.9, 14); }
    // reflejos del vidrio
    g.fillStyle = T.lineal(g, x, 0, x + W, 0, [[0, "rgba(255,255,255,.16)"], [0.07, "rgba(255,255,255,.3)"], [0.16, "rgba(255,255,255,.04)"], [0.8, "rgba(255,255,255,0)"], [0.93, "rgba(255,255,255,.13)"], [1, "rgba(255,255,255,.04)"]]);
    g.fillRect(x, Y + 26, W, H - 40);
    g.fillStyle = T.radial(g, x + 26, Y + 20, 30, [[0, "rgba(255,255,255,.34)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(x, Y, W, 60);
    g.restore();
    g.strokeStyle = T.lineal(g, x, Y, x + W, Y + H, [[0, "rgba(255,235,215,.5)"], [0.5, "rgba(255,220,190,.12)"], [1, "rgba(255,220,190,.3)"]]); g.lineWidth = 1; vidrio(x); g.stroke();
    // pico de vacío
    g.fillStyle = "rgba(255,235,215,.28)"; g.beginPath(); g.moveTo(x + 36, Y + 1); g.quadraticCurveTo(x + 40, Y - 9, x + 44, Y + 1); g.fill();
    // reflejo sobre la madera
    g.fillStyle = T.radial(g, x + DX, B.y + 2, 46, [[0, "rgba(255,120,40,.2)"], [1, "rgba(255,120,40,0)"]]); g.fillRect(x - 10, B.y, W + 20, 26);
  }
  // los dos puntos apagados
  for (const y of [198, 246]) { T.disco(g, C, y, 5.5); g.fillStyle = "#1a0f09"; g.fill(); g.strokeStyle = "rgba(255,220,190,.2)"; g.lineWidth = 0.8; g.stroke(); }
  T.grano(c, 1.6, 3);
  imagenes.fondo = c;

  // ---------- números prendidos ----------
  for (const n of "0123456789") {
    const s = T.lienzo(W, H), gs = T.g(s);
    gs.save(); gs.beginPath(); gs.roundRect(0, 0, W, H, [38, 38, 7, 7]); gs.clip();
    gs.shadowColor = "rgba(255,80,10,.95)"; gs.shadowBlur = 26; numero(gs, n, "rgba(255,110,30,.55)"); numero(gs, n, "rgba(255,110,30,.55)");
    gs.shadowColor = "#ff7a1a"; gs.shadowBlur = 9; numero(gs, n, "#ff9440", 2.4);
    gs.shadowBlur = 3; gs.shadowColor = "#ffb060"; numero(gs, n, "#ffe6c8");
    gs.restore();
    imagenes["n" + n] = s;
  }
  // punto prendido
  const p = T.lienzo(40, 40), gp = T.g(p);
  gp.fillStyle = T.radial(gp, 20, 20, 20, [[0, "#fff0dc"], [0.22, "#ff9a45"], [0.45, "rgba(255,100,25,.5)"], [1, "rgba(255,90,20,0)"]]); gp.fillRect(0, 0, 40, 40);
  imagenes.punto = p;

  // ---------- XML ----------
  const cifras = ["floor([HOUR_0_23] / 10)", "[HOUR_0_23] % 10", "floor([MINUTE] / 10)", "[MINUTE] % 10"], tope = [2, 9, 5, 9];
  const partes = [T.xml.imagen("fondo", "fondo")];
  X.forEach((x, i) => { for (let n = 0; n <= tope[i]; n++)
    partes.push(T.xml.imagen(`v${i}n${n}`, "n" + n, { x, y: Y, w: W, h: H, alpha: 0, extra: T.xml.transform("alpha", `(${cifras[i]}) == ${n} ? 255 : 0`) })); });
  for (const [k, y] of [[0, 198], [1, 246]]) partes.push(T.xml.imagen("punto" + k, "punto", { x: C - 20, y: y - 20, w: 40, h: 40, extra: T.xml.transform("alpha", "[SECOND] % 2 == 0 ? 255 : 60") }));
  partes.push(T.xml.texto("fecha", 95, 362, 260, 26, T.xml.plantilla("%s %d %s", ["[DAY_OF_WEEK_S]", "[DAY]", "[MONTH_S]"], true), { fuente: "fino", tam: 17, color: "#E08A3C", espaciado: 0.18 }));
  const ambiente = [T.xml.texto("hora_amb", 45, 160, 360, 120, T.xml.plantilla("%02d:%02d", ["[HOUR_0_23]", "[MINUTE]"]), { fuente: "fino", tam: 108, color: "#B4622A" })];
  return {
    ficha: { nombre: "Nixie", descripcion: "Cuatro válvulas de neón sobre una base de nogal: cada número brilla con su resplandor y los dos puntos laten con los segundos. Siempre en 24 horas.", estilo: "Digital", acento: "#FF9440" },
    tipo: "DIGITAL", comentario: "Reloj de válvulas Nixie: cada número es una imagen que se prende con una expresión.",
    imagenes, xml: T.xml.soloActiva(partes) + T.xml.soloAmbiente(ambiente),
    fuentes: { fino: { archivo: "outfit300.ttf", texto: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚabcdefghijklmnñopqrstuvwxyzáéíóú0123456789:. " } },
  };
});
