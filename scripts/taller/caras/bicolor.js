// Bicolor: el GMT de piloto con bisel azul y rojo de 24 horas y una cuarta aguja que da una vuelta por día.
T.cara("bicolor", () => {
  const C = T.C;
  const r = T.buzo({
    gmt: true, marca: "BICOLOR", lineas: ["GMT · AUTOMÁTICO"], pie: [{ t: "DOS HUSOS", color: "#e2283f" }, { t: "CRONÓMETRO", tam: 7.6 }],
    bisel: {
      fondo: (g) => {
        g.save(); T.aro(g, C, C, 187, 217); g.clip("evenodd");
        g.fillStyle = "#13295c"; g.fillRect(0, 0, 450, C); g.fillStyle = "#9a1626"; g.fillRect(0, C, 450, C);
        g.restore();
      },
      marcas: (g, grabado, platino) => {
        grabado((s) => { if (!s) g.fillStyle = platino(g, C - 12, 10, 24, 22); T.poligono(g, [[C - 12, 13], [C + 12, 13], [C, 33]]); g.fill(); });
        for (let h = 1; h < 24; h++) {
          if (h % 2 === 0) grabado((s) => T.buzoNumero(g, String(h), h * 15, 202, { tam: 24, relleno: s ? "rgba(0,0,0,.75)" : "#e3e6e9" }));
          else grabado((s) => T.girado(g, h * 15, () => { if (!s) g.fillStyle = "#e3e6e9"; T.disco(g, C, 23, 3.6); g.fill(); }));
        }
      },
    },
  });
  return {
    ficha: { nombre: "Bicolor", descripcion: "El GMT de los pilotos: bisel azul y rojo de 24 horas y una cuarta aguja roja que da una vuelta por día.", estilo: "Analógica", acento: "#C8102E" },
    tipo: "ANALOG", comentario: "GMT con bisel de 24 horas en dos colores.", ...r,
  };
});
