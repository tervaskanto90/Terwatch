// Taller de caras con capas de imagen. Dibuja con Chromium (Playwright) y escribe la cara entera:
//   faces/<id>/ficha.json, src/main/res/raw/watchface.xml, src/main/res/drawable-nodpi/*.png y src/main/res/font/*.ttf
// Después corre previews.cjs. Cada cara está en scripts/taller/caras/<id>.js; la librería de dibujo, en lib.js.
//
// Uso: node scripts/taller/taller.cjs [id ...]      (sin ids: todas)
// Hace falta pyftsubset (pip install fonttools) para recortar las letras que la cara usa en vivo (fecha, etc.).
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");

const { achicar } = require("../png.cjs");

const aqui = __dirname, raiz = path.resolve(aqui, "../..");

async function main() {
  // Los archivos que empiezan con "_" son piezas compartidas (p. ej. _buzo.js), no caras.
  const archivos = fs.readdirSync(path.join(aqui, "caras")).filter((f) => f.endsWith(".js")).sort();
  const todas = archivos.filter((f) => !f.startsWith("_")).map((f) => f.replace(/\.js$/, ""));
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : todas;
  const navegador = await chromium.launch();
  for (const id of ids) {
    const pagina = await navegador.newPage();
    pagina.on("console", (m) => console.log(`  [${id}] ${m.text()}`));
    await pagina.setContent("<body></body>");
    const fuentes = {};
    for (const f of fs.readdirSync(path.join(aqui, "fuentes")).filter((f) => f.endsWith(".ttf"))) {
      fuentes[f.replace(/\.ttf$/, "")] = fs.readFileSync(path.join(aqui, "fuentes", f)).toString("base64");
    }
    await pagina.evaluate(async (fs_) => {
      for (const [familia, datos] of Object.entries(fs_)) {
        const f = new FontFace(familia, Uint8Array.from(atob(datos), (c) => c.charCodeAt(0)));
        await f.load(); document.fonts.add(f);
      }
    }, fuentes);
    await pagina.addScriptTag({ content: fs.readFileSync(path.join(aqui, "lib.js"), "utf8") + "\nwindow.T = T;" });
    // Se cargan las piezas compartidas y sólo la cara pedida: un error en otra cara no frena a ésta.
    for (const f of archivos.filter((f) => f.startsWith("_") || f === id + ".js")) await pagina.addScriptTag({ content: fs.readFileSync(path.join(aqui, "caras", f), "utf8") });
    pagina.on("pageerror", (e) => console.log(`  [${id}] ERROR ${e.message}`));
    const r = await pagina.evaluate(async (id_) => {
      const c = await T.caras[id_]();
      const imagenes = {};
      for (const [n, lienzo] of Object.entries(c.imagenes)) imagenes[n] = lienzo.toDataURL("image/png").split(",")[1];
      return { ...c, imagenes, xml: T.documento(c.tipo, c.xml, `${c.ficha.nombre} (WFF 4). ${c.comentario}`) };
    }, id);
    await pagina.close();

    const dir = path.join(raiz, "faces", id), res = path.join(dir, "src/main/res");
    for (const d of ["raw", "xml", "drawable-nodpi"]) fs.mkdirSync(path.join(res, d), { recursive: true });
    for (const f of fs.readdirSync(path.join(res, "drawable-nodpi"))) fs.rmSync(path.join(res, "drawable-nodpi", f));
    let peso = 0;
    for (const [n, b64] of Object.entries(r.imagenes)) {
      if (!/^[a-z][a-z0-9_]*$/.test(n)) throw new Error(`${id}: nombre de imagen inválido: ${n}`);
      const png = achicar(Buffer.from(b64, "base64")); peso += png.length;
      fs.writeFileSync(path.join(res, "drawable-nodpi", n + ".png"), png);
    }
    fs.writeFileSync(path.join(res, "raw/watchface.xml"), r.xml);
    fs.copyFileSync(path.join(raiz, "faces/_plantilla/src/main/AndroidManifest.xml"), path.join(dir, "src/main/AndroidManifest.xml"));
    fs.copyFileSync(path.join(raiz, "faces/_plantilla/src/main/res/xml/watch_face_info.xml"), path.join(res, "xml/watch_face_info.xml"));
    // La ficha conserva la versión que tenga (se sube a mano al cambiar la cara).
    const rutaFicha = path.join(dir, "ficha.json");
    const previa = fs.existsSync(rutaFicha) ? JSON.parse(fs.readFileSync(rutaFicha, "utf8")) : {};
    // "agregada": el día en que se sumó, sólo en las caras nuevas (lo usa el teléfono para marcar las nuevas).
    const agregada = previa.id ? previa.agregada : new Date().toISOString().slice(0, 10);
    // "temas": para los filtros del teléfono; si la cara no los dice, quedan los que tenía.
    const temas = r.ficha.temas || previa.temas;
    const ficha = { id, ...r.ficha, temas, complicaciones: 0, ambiente: true, version: previa.version || 1, versionNombre: previa.versionNombre || "1.0", agregada };
    fs.writeFileSync(rutaFicha, JSON.stringify(ficha, null, 2) + "\n");
    fs.rmSync(path.join(res, "font"), { recursive: true, force: true });
    for (const [familia, f] of Object.entries(r.fuentes || {})) {
      fs.mkdirSync(path.join(res, "font"), { recursive: true });
      execFileSync("pyftsubset", [path.join(aqui, "fuentes", f.archivo), `--text=${f.texto}`, `--output-file=${path.join(res, "font", familia + ".ttf")}`, "--layout-features=*"]);
    }
    console.log(`${id}: ${Object.keys(r.imagenes).length} imágenes, ${Math.round(peso / 1024)} KB`);
  }
  await navegador.close();
  try { execFileSync("node", [path.join(raiz, "scripts/previews.cjs"), ...ids.map((i) => path.join(raiz, "faces", i))], { stdio: "inherit" }); }
  catch (e) { process.exitCode = e.status || 1; }
}
main().catch((e) => { console.error(e); process.exit(1); });
