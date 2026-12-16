// Convierte íconos Lucide (SVG de lucide-static) en trazos para Kotlin (marca/.../Lucide.kt). Uso: scripts/iconos.sh
import fs from "node:fs";
const [dir, out, ...nombres] = process.argv.slice(2);
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const n = (v) => Number(v ?? 0);
function aPath(tag, a) {
  switch (tag) {
    case "path": return a.d;
    case "circle": { const { cx, cy, r } = { cx: n(a.cx), cy: n(a.cy), r: n(a.r) };
      return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`; }
    case "ellipse": { const cx = n(a.cx), cy = n(a.cy), rx = n(a.rx), ry = n(a.ry);
      return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`; }
    case "line": return `M${a.x1} ${a.y1}L${a.x2} ${a.y2}`;
    case "polyline": case "polygon": { const p = a.points.trim().split(/[\s,]+/);
      let d = `M${p[0]} ${p[1]}`; for (let i = 2; i < p.length; i += 2) d += `L${p[i]} ${p[i + 1]}`;
      return tag === "polygon" ? d + "Z" : d; }
    case "rect": { const x = n(a.x), y = n(a.y), w = n(a.width), h = n(a.height), r = n(a.rx ?? a.ry);
      if (!r) return `M${x} ${y}h${w}v${h}h${-w}Z`;
      return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`; }
  }
  throw new Error("etiqueta " + tag);
}
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());
let kt = `// GENERADO por scripts/iconos.mjs desde lucide-static (ISC, licencia en marca/fuente/LICENSE-lucide.txt). No editar a mano.
package org.duckdns.terwatch.marca

/** Trazos de los íconos Lucide (lienzo de 24 × 24). Se dibujan con [Icono]: trazo de 2, puntas redondas, uniones en ángulo. */
object Lucide {
`;
for (const nombre of nombres) {
  const svg = fs.readFileSync(`${dir}/${nombre}.svg`, "utf8");
  const partes = [...svg.matchAll(/<(path|circle|ellipse|line|polyline|polygon|rect)\b([^>]*)\/>/g)].map((m) => aPath(m[1], attrs(m[2])));
  kt += `    val ${camel(nombre)} = listOf(\n${partes.map((p) => `        "${p}",`).join("\n")}\n    )\n`;
}
kt += "}\n";
fs.writeFileSync(out, kt);
