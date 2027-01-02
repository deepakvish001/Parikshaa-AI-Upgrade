// Product ki apni cheezein mock me laata hai: CSS, animation (dots.js), icons, font, 3D tasveer. Pehle `npm run build`.
// Chalana: node docs/learn/mock-v8/tools/build.mjs
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = join(dirname(fileURLToPath(import.meta.url)), ".."), ROOT = join(HERE, "../../..");
const { PUBLIC_CSS } = await import(join(ROOT, "packages/api/dist/public-style.js"));
const { icon } = await import(join(ROOT, "packages/api/dist/public-icons.js"));
const { publicFont } = await import(join(ROOT, "packages/api/dist/public-fonts.js"));
let css = PUBLIC_CSS;
for (const [address, file] of new Set([...PUBLIC_CSS.matchAll(/url\("\/site\/-\/fonts\/([\w.-]+)"\)/g)].map((m) => m[0])).entries().map(([a]) => [a, /fonts\/([\w.-]+)"/.exec(a)[1]])) {
  const name = file.replace(/\.[0-9a-f]{12}\./, ".");
  writeFileSync(join(HERE, "fonts", name), publicFont(file));
  css = css.replaceAll(address, `url("fonts/${name}")`);
}
writeFileSync(join(HERE, "base.css"), `/* packages/api/src/public-style.ts se bani (tools/build.mjs). Yahan mat badlo; mock ka apna: page.css */\n${css}\n`);
copyFileSync(join(ROOT, "packages/web/public/dots.js"), join(HERE, "dots.js"));
const NAMES = ["arrow-right", "check", "circle-check", "target", "trophy", "calendar-check", "tree-palm", "graduation-cap", "sun", "moon", "network", "code-xml", "pause", "play", "timer", "flame", "database", "brain", "layers", "square-terminal", "cpu"];
writeFileSync(join(HERE, "icons.js"), `// packages/api/src/public-icons.ts se (tools/build.mjs)\nwindow.ICONS = ${JSON.stringify(Object.fromEntries(NAMES.map((n) => [n, icon(n, "ic")])))};\n`);
const ART = ["c", "cpp", "java", "python", "js", "numpy", "math", "patterns", "book", "dbms", "cn", "os"];
for (const a of ART) copyFileSync(join(ROOT, `packages/web/public/art/${a}.webp`), join(HERE, `art/${a}.webp`));
console.log("ok", readFileSync(join(HERE, "base.css")).length);
