// Piezas compartidas por las caras de vestir (presidente, gala, tanque, regulador, orfebre, sector).
T.A = {};
// Rampa de metal: b de 0 (sombra) a 1 (brillo). paleta: [oscuro, medio, claro].
T.A.rampa = (b, [o, m, c]) => {
  const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const t = Math.max(0, Math.min(1, b)), [p, q, k] = t < 0.5 ? [hx(o), hx(m), t * 2] : [hx(m), hx(c), (t - 0.5) * 2];
  return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(",")})`;
};
T.A.ORO = ["#5e410d", "#d4a943", "#fff8d6"];
T.A.ORO_ROSA = ["#5f3422", "#d49a7c", "#ffeadd"];
T.A.PLATA = ["#5d646b", "#cdd2d6", "#ffffff"];
// Cuánta luz recibe una cara cuya normal apunta al ángulo "grados" (del reloj). La luz viene de las 10 y media;
// hay un segundo brillo, más flojo, del lado opuesto (el rebote), como en el metal pulido.
T.A.luz = (grados) => { const d = Math.cos(T.rad(grados - 315)); return d > 0 ? 0.42 + 0.58 * d ** 1.6 : 0.42 - 0.42 * (-d) ** 0.7 + 0.5 * Math.max(0, -d - 0.82) / 0.18; };
// Acero azulado (pavonado) y versión clara para el modo ambiente.
T.A.azul = (g, w = 6, cx = T.C) => T.lineal(g, cx - w / 2, 0, cx + w / 2, 0, [[0, "#8aa2ff"], [0.38, "#2f4bc4"], [1, "#0f1858"]]);
T.A.claro = () => "#d2d4d8";
// Aguja Breguet: caña fina, "manzana" calada cerca de la punta y punta afilada.
T.A.breguet = (largo, ancho, cola, pintar, o = {}) => T.aguja((g) => {
  const C = T.C, rA = ancho * 1.55, yA = C - largo * 0.74;
  g.fillStyle = pintar(g, ancho * 3.5);
  T.poligono(g, [[C - ancho / 2, C + cola], [C + ancho / 2, C + cola], [C + ancho * 0.26, yA + rA * 0.85], [C - ancho * 0.26, yA + rA * 0.85]]); g.fill();
  g.beginPath(); g.arc(C, yA, rA, 0, Math.PI * 2); g.arc(C, yA - rA * 0.14, rA * 0.6, 0, Math.PI * 2, true); g.fill("evenodd");
  T.poligono(g, [[C - ancho * 0.3, yA - rA * 0.86], [C + ancho * 0.3, yA - rA * 0.86], [C, C - largo]]); g.fill();
  T.disco(g, C, C, ancho * 1.25); g.fill();
  if (cola > 0) { T.disco(g, C, C + cola, ancho * 0.62); g.fill(); }
}, ancho * 3.5, { sombraAlfa: 0.4, sombraBlur: 2.5, ...o });
// Horas y minutos con sombra en modo activo y un juego claro para ambiente (agujas oscuras).
// def: { hora, minuto, horaAmb, minutoAmb } de T.aguja. Escribe las imágenes y devuelve el XML.
T.A.agujas = (imagenes, def, { sombras = true } = {}) => {
  const apagar = T.xml.ambiente("alpha", 0), prender = T.xml.ambiente("alpha", 255), manos = [];
  for (const [tipo, n, dx, dy] of [["Hour", "hora", 2, 3], ["Minute", "minuto", 3, 5]]) {
    const a = def[n]; if (!a) continue;
    imagenes[n] = a.img;
    if (sombras) { imagenes[n + "_s"] = a.sombra; manos.push({ tipo, recurso: n + "_s", a, dx, dy, extra: apagar }); }
    manos.push({ tipo, recurso: n, a, extra: apagar });
    imagenes[n + "_amb"] = def[n + "Amb"].img; manos.push({ tipo, recurso: n + "_amb", a, alpha: 0, extra: prender });
  }
  return T.xml.agujas(manos);
};
// Segundero central con sombra, apagado en ambiente.
T.A.segundero = (imagenes, a) => {
  const apagar = T.xml.ambiente("alpha", 0);
  imagenes.segundo = a.img; imagenes.segundo_s = a.sombra;
  return T.xml.agujas([{ tipo: "Second", recurso: "segundo_s", a, dx: 4, dy: 7, extra: apagar }, { tipo: "Second", recurso: "segundo", a, extra: apagar }]);
};
// Bisel pulido liso (aro con brillos que siguen la luz).
T.A.biselPulido = (g, r0, r1, paleta = T.A.PLATA) => {
  const C = T.C, p = (b) => T.A.rampa(b, paleta);
  g.save(); T.aro(g, C, C, r0, r1); g.clip("evenodd");
  g.fillStyle = T.conico(g, C, C, -45, [[0, p(1)], [0.09, p(0.72)], [0.21, p(0.2)], [0.33, p(0.66)], [0.45, p(0.93)], [0.5, p(0.6)], [0.62, p(0.12)], [0.76, p(0.5)], [0.88, p(0.86)], [1, p(1)]]);
  g.fillRect(0, 0, 450, 450);
  g.fillStyle = T.radial(g, C, C, r1, [[r0 / r1, "rgba(0,0,0,.14)"], [(r0 + (r1 - r0) * 0.35) / r1, "rgba(0,0,0,0)"], [0.985, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.35)"]]); g.fillRect(0, 0, 450, 450);
  g.restore();
};
