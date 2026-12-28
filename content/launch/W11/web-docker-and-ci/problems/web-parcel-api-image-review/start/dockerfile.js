// Reads a Dockerfile and a .dockerignore, and works out without Docker what the image would hold.
// The rules are those of Docker's own reference: https://docs.docker.com/reference/dockerfile/

export class BuildError extends Error {}
const stop = (line, message) => {
  throw new BuildError(`line ${line}: ${message}`);
};

const KNOWN = "FROM ARG ENV WORKDIR COPY ADD RUN USER EXPOSE HEALTHCHECK CMD ENTRYPOINT LABEL STOPSIGNAL SHELL VOLUME ONBUILD MAINTAINER".split(" ");

// ---------- the text ----------

/** The instructions, one each, with the line they begin on. */
export function readInstructions(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  const found = [];
  for (let i = 0; i < lines.length; i++) {
    const comment = (s) => /^\s*(?:#|$)/.test(s);
    if (comment(lines[i])) continue;
    const line = i + 1;
    // A line that ends in one \ goes on in the next; comments and empty lines between do not count.
    const goesOn = /(^|[^\\])\\[ \t]*$/;
    let whole = lines[i].trimStart();
    while (goesOn.test(whole)) {
      whole = whole.replace(goesOn, "$1");
      do i += 1;
      while (i < lines.length && comment(lines[i]));
      if (i >= lines.length) break;
      whole += lines[i];
    }
    const [, name, rest] = /^(\S+)\s*([^]*?)\s*$/.exec(whole);
    const kind = name.toUpperCase();
    if (!KNOWN.includes(kind)) stop(line, `unknown instruction ${name}`);
    if (rest === "") stop(line, `${kind} needs something after it`);
    const here = /<<-?\s*(["']?)(\w+)\1/.exec(rest);
    let script = null;
    if (here !== null && ["RUN", "COPY", "ADD"].includes(kind)) {
      if (kind !== "RUN" || !/^(?:--\S+\s+)*<<-?\s*["']?\w+["']?$/.test(rest)) stop(line, "this reader knows << only as RUN <<EOF");
      const end = lines.findIndex((l, n) => n > i && l.replace(/^\t+/, "") === here[2]);
      if (end === -1) stop(line, `there is no ${here[2]} that ends this text`);
      script = lines.slice(i + 1, end).join("\n");
      i = end;
    }
    if (["FROM", "ARG", "WORKDIR", "COPY", "ADD", "USER", "EXPOSE"].includes(kind) && /\s#/.test(rest)) {
      stop(line, "a # in the middle of a line is no comment, give it a line of its own");
    }
    found.push({ line, kind, rest: script === null ? rest : rest.slice(0, here.index), script });
  }
  return found;
}

/** `["node", "server.js"]` as a list, or null when it is not one: then a shell gets the text. */
function asList(text) {
  if (!text.startsWith("[")) return null;
  try {
    const list = JSON.parse(text);
    return list.every((word) => typeof word === "string") ? list : null;
  } catch {
    return null;
  }
}

/** `--from=build --chown=node a b` as its flags and the rest. A flag may come twice. */
function splitFlags(text) {
  const flags = {};
  let rest = text;
  for (let found; (found = /^--([a-z-]+)(?:=("[^"]*"|\S*))?(?:\s+|$)/.exec(rest)) !== null; rest = rest.slice(found[0].length)) {
    (flags[found[1]] ??= []).push((found[2] ?? "true").replaceAll('"', ""));
  }
  return { flags, rest };
}

/**
 * The commands in a text and the words of each, as a shell reads them: quotes, \ and $NAME.
 * With `shell` false it is one command, and only spaces part the words.
 */
function read(text, vars, shell = true) {
  const commands = [[]];
  let word = null;
  let quote = "";
  const end = () => {
    if (word !== null) commands.at(-1).push(word);
    word = null;
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const rest = text.slice(i);
    const variable = quote === "'" ? null : /^\$(?:\{(\w+)(?:(:?)([-+])([^}]*))?\}|(\w+))/.exec(rest);
    if (quote !== "" && c === quote) quote = "";
    else if (quote === "" && (c === '"' || c === "'")) {
      quote = c;
      word ??= "";
    } else if (c === "\\" && quote !== "'" && i + 1 < text.length && (quote === "" || '"\\$`'.includes(text[i + 1]))) {
      i += 1;
      word = (word ?? "") + text[i];
    } else if (variable !== null) {
      const [all, name, colon, sign, other = "", plain] = variable;
      const value = vars[name ?? plain];
      const given = value !== undefined && !(colon === ":" && value === "");
      word = (word ?? "") + (sign === "+" ? (given ? other : "") : given ? value : sign === "-" ? other : (value ?? ""));
      i += all.length - 1;
    } else if (quote !== "") word += c;
    else if (shell && /^(?:&&|\|\||[;|\n])/.test(rest)) {
      end();
      if (rest.startsWith("||")) commands.at(-1).orElse = true;
      commands.push([]);
      if (/^(?:&&|\|\|)/.test(rest)) i += 1;
    } else if (/\s/.test(c)) end();
    else if (shell && c === "#" && word === null) {
      while (i + 1 < text.length && text[i + 1] !== "\n") i += 1;
    } else word = (word ?? "") + c;
  }
  end();
  return shell ? commands.filter((words) => words.length > 0) : commands[0];
}
/** One text with its quotes gone and its variables filled in. */
const fill = (text, vars) => read(text.replace(/\s/g, "\\$&"), vars, false)[0] ?? "";

/** `A=1 B="x y"`, or the old `A 1`, as pairs. */
function pairs(text, vars, line) {
  const parts = text.match(/(?:"(?:\\.|[^"\\])*"|'[^']*'|\\.|[^\s"'\\])+/g) ?? [];
  if (!parts[0]?.includes("=")) {
    const [, name, value] = /^(\S+)\s*([^]*)$/.exec(text);
    if (value === "") stop(line, "ENV needs a name and a value, NAME=value");
    return [[name, fill(value, vars)]];
  }
  return parts.map((part) => {
    if (!part.includes("=")) stop(line, `${part} has no =, it must be NAME=value`);
    const at = part.indexOf("=");
    return [part.slice(0, at), fill(part.slice(at + 1), vars)];
  });
}

// ---------- paths and patterns ----------

/** A path in the image, whole and without `.` and `..`. */
export function join(from, path) {
  const out = [];
  for (const part of (path.startsWith("/") ? path : `${from}/${path}`).split("/")) {
    if (part === "..") out.pop();
    else if (part !== "" && part !== ".") out.push(part);
  }
  return `/${out.join("/")}`;
}
const clean = (path) => join("/", path).slice(1);
const parent = (path) => path.slice(0, Math.max(path.lastIndexOf("/"), 1));
const under = (path, folder) => path.startsWith(folder === "/" ? "/" : `${folder}/`);

/** `*` and `?` stay in one folder. In .dockerignore, `**` goes through any number of them; in COPY it is only a `*`. */
function pattern(glob, deep) {
  const text = glob.replace(/\*\*\/?|[*?]|\\.|\[\^?[^\]]+\]|[.+^${}()|[\]\\]/g, (found, at) => {
    if (found.startsWith("**")) {
      if (!deep) return found.endsWith("/") ? "[^/]*/" : "[^/]*";
      return at + found.length === glob.length ? ".*" : "(?:.*/)?";
    }
    if (found === "*") return "[^/]*";
    if (found === "?") return "[^/]";
    return found.length > 1 ? found : `\\${found}`;
  });
  return new RegExp(`^${text}$`);
}
/** `src/a/b.js` with the folders it lies in. */
const withFolders = (path) => path.split("/").map((_, i, parts) => parts.slice(0, i + 1).join("/"));

/** Which of the paths a list of ignore patterns leaves. The last pattern that fits a path, or a folder it lies in, decides. */
function leave(paths, patterns) {
  const rules = patterns.map((p) => ({ back: p.startsWith("!"), path: clean(p.replace(/^!\s*/, "")) })).filter((r) => r.path !== "");
  const tests = rules.map((r) => ({ back: r.back, test: pattern(r.path, true) }));
  return paths.filter((path) => {
    let out = false;
    for (const { back, test } of tests) if (withFolders(path).some((p) => test.test(p))) out = !back;
    return !out;
  });
}

/** The project's files that Docker is given, after .dockerignore. */
export const context = (files, ignore) =>
  leave(
    files,
    ignore
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)
      .filter((l) => !l.startsWith("#"))
      .map((l) => l.trim())
      .filter((l) => l !== ""),
  );

// ---------- base images ----------

const FOLDERS = "/ /bin /etc /home /mnt /opt /root /srv /tmp /usr /usr/local /usr/local/bin /usr/src /var /var/lib /var/www".split(" ");

/** What is known of an image from outside. `known` false: this reader cannot say what is in it. */
function baseImage(from) {
  const [, name, tag] = /^(?:.*\/)?([^/:@]+)(?::([^@]*))?/.exec(from) ?? [null, from, ""];
  const node = name === "node";
  const distroless = /^nodejs\d*-debian/.test(name);
  const system = /alpine/.test(`${name}:${tag}`) ? "alpine" : node || name === "debian" || name === "ubuntu" ? "debian" : "";
  const tools = ["sh"];
  if (node) tools.push("node", "npm", "npx", "yarn", "corepack");
  if (system === "alpine") tools.push("wget", "nc");
  if (system === "debian") tools.push("bash");
  if (node && system === "debian" && !/slim/.test(tag ?? "")) tools.push("curl", "wget", "git");
  const users = new Map([["root", "0"], ["nobody", "65534"], ["daemon", "1"], ["bin", "2"], ["mail", "8"], ["games", ""], ["www-data", ""]]);
  if (node) users.set("node", "1000");
  if (distroless) users.set("nonroot", "65532");
  return {
    known: system !== "" || distroless || from === "scratch",
    system,
    tools: new Set(distroless ? ["node"] : from === "scratch" ? [] : tools),
    users,
    user: /nonroot/.test(tag ?? "") ? "nonroot" : "root",
    entrypoint: node ? { list: ["docker-entrypoint.sh"] } : distroless ? { list: ["/nodejs/bin/node"] } : null,
    cmd: node ? { list: ["node"] } : null,
  };
}

/** A version that does not move from month to month: 22.12, 22.12.0-alpine, or a digest. */
export const fixed = (from) => /@sha256:/.test(from) || /:v?\d+\.\d+[^/]*$/.test(from);

// ---------- the build ----------

const SECRET_NAME = /(?:SECRET|PASSW|TOKEN|CREDENTIAL|PRIVATE)|(?:^|_)KEY$/i;
const isSecret = (name, value = "") => (SECRET_NAME.test(name) && !/_(?:FILE|PATH)$/i.test(name)) || /:\/\/[^/\s:]*:[^@/\s]+@/.test(value);

/** Words of a shell, and commands, that change nothing this reader tells of. */
export const QUIET = "echo printf true false : set test [ if elif fi else for do done exit ls cat pwd env sleep addgroup groupadd usermod node corepack sync uname date".split(" ");

/**
 * Builds in thought. `project` is what lies in the folder: `files`, which of them are `secret`, the `port`, the `scripts`
 * of package.json, and in `build` what `npm run build` needs and makes.
 * `changed` is one file that differs from the last build: a step that takes it runs again, and so does every step after it.
 */
export function build(dockerfile, ignore, project, changed = null) {
  const given = context([...new Set([...project.files, "Dockerfile", ".dockerignore"])], ignore);
  const outside = new Map(given.map((p) => [`/${p}`, { fresh: p === changed, secret: project.secret.includes(p) }]));
  const notes = [];
  const stages = [];
  const globals = {};
  let stage = null;

  const person = (name) => [...stage.users].find(([, id]) => id !== "" && id === name)?.[0] ?? name;
  const isFolder = (path) => FOLDERS.includes(path) || stage.folders.has(path) || [...stage.image.keys()].some((p) => under(p, path));
  const addFolder = (path, owner) => {
    for (let at = path; at !== "/" && !isFolder(at); at = parent(at)) stage.folders.set(at, owner);
  };
  const mayWrite = (path) => stage.user === "root" || ["anybody", person(stage.user)].includes(stage.folders.get(path));
  const packagesIn = (folder) => {
    if ([...stage.image.keys()].some((p) => under(p, `${folder}/node_modules`.replace("//", "/")))) return "from the laptop";
    return stage.image.get(join(folder, "node_modules"))?.packages;
  };
  /** Another stage by its name or number. One that failed stops the build only when something needs it. */
  const useStage = (name) => {
    const found = stages.find((s, i) => s !== stage && (s.alias === name.toLowerCase() || String(i) === name));
    if (found?.broken) throw found.broken;
    if (found !== undefined && stage !== null) stage.uses.add(found);
    return found;
  };

  /** What a source of COPY names: `[path, place under the target]` for each file. A folder stands for what is in it. */
  const take = (files, folders, source) => {
    const from = clean(source);
    const wild = /[*?[]/.test(from);
    const test = pattern(from, false);
    const all = [...files.keys()].map((p) => p.slice(1));
    const every = new Set([...all.flatMap(withFolders), ...folders.map((f) => f.slice(1))]);
    const roots = from === "" ? [""] : wild ? [...every].filter((p) => test.test(p)) : [from].filter((p) => every.has(p));
    if (roots.length === 0 && !wild) return null;
    return roots.flatMap((root) => {
      const inside = all.filter((p) => root === "" || p.startsWith(`${root}/`)).map((p) => [p, p.slice(root === "" ? 0 : root.length + 1)]);
      const whole = files.get(`/${root}`);
      if (whole?.packages !== undefined) inside.push([root, ""]);
      return { root, folder: whole === undefined || whole.packages !== undefined, inside };
    });
  };

  const copy = (line, kind, rest) => {
    const vars = { ...stage.args, ...stage.vars };
    const { flags, rest: words } = splitFlags(rest);
    const list = (asList(words) ?? words.split(/\s+/)).map((w) => fill(w, vars));
    if (list.length < 2) stop(line, `${kind} needs what to copy and where to`);
    const to = list.pop();
    const target = join(stage.dir, to);
    const [owner = "root"] = (flags.chown?.[0] ?? "root").split(":");
    if (stage.known && !/^\d+$/.test(owner) && !stage.users.has(owner)) stop(line, `there is no user ${owner} in this image`);
    let files = outside;
    let folders = [];
    if (flags.from !== undefined) {
      const name = fill(flags.from[0], globals);
      const source = useStage(name);
      if (source === undefined) {
        if (!/[:/]/.test(name)) stop(line, `there is no stage ${name} above`);
        notes.push(`line ${line}: this reader does not know what is in ${name}`);
        files = new Map(list.map((s) => [join("/", s), { fresh: false }]));
      } else {
        files = source.image;
        folders = [...source.folders.keys()];
      }
    }
    const asFolder = /(?:^|\/)\.?$/.test(to);
    if (list.length > 1 && !asFolder && !isFolder(target)) stop(line, "with several files the place is a folder, so it must end in /");
    const left = flags.exclude === undefined ? null : new Set(leave([...files.keys()].map((p) => p.slice(1)), flags.exclude));
    for (const source of list) {
      if (/^https?:\/\//.test(source)) {
        if (kind === "COPY") stop(line, "COPY takes no address from the net, ADD does");
        stage.image.set(asFolder || isFolder(target) ? join(target, source.split("/").at(-1)) : target, { fresh: false });
        continue;
      }
      const found = take(files, folders, source);
      if (found === null) {
        const why = flags.from === undefined && project.files.includes(clean(source)) ? `${source} is left out by .dockerignore` : `there is no ${source}`;
        stop(line, `${kind} fails: ${why}`);
      }
      for (const { root, folder, inside } of found) {
        const parents = flags.parents !== undefined;
        const pieces = folder ? inside.map(([p, place]) => [p, parents ? p : place]) : [[root, parents ? root : asFolder || isFolder(target) ? root.split("/").at(-1) : ""]];
        if (folder && !parents) addFolder(target, person(owner));
        for (const [path, place] of pieces) {
          if (left !== null && !left.has(path)) continue;
          const file = files.get(`/${path}`);
          const at = join(target, `./${place}`);
          if (file.fresh) stage.again = true;
          if (file.secret) stage.secrets.add(at);
          addFolder(parent(at), person(owner));
          stage.image.set(at, { ...file });
        }
      }
    }
  };

  const npm = (line, said, words) => {
    const { image, dir } = stage;
    const plain = words.slice(1).filter((w) => !w.startsWith("-"));
    const has = (...flag) => flag.some((f) => said.includes(` ${f} `) || said.includes(` ${f.replace("=", " ")} `));
    const act = plain[0] ?? "";
    if (stage.known && !stage.tools.has(words[0])) stop(line, `RUN fails: there is no ${words[0]} in ${stage.from}`);
    if (has("-g", "--global", "--location=global")) return plain.slice(1).forEach((name) => stage.tools.add(name.replace(/(.)@.*/, "$1")));
    const exact = /^(?:ci|clean-install|ic|install-clean)$/.test(act);
    const needsWrite = () => {
      if (!mayWrite(dir)) stop(line, `${words.join(" ")} fails: ${dir} belongs to ${stage.folders.get(dir) ?? "root"}, and ${stage.user} may not write there`);
    };
    const keepsDev = has("--include=dev", "--production=false", "--no-production", "--dev", "--also=dev");
    const noDev = !keepsDev && (has("--omit=dev", "--production", "--production=true", "--only=production", "--only=prod") || stage.env.NODE_ENV === "production");
    const put = (packages) => image.set(join(dir, "node_modules"), { packages, fresh: stage.again });
    if (exact || /^(?:install|i|add)$/.test(act)) {
      if (!image.has(join(dir, "package.json"))) stop(line, `npm ${act} fails: there is no package.json in ${dir} yet`);
      if (exact && !image.has(join(dir, "package-lock.json"))) stop(line, `npm ${act} fails: there is no package-lock.json in ${dir} yet`);
      needsWrite();
      if (exact) for (const p of [...image.keys()]) if (under(p, join(dir, "node_modules"))) image.delete(p);
      put(noDev ? "production" : "all");
      stage.installs.push({ line, exact, again: stage.again });
    } else if (act === "prune") {
      if (packagesIn(dir) === undefined) stop(line, `npm prune fails: there is no node_modules in ${dir}`);
      needsWrite();
      if (noDev && packagesIn(dir) === "all") put("production");
    } else if (/^run(?:-script)?$/.test(act) || words[0] === "npx") {
      const script = words[0] === "npm" ? plain[1] : act === "tsc" ? "build" : null;
      if (script === null) return notes.push(`line ${line}: this reader does not know what ${words.join(" ")} does`);
      if (project.scripts[script] === undefined) stop(line, `npm run fails: package.json has no script ${script}`);
      if (script !== "build") return undefined;
      const name = words[0] === "npm" ? "npm run build" : words.join(" ");
      const there = packagesIn(dir);
      if (there === undefined) stop(line, `${name} fails: no packages are installed in ${dir}`);
      if (there === "production") stop(line, `${name} fails: it needs the dev packages, and they were left out`);
      for (const file of project.build.needs) if (!image.has(join(dir, file))) stop(line, `${name} fails: there is no ${join(dir, file)}`);
      needsWrite();
      for (const [from, to] of project.build.makes) {
        if (!image.has(join(dir, from))) stop(line, `${name} fails: there is no ${join(dir, from)}`);
        image.set(join(dir, to), { fresh: stage.again });
      }
    }
    return undefined;
  };

  /** One after the other. What stands after || is done only when the command before it fails. */
  const commands = (line, list) => {
    let skip = false;
    for (const one of list) {
      const { orElse } = one;
      if (skip) {
        skip = orElse === true;
        continue;
      }
      try {
        command(line, one);
        skip = orElse === true;
      } catch (error) {
        if (!orElse || !(error instanceof BuildError)) throw error;
      }
    }
  };

  const command = (line, all) => {
    const words = [...all];
    while (/^(?:then|do|else|\(|\{)$/.test(words[0])) words.shift();
    if (words.length === 0) return undefined;
    if (/^(?:export|\w+=.*)$/.test(words[0])) {
      const { env } = stage;
      const begin = words.findIndex((w) => !/^(?:export$|\w+=)/.test(w));
      const set = words.slice(0, begin === -1 ? undefined : begin).filter((w) => w !== "export");
      stage.env = { ...env, ...Object.fromEntries(set.map((w) => [w.slice(0, w.indexOf("=")), w.slice(w.indexOf("=") + 1)])) };
      // NAME=value before a command is there for that command alone.
      if (begin > 0 && words[0] !== "export") {
        command(line, words.slice(begin));
        stage.env = env;
      }
      return undefined;
    }
    const { image } = stage;
    const plain = words.slice(1).filter((w) => !w.startsWith("-"));
    const name = words[0].split("/").at(-1);
    const deep = words.some((w) => /^(?:--recursive|-\w*[rR]\w*)$/.test(w));
    if (words[0].startsWith("[") && words[0] !== "[") stop(line, `RUN fails: a list needs "double quotes", like ["npm", "ci"]`);
    if ((name === "sh" || name === "bash") && words.some((w) => /^-\w*c$/.test(w))) return commands(line, read(plain[0] ?? "", stage.env));
    if (name === "cd") stage.dir = join(stage.dir, plain[0] ?? "/root");
    else if (words[0] === "tsc") stop(line, "RUN fails: tsc is not in the PATH, call npm run build or npx tsc");
    else if (name === "tsc") npm(line, `${words.join(" ")} `, ["npx", "tsc", ...words.slice(1)]);
    else if (name === "npm" || name === "npx") npm(line, `${words.join(" ")} `, [name, ...words.slice(1)]);
    else if (["curl", "wget", "git", "sudo"].includes(name)) {
      if (stage.known && !stage.tools.has(name)) stop(line, `RUN fails: there is no ${name} in ${stage.from}`);
    }
    else if (name === "mkdir") for (const path of plain) addFolder(join(stage.dir, path), person(stage.user));
    else if (name === "rm") {
      const force = words.some((w) => /^(?:--force|-\w*f\w*)$/.test(w));
      for (const word of plain) {
        const test = pattern(join(stage.dir, word), false);
        const hit = [...image.keys(), ...stage.folders.keys()].flatMap(withFolders).filter((p) => p !== "" && test.test(p));
        const outOfSight = !under(join(stage.dir, word), stage.dir);
        if (hit.length === 0 && !force && !outOfSight) stop(line, `rm fails: there is no ${word} in ${stage.dir}`);
        if (!deep && hit.some((p) => isFolder(p))) stop(line, `rm fails: ${word} is a folder, that needs rm -r`);
        for (const path of [...image.keys(), ...stage.folders.keys()]) {
          if (withFolders(path).some((p) => p !== "" && test.test(p))) image.delete(path), stage.folders.delete(path);
        }
      }
    } else if (name === "chown" || name === "chmod") {
      const [who = "", ...paths] = plain;
      const owner = name === "chown" ? person(who.split(/[:.]/)[0]) : /^0?[0-7]?77[2367]$|^(?:a|o|ugo)?\+\w*w/.test(who) ? "anybody" : null;
      if (owner === null) return undefined;
      for (const path of paths.map((p) => join(stage.dir, p))) {
        if (isFolder(path)) stage.folders.set(path, owner);
        if (deep) for (const p of [...image.keys()].map(parent).concat([...stage.folders.keys()])) if (under(p, path)) stage.folders.set(p, owner);
      }
    } else if (["apk", "apt-get", "apt"].includes(name)) {
      if (stage.known && stage.system !== (name === "apk" ? "alpine" : "debian")) stop(line, `there is no ${name} in ${stage.from}`);
      if (stage.user !== "root") stop(line, `${name} fails: ${stage.user} may not install programs, only root may`);
      if (/^(?:add|install)$/.test(plain[0])) for (const p of plain.slice(1)) stage.tools.add(p.split("=")[0].replace(/^nodejs$/, "node"));
    } else if (name === "adduser" || name === "useradd") {
      if (name === "useradd" && stage.system === "alpine") stop(line, `there is no useradd in ${stage.from}, it has adduser`);
      if (stage.user !== "root") stop(line, `${name} fails: only root may make a user`);
      const names = plain.filter((w) => /^[a-z_][\w-]*$/i.test(w));
      for (const n of names) if (!stage.users.has(n)) stage.users.set(n, "");
      const id = /\s(?:-u|--uid)[\s=]+(\d+)/.exec(words.join(" "))?.[1];
      if (id !== undefined && names.length > 0) stage.users.set(names.at(-1), id);
    } else if (!QUIET.includes(name)) notes.push(`line ${line}: this reader does not know what ${name} does, and goes on without it`);
    return undefined;
  };

  /** A RUN: its mounts lie in the image only while it runs. */
  const run = (line, rest, script) => {
    const { flags, rest: words } = splitFlags(rest);
    const env = { ...stage.args, ...stage.vars };
    const list = script === null ? asList(words) : null;
    if (list === null && stage.known && !stage.tools.has("sh")) stop(line, `RUN fails: there is no shell in ${stage.from}`);
    const mounted = [];
    for (const mount of flags.mount ?? []) {
      const said = Object.fromEntries(mount.split(",").map((part) => [part.split("=")[0], fill(part.split("=").slice(1).join("="), env)]));
      if ((said.type ?? "bind") !== "bind") continue;
      const source = said.from === undefined ? undefined : useStage(said.from);
      if (said.from !== undefined && source === undefined) stop(line, `there is no stage ${said.from} above`);
      const target = join(stage.dir, said.target ?? said.dst ?? said.destination ?? "");
      const files = source?.image ?? outside;
      const found = take(files, [...(source?.folders.keys() ?? [])], said.source ?? said.src ?? "/");
      if (found === null) stop(line, `RUN fails: there is no ${said.source ?? said.src} to mount`);
      for (const { root, folder, inside } of found) mounted.push({ target, folder, files: folder ? inside : [[root, ""]], from: files });
    }
    const before = new Map(stage.image);
    for (const { target, files, from } of mounted) {
      for (const [path, place] of files) {
        const file = from.get(`/${path}`);
        if (file.fresh) stage.again = true;
        stage.image.set(join(target, `./${place}`), file);
      }
    }
    const { dir } = stage;
    stage.env = env;
    commands(line, list === null ? read(script ?? words, env) : [list]);
    stage.dir = dir;
    for (const { target, folder } of mounted) {
      for (const path of [...stage.image.keys()]) if (path === target || (folder && under(path, target))) stage.image.delete(path);
      for (const [path, file] of before) if (path === target || (folder && under(path, target))) stage.image.set(path, file);
    }
  };

  const step = ({ line, kind, rest, script }) => {
    const vars = { ...stage.args, ...stage.vars };
    if (kind === "ARG") {
      for (const part of rest.match(/(?:"[^"]*"|'[^']*'|\S)+/g)) {
        const [name, ...value] = part.split("=");
        stage.args[name] = value.length > 0 ? fill(value.join("="), vars) : (globals[name] ?? "");
        if (isSecret(name, stage.args[name])) stage.secrets.add(`ARG ${name}`);
      }
    } else if (kind === "ENV") {
      for (const [name, value] of pairs(rest, vars, line)) {
        stage.vars[name] = value;
        if (isSecret(name, value)) stage.secrets.add(`ENV ${name}`);
      }
    } else if (kind === "WORKDIR") {
      stage.dir = join(stage.dir, fill(rest, vars));
      addFolder(stage.dir, person(stage.user));
    } else if (kind === "COPY" || kind === "ADD") copy(line, kind, rest);
    else if (kind === "RUN") run(line, rest, script);
    else if (kind === "USER") {
      stage.user = person(fill(rest, vars).split(":")[0]);
      if (stage.user === "") stop(line, "USER has no name in it");
    } else if (kind === "EXPOSE") {
      for (const word of rest.split(/\s+/).map((w) => fill(w, vars))) {
        const port = /^(?:.*:)?(\d+(?:-\d+)?)(\/tcp|\/udp|\/sctp)?$/i.exec(word);
        if (port === null) stop(line, `EXPOSE ${word}: a port is a number`);
        stage.ports.add(port[1] + (port[2] ?? "").toLowerCase().replace("/tcp", ""));
      }
    } else if (kind === "HEALTHCHECK") {
      const { rest: words } = splitFlags(rest);
      const [, type, text] = /^(\S+)\s*([^]*)$/.exec(words) ?? [null, "", ""];
      if (!/^(?:CMD|NONE)$/i.test(type)) stop(line, "HEALTHCHECK needs CMD before the command");
      if (/^CMD$/i.test(type) && text === "") stop(line, "HEALTHCHECK CMD needs a command");
      stage.health = /^NONE$/i.test(type) ? null : { list: asList(text), text };
    } else if (kind === "CMD" || kind === "ENTRYPOINT") {
      const list = asList(rest);
      if (list === null && rest.startsWith("[")) notes.push(`line ${line}: this is no list in "double quotes", so a shell gets it as text`);
      stage[kind.toLowerCase()] = { list, text: rest };
      // A CMD that came with the base image goes when ENTRYPOINT is set; one written here stays.
      if (kind === "CMD") stage.ownCmd = true;
      else if (!stage.ownCmd) stage.cmd = null;
    } else if (kind === "SHELL") stage.shell = asList(rest) ?? stop(line, 'SHELL needs a list in "double quotes"');
  };

  for (const instruction of readInstructions(dockerfile)) {
    const { line, kind, rest } = instruction;
    if (kind === "FROM") {
      const [name, as, alias] = splitFlags(rest).rest.split(/\s+/).map((w) => fill(w, globals));
      if (!/^\S+(?:\s+as\s+[a-z][\w.-]*)?$/i.test(splitFlags(rest).rest)) stop(line, "FROM takes one image, or an image AS a name");
      if (name === "") stop(line, "FROM has no image, its ARG must come before it");
      stage = null;
      const base = useStage(name);
      const fresh = { from: name, image: new Map(), folders: new Map(name.split(/[:@]/)[0].endsWith("node") ? [["/home/node", "node"]] : []), vars: {}, args: {}, dir: "/", ports: new Set(), health: null, shell: ["/bin/sh", "-c"], secrets: new Set(), ever: new Set(), again: false, ...baseImage(name) };
      const old = base ?? fresh;
      if (base === undefined && !fresh.known) notes.push(`line ${line}: this reader does not know what is in ${name}`);
      stage = { ...old, alias: as && alias.toLowerCase(), broken: null, ownCmd: false, installs: [], again: old.again, layers: [], uses: new Set(base ? [base] : []) };
      for (const key of ["image", "folders", "users"]) stage[key] = new Map(old[key]);
      for (const key of ["ports", "secrets", "ever", "tools"]) stage[key] = new Set(old[key]);
      for (const key of ["vars", "args"]) stage[key] = { ...old[key] };
      stages.push(stage);
      continue;
    }
    if (stage === null) {
      if (kind !== "ARG") stop(line, `${kind} comes before FROM`);
      for (const [, name, value = ""] of rest.matchAll(/(\w+)(?:=("[^"]*"|'[^']*'|\S*))?/g)) globals[name] = fill(value, globals);
      continue;
    }
    if (stage.broken) continue;
    try {
      step(instruction);
    } catch (error) {
      if (!(error instanceof BuildError)) throw error;
      stage.broken = error;
      continue;
    }
    if (["RUN", "COPY", "ADD"].includes(kind)) stage.layers.push({ line, text: `${kind} ${rest}`, again: stage.again });
    // Each step is a layer. What a layer holds stays in the image, though a later one takes it away.
    for (const [path, file] of stage.image) stage.ever.add(file.packages === "all" ? "the dev packages" : path);
  }
  if (stage === null) throw new BuildError("there is no FROM in it");
  if (stage.broken) throw stage.broken;
  const used = new Set([stage]);
  for (const s of used) for (const other of s.uses) used.add(other);
  for (const s of stages) if (!used.has(s)) notes.push(`stage ${s.alias ?? stages.indexOf(s)} is not used by the last one, so Docker does not build it`);
  const now = new Set([...stage.image].map(([path, file]) => (file.packages === "all" ? "the dev packages" : path)));
  const buried = [...stage.ever].filter((path) => !now.has(path));
  return { ...stage, stages: stages.length, used: [...used], given, buried, notes, packagesIn };
}

// ---------- a container of the image ----------

/** What a container runs: all its words, and `first`, the program that gets the stop signal. */
export function starts(image) {
  const { entrypoint, cmd, shell, vars } = image;
  const form = (part) => part.list ?? [...shell, part.text];
  if (entrypoint === null && cmd === null) return null;
  // The shell form of ENTRYPOINT takes no words from CMD.
  const words = entrypoint === null ? form(cmd) : [...form(entrypoint), ...(entrypoint.list !== null && cmd !== null ? form(cmd) : [])];
  let run = words;
  // The node image's own script puts node before what is no program, then makes way for it.
  if (run[0]?.split("/").at(-1) === "docker-entrypoint.sh") {
    run = run.slice(1);
    if (run.length === 0 || /^-|\s|\.[cm]?js$/.test(run[0]) || (image.known && !/^\//.test(run[0]) && !image.tools.has(run[0]))) run = ["node", ...run];
  }
  let inner = run;
  let first = run[0];
  // tini and dumb-init are made to hand the signal on.
  while (/(?:^|\/)(?:tini|dumb-init)$/.test(inner[0] ?? "")) {
    if (image.known && !image.tools.has(inner[0].split("/").at(-1))) break;
    inner = inner.slice(1);
    while (inner[0]?.startsWith("-")) inner = inner.slice(1);
    first = inner[0];
  }
  if (/(?:^|\/)(?:ba)?sh$/.test(inner[0] ?? "") && /^-\w*c$/.test(inner[1] ?? "")) {
    const last = read(inner[2] ?? "", vars).at(-1) ?? [];
    inner = last[0] === "exec" ? last.slice(1) : last;
    if (last[0] === "exec") first = inner[0];
  }
  return { words: run, inner, first: first?.split("/").at(-1) === "node" ? "node" : (first ?? "nobody") };
}

/** The words of the health command, or null when nobody asks. */
export function healthWords(image) {
  if (image.health === null) return null;
  return image.health.list ?? read(image.health.text, image.vars)[0] ?? [];
}
