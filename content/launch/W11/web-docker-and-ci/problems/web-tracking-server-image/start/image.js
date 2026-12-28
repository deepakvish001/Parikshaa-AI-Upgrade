// node image.js              what the image would hold, and how it would start
// node image.js change FILE  what is built again when only that file has changed
import { existsSync, readFileSync } from "node:fs";
import { build, BuildError, fixed, healthWords, join, QUIET, starts } from "./dockerfile.js";
import { project } from "./project.js";

const read = (name) => (existsSync(name) ? readFileSync(name, "utf8") : "");
const say = (name, value) => console.log(`${name}: ${String(value).replace(/\s+/g, " ")}`);
const sayAll = (name, list) => {
  console.log(`${name}:${list.length === 0 ? " none" : ""}`);
  for (const one of [...list].sort()) console.log(`  ${one}`);
};

/** The file that node is started with, from the image's root, or null. */
function program(image, start) {
  const at = start.inner.findIndex((w) => /(?:^|\/)node$/.test(w));
  const names = at === -1 ? [] : start.inner.slice(at + 1).filter((w) => !w.startsWith("-"));
  const paths = names.map((name) => join(image.dir, name));
  return paths.flatMap((p) => [p, `${p}.js`, `${p}/index.js`]).find((p) => image.image.has(p)) ?? paths[0] ?? null;
}

/** The packages that a program in this folder finds: in the folder itself, or in one above it. */
function packages(image, folder) {
  for (let at = folder; ; at = join(at, "..")) {
    const found = image.packagesIn(at);
    if (found !== undefined) return found;
    if (at === "/") return "none";
  }
}

function health(image, port) {
  const words = healthWords(image);
  if (words === null) return "nobody asks";
  const tool = words[0]?.split("/").at(-1);
  const text = words.join(" ");
  if (project.health !== undefined && !text.includes(project.health)) return `the command does not ask for ${project.health}`;
  const lost = image.health.list === null && !image.tools.has("sh") ? "sh" : image.tools.has(tool) || QUIET.includes(tool) ? null : tool;
  if (image.known && lost !== null) return `${lost} is not in ${image.from}`;
  if (/^(?:echo|printf|true|:)$/.test(tool) || !/\b(?:curl|wget|nc|fetch|https?|net|request)\b/.test(text)) return `${tool} asks nobody`;
  // $PORT in a list is never filled in. A shell has filled it in by now, and node reads process.env.PORT by itself.
  const byName = /env\.PORT\b/.test(text) && image.vars.PORT === port;
  if (!new RegExp(`\\b${port}\\b`).test(text) && !byName) return `the command does not ask at port ${port}`;
  return `${tool} asks for ${project.health ?? "an answer"}`;
}

function report(image) {
  const start = starts(image);
  const file = start === null ? null : program(image, start);
  const port = String(image.vars.PORT ?? project.port);
  const ports = [...image.ports];
  const lost = file === null ? "" : !image.image.has(file) ? " (it is not in the image)" : image.known && !image.tools.has("node") ? ` (there is no node in ${image.from})` : "";
  const installs = image.used.flatMap((s) => s.installs);

  say("base", [...new Set(image.used.map((s) => s.from))].join(", "));
  say("fixed version", image.used.every((s) => fixed(s.from)) ? "yes" : "no");
  say("stages", image.stages);
  say("folder", image.dir);
  say("installed with", installs.length === 0 ? "nothing" : installs.every((i) => i.exact) ? "npm ci" : "npm install");
  say("packages", packages(image, file === null || lost !== "" ? image.dir : join(file, "..")));
  say("secrets inside", [...image.secrets].sort().join(", ") || "none");
  say("NODE_ENV", image.vars.NODE_ENV || "not set");
  say("port", (ports.join(" ") || "none") + (ports.length > 0 && !ports.includes(port) ? ` (but the server listens on ${port})` : ""));
  say("health", health(image, port));
  say("runs as", !image.known || image.users.has(image.user) || /^\d+$/.test(image.user) ? image.user : `${image.user} (nobody made this user)`);
  say("starts", start === null ? "nothing" : start.words.join(" "));
  say("program", file === null ? "none" : file + lost);
  say("stop signal goes to", start === null ? "nobody" : start.first);
  sayAll("files in the image", [...image.image].filter(([, f]) => f.packages === undefined).map(([path]) => path));
  sayAll("still in an older layer", image.buried);
  sayAll("given to Docker", image.given);
}

const [what, file] = process.argv.slice(2);
try {
  if (what === "change" && !project.files.includes(file)) throw new BuildError(`there is no file ${file} in project.js`);
  const image = build(read("Dockerfile"), read(".dockerignore"), project, what === "change" ? file : null);
  if (what === "change") {
    const again = image.used.flatMap((s) => s.layers).filter((l) => l.again).sort((a, b) => a.line - b.line);
    console.log(`${file} changed, built again:${again.length === 0 ? " nothing" : ""}`);
    for (const { line, text } of again) console.log(`  line ${line}: ${text}`);
    say("packages", image.used.some((s) => s.installs.some((i) => i.again)) ? "installed again" : "kept from the last build");
  } else report(image);
  for (const note of image.notes) say("note", note);
} catch (error) {
  console.error(error instanceof BuildError ? `The build stops. ${error.message}` : `This reader cannot go on: ${error.message}`);
  process.exit(1);
}
