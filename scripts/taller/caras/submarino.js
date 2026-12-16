// Submarino: el reloj de buceo de acero de toda la vida. Bisel negro de 60 minutos.
T.cara("submarino", () => {
  const C = T.C;
  const r = T.buzo({
    marca: "SUBMARINO", lineas: ["AUTOMÁTICO · FECHA"], pie: [{ t: "300 m = 1000 ft" }, { t: "CRONÓMETRO", tam: 7.6 }],
    bisel: {
      fondo: (g) => { g.save(); T.aro(g, C, C, 187, 217); g.fillStyle = "#0b0b0d"; g.fill("evenodd"); g.restore(); },
      marcas: (g, grabado, platino) => {
        grabado((s) => { if (!s) g.fillStyle = platino(g, C - 14, 10, 28, 24); T.poligono(g, [[C - 14, 12.5], [C + 14, 12.5], [C, 35]]); g.fill(); });
        for (let m = 1; m < 60; m++) {
          if (m % 10 === 0) grabado((s) => T.buzoNumero(g, String(m), m * 6, 202, { relleno: s ? "rgba(0,0,0,.75)" : "#d5d9dd" }));
          else if (m % 5 === 0) grabado((s) => T.girado(g, m * 6, () => { if (!s) g.fillStyle = "#d5d9dd"; g.fillRect(C - 2.6, 13, 5.2, 20); }));
          else if (m < 15) grabado((s) => T.girado(g, m * 6, () => { if (!s) g.fillStyle = "#d5d9dd"; g.fillRect(C - 1, 13, 2, 11); }));
        }
        // perla luminosa
        T.disco(g, C, 23, 5.6); g.fillStyle = T.metal(g, C - 6, 17, 12, 12, T.ORO_BLANCO); g.fill();
        T.disco(g, C, 23, 4); g.fillStyle = "#f4f7ee"; g.fill();
      },
    },
  });
  return {
    ficha: { nombre: "Submarino", descripcion: "El buzo de acero de toda la vida: bisel de cerámica negra, índices aplicados, aguja de horas con círculo partido y fecha con lupa.", estilo: "Analógica", acento: "#D5D9DD" },
    tipo: "ANALOG", comentario: "Buzo negro con bisel de 60 minutos.", ...r,
  };
});
