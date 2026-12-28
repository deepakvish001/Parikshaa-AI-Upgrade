/**
 * Makes `kit/`, what Code Studio's compiler and React are served from, out of the packages the lock file pins:
 *
 *   compiler.js        TypeScript as one ES module, for a browser and for Node alike
 *   types.json         the language's and the DOM's declarations, comments taken out: {"/lib/lib.dom.d.ts": "…"}
 *   react.json         React as ES modules by name: {"react": "…", "react-dom/client": "…", …}
 *   react-types.json   its declarations, as types.json
 *
 * Only made again when a version or this file changed (kit/stamp).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const at = (name) => dirname(require.resolve(`${name}/package.json`));
const version = (name) => JSON.parse(readFileSync(join(at(name), "package.json"), "utf8")).version;
const PACKAGES = ["typescript-js", "react", "react-dom", "@types/react", "@types/react-dom", "csstype", "rolldown"];
const OUT = join(here, "kit");
const FILES = ["compiler.js", "types.json", "react.json", "react-types.json"];

const stamp = createHash("sha256")
  .update(readFileSync(fileURLToPath(import.meta.url)))
  .update(JSON.stringify(PACKAGES.map((p) => [p, version(p)])))
  .digest("hex");
const mark = join(OUT, "stamp");
if (existsSync(mark) && readFileSync(mark, "utf8") === stamp && FILES.every((f) => existsSync(join(OUT, f)))) process.exit(0);
mkdirSync(OUT, { recursive: true });

const { rolldown } = await import("rolldown");
/** One module from a few lines that import what it is of. */
async function bundle(source, { define = {}, ...options } = {}) {
  const made = await rolldown({
    input: "kit-entry",
    plugins: [{ name: "kit-entry", resolveId: (id) => (id === "kit-entry" ? join(here, "kit-entry.js") : null), load: (id) => (id === join(here, "kit-entry.js") ? source : null) }],
    transform: { define: { "process.env.NODE_ENV": '"production"', ...define } },
    logLevel: "silent",
    ...options,
  });
  const { output } = await made.generate({ format: "es", minify: true, codeSplitting: false });
  return output[0].code;
}

const ts = require("typescript-js");
// Built as for a browser, for Node too: it then has no file system of its own, whoever's text it reads.
const NODE = ["fs", "path", "os", "inspector", "perf_hooks", "module", "crypto", "url"];
const compiler = await bundle(`import ts from "typescript-js"; export default ts;`, {
  platform: "browser",
  define: { "process.browser": "true" },
  plugins: [
    {
      name: "kit",
      resolveId: (id) => (id === "kit-entry" ? join(here, "kit-entry.js") : NODE.includes(id) || id.startsWith("node:") ? `\0none` : null),
      load: (id) => (id === join(here, "kit-entry.js") ? `import ts from "typescript-js"; export default ts;` : id === "\0none" ? "module.exports = {};" : null),
    },
  ],
});
writeFileSync(join(OUT, "compiler.js"), compiler);

/** A declaration file without its comments, but for the lines that name other files. */
const printer = ts.createPrinter({ removeComments: true });
function bare(text) {
  const file = ts.createSourceFile("x.d.ts", text, ts.ScriptTarget.ESNext, true);
  const refs = [...text.matchAll(/^\/\/\/\s*<reference (?:lib|path)=.*$/gm)].map((m) => m[0]);
  return `${refs.join("\n")}\n${printer.printFile(file).replace(/^\/\/\/.*\n/gm, "").replace(/^ +/gm, "")}`;
}
const lib = join(at("typescript-js"), "lib");
const types = {};
const take = (name) => {
  const path = `/lib/${name}`;
  if (types[path] !== undefined) return;
  const text = bare(readFileSync(join(lib, name), "utf8"));
  types[path] = text;
  for (const m of text.matchAll(/<reference lib="([^"]+)"/g)) take(`lib.${m[1]}.d.ts`);
};
for (const name of ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"]) take(name);
writeFileSync(join(OUT, "types.json"), JSON.stringify(types));

// React as one module, and beside it the names a page imports: the copy that react-dom uses is the page's own.
const NAMES = { react: "React", "react/jsx-runtime": "Jsx", "react-dom": "Dom", "react-dom/client": "Client" };
const all = await bundle(Object.entries(NAMES).map(([name, as]) => `import ${as} from ${JSON.stringify(name)};`).join("\n") + `\nexport { ${Object.values(NAMES).join(", ")} };`, { platform: "browser" });
const react = { "#react": all };
process.env.NODE_ENV = "production";
for (const [name, as] of Object.entries(NAMES)) {
  const names = Object.keys(require(name)).filter((n) => /^[A-Za-z]\w*$/.test(n) && n !== "default");
  react[name] = `import { ${as} as all } from "#react";\nexport default all;\nexport const { ${names.join(", ")} } = all;\n`;
}
writeFileSync(join(OUT, "react.json"), JSON.stringify(react));

const reactTypes = {};
for (const [pkg, files] of [["@types/react", ["index.d.ts", "global.d.ts", "jsx-runtime.d.ts"]], ["@types/react-dom", ["index.d.ts", "client.d.ts"]], ["csstype", ["index.d.ts"]]]) {
  for (const f of files) reactTypes[`/node_modules/${pkg}/${f}`] = bare(readFileSync(join(at(pkg), f), "utf8"));
  reactTypes[`/node_modules/${pkg}/package.json`] = JSON.stringify({ name: pkg, version: version(pkg), types: "index.d.ts" });
}
writeFileSync(join(OUT, "react-types.json"), JSON.stringify(reactTypes));
writeFileSync(mark, stamp);
const { gzipSync } = await import("node:zlib");
for (const f of FILES) process.stdout.write(`studio-kit: ${f} ${(gzipSync(readFileSync(join(OUT, f))).length / 1024).toFixed(0)} KB gzipped\n`);
