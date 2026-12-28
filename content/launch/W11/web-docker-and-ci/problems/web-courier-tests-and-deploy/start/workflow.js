// Reads a workflow file as GitHub Actions does and plays an event through it: does it start, which jobs run, how each
// step ends. Nothing is really run. What the office's commands do is told by `world`, which the caller hands over.
import { posix } from "node:path";
import { runShell, ShellError } from "./shell.js";
import { lineOf, parseYaml, YamlError } from "./yaml.js";

export class WorkflowError extends Error {}

const isMap = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const asList = (v) => (v === null || v === undefined ? [] : Array.isArray(v) ? v : [v]);

// ---- Expressions: ${{ … }} ----------------------------------------------------------------------------------------

/** Which contexts may be read where, as GitHub's own table says. */
const EVENT = ["github", "inputs", "vars"];
const JOB = [...EVENT, "needs", "strategy", "matrix"];
const STEP = [...JOB, "job", "runner", "env", "secrets", "steps"];
const PLACES = {
  "the name of a run": EVENT,
  "the concurrency of a workflow": EVENT,
  "the env of a workflow": [...EVENT, "secrets"],
  "the if of a job": [...EVENT, "needs"],
  "the env of a job": [...JOB, "secrets"],
  "a job": JOB,
  "the env of a service": [...JOB, "job", "runner", "env", "secrets"],
  "the if of a step": STEP.filter((c) => c !== "secrets"),
  "a step": STEP,
};
const text = (v) => (v === null || v === undefined ? "" : typeof v === "object" ? (Array.isArray(v) ? "Array" : "Object") : String(v));
const lower = (v) => text(v).toLowerCase();
const number = (v) => {
  if (v === null || v === undefined || v === "") return 0;
  if (typeof v === "boolean") return v ? 1 : 0;
  return typeof v === "object" ? NaN : Number(v);
};
const same = (a, b) => {
  if (typeof a === "string" && typeof b === "string") return lower(a) === lower(b);
  if ((typeof a === "object" && a !== null) || (typeof b === "object" && b !== null)) return a === b;
  return number(a) === number(b);
};
const field = (v, key) => {
  if (typeof v !== "object" || v === null) return null;
  if (Object.hasOwn(v, key)) return v[key];
  const other = Object.keys(v).find((k) => k.toLowerCase() === String(key).toLowerCase());
  return other === undefined ? null : v[other];
};
const FUNCTIONS = {
  contains: (a, b) => (Array.isArray(a) ? a.some((x) => same(x, b)) : lower(a).includes(lower(b))),
  startsWith: (a, b) => lower(a).startsWith(lower(b)),
  endsWith: (a, b) => lower(a).endsWith(lower(b)),
  format: (said, ...values) => text(said).replace(/\{\{|\}\}|\{(\d+)\}/g, (all, n) => (n === undefined ? all[0] : text(values[n]))),
  join: (list, by) => (Array.isArray(list) ? list.map(text).join(by === undefined ? "," : text(by)) : text(list)),
  toJSON: (v) => JSON.stringify(v ?? null, null, 2),
  fromJSON: (v) => JSON.parse(text(v)),
  hashFiles: () => "the-hash-of-these-files",
  case: (...all) => {
    for (let i = 0; i + 1 < all.length; i += 2) if (all[i] === true) return all[i + 1];
    return all.at(-1);
  },
};
const STATUS = new Set(["success", "failure", "always", "cancelled"]);
const TOKEN = /\s*(?:('(?:[^']|'')*')|((?:0x[\da-fA-F]+|0o[0-7]+|-?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?)(?![\w.]))|(==|!=|&&|\|\||>=|<=|[!(),.><[\]*])|([A-Za-z_][\w-]*)|(\S))/y;

/** Makes a function of an expression such as `github.ref == 'refs/heads/main' && !failure()`. */
function compile(source, place) {
  const all = [];
  TOKEN.lastIndex = 0;
  for (const end = source.trimEnd().length; TOKEN.lastIndex < end; ) all.push(TOKEN.exec(source));
  let at = 0;
  let asks = false;
  const odd = (token) => {
    const what = token?.[0].trim();
    if (what === '"') return new WorkflowError(`${source}: in an expression a text stands in single quotes`);
    return new WorkflowError(`${source}: ${what === undefined ? "something is missing at the end" : `${what} is not expected here`}`);
  };
  const sign = () => all[at]?.[3];
  const take = (wanted) => {
    if (sign() !== wanted) throw odd(all[at]);
    at++;
  };
  const one = () => {
    const token = all[at++];
    if (token === undefined || token[5] !== undefined) throw odd(token);
    if (token[1] !== undefined) return () => token[1].slice(1, -1).replaceAll("''", "'");
    if (token[2] !== undefined) return () => Number(token[2]);
    if (token[3] === "!") {
      const what = after(one());
      return (c, s) => !what(c, s);
    }
    if (token[3] === "(") {
      const what = or();
      take(")");
      return what;
    }
    const name = token[4];
    if (name === undefined) throw odd(token);
    if (name === "true" || name === "false") return () => name === "true";
    if (name === "null") return () => null;
    if (sign() !== "(") {
      const root = name.toLowerCase();
      if (!STEP.includes(root)) throw new WorkflowError(`${source}: there is nothing called ${name}${/^[A-Z]/.test(name) ? " (a text stands in single quotes)" : ""}`);
      if (!PLACES[place].includes(root)) throw new WorkflowError(`${source}: ${place} cannot read ${root}`);
      return (c) => c[root] ?? null;
    }
    at++;
    const values = [];
    while (sign() !== ")") {
      values.push(or());
      if (sign() !== ")") take(",");
    }
    at++;
    const known = Object.keys(FUNCTIONS).find((f) => f.toLowerCase() === name.toLowerCase());
    if (STATUS.has(name.toLowerCase())) {
      if (!place.startsWith("the if of")) throw new WorkflowError(`${source}: ${name}() works only in an if`);
      asks = true;
      return (c, s) => s[name.toLowerCase()];
    }
    if (known === undefined) throw new WorkflowError(`${source}: there is no function ${name}`);
    return (c, s) => FUNCTIONS[known](...values.map((v) => v(c, s)));
  };
  /** The .name, ['name'] and .* that follow a value. */
  const after = (value) => {
    let from = value;
    let spread = false;
    while (sign() === "." || sign() === "[") {
      const before = from;
      const many = spread;
      const dot = all[at++][3] === ".";
      let key;
      if (sign() === "*") {
        at++;
        spread = true;
        from = (c, s) => {
          const v = before(c, s);
          const items = many ? asList(v).flatMap((x) => Object.values(x ?? {})) : Object.values(v ?? {});
          return items;
        };
        if (!dot) take("]");
        continue;
      }
      if (dot) {
        const token = all[at++];
        if (token?.[4] === undefined) throw odd(token);
        key = () => token[4];
      } else {
        key = or();
        take("]");
      }
      from = many ? (c, s) => asList(before(c, s)).map((x) => field(x, key(c, s))).filter((x) => x !== null) : (c, s) => field(before(c, s), key(c, s));
    }
    return from;
  };
  const chain = (deeper, signs, join) => () => {
    let left = deeper();
    while (signs.includes(sign())) {
      const how = all[at++][3];
      const a = left;
      const b = deeper();
      left = join(how, a, b);
    }
    return left;
  };
  const compare = chain(() => after(one()), ["<", ">", "<=", ">="], (how, a, b) => (c, s) => {
    let [x, y] = [a(c, s), b(c, s)];
    if (typeof x === "string" && typeof y === "string") [x, y] = [lower(x), lower(y)];
    else [x, y] = [number(x), number(y)];
    return how === ">" ? x > y : how === "<" ? x < y : how === ">=" ? x >= y : x <= y;
  });
  const equal = chain(compare, ["==", "!="], (how, a, b) => (c, s) => same(a(c, s), b(c, s)) === (how === "=="));
  const and = chain(equal, ["&&"], (how, a, b) => (c, s) => {
    const x = a(c, s);
    return truthy(x) ? b(c, s) : x;
  });
  const or = chain(and, ["||"], (how, a, b) => (c, s) => {
    const x = a(c, s);
    return truthy(x) ? x : b(c, s);
  });
  const run = or();
  if (at < all.length) throw odd(all[at]);
  return { run, asks };
}
const truthy = (v) => !(v === null || v === undefined || v === false || v === "" || v === 0 || Number.isNaN(v));

const compiled = new Map();
/** A value from the file with each ${{ … }} in it worked out. One that is a ${{ … }} alone keeps its kind. */
function template(value, place) {
  if (typeof value !== "string" || !value.includes("${{")) return { run: () => value, asks: false };
  const name = `${place}\n${value}`;
  if (compiled.has(name)) return compiled.get(name);
  const parts = [];
  let rest = value;
  while (rest !== "") {
    const from = rest.indexOf("${{");
    if (from !== 0) parts.push({ run: ((said) => () => said)(from === -1 ? rest : rest.slice(0, from)), asks: false });
    if (from === -1) break;
    const inside = /^(?:'(?:[^']|'')*'|(?!\}\})[^'])*/.exec(rest.slice(from + 3))[0];
    if (!rest.startsWith("}}", from + 3 + inside.length)) throw new WorkflowError(`${value.trim()}: a \${{ without its }}`);
    parts.push(compile(inside.trim(), place));
    rest = rest.slice(from + 5 + inside.length);
  }
  const out = {
    asks: parts.some((p) => p.asks),
    run: parts.length === 1 ? parts[0].run : (c, s) => parts.map((p) => text(p.run(c, s))).join(""),
  };
  compiled.set(name, out);
  return out;
}
const fill = (value, place, context) => template(value, place).run(context, {});
const fillText = (value, place, context) => text(fill(value, place, context));
const fillMap = (map, place, context) => Object.fromEntries(Object.entries(map ?? {}).map(([k, v]) => [k, fillText(v, place, context)]));

/** An if, with or without ${{ }}. */
function condition(value, place) {
  if (value === undefined || value === null) return { run: (c, s) => s.success, asks: true };
  if (typeof value !== "string") return { run: () => value, asks: false };
  return value.includes("${{") ? template(value.trim(), place) : compile(value.trim(), place);
}
/** Unless the if asks for success, failure, always or cancelled itself, everything before must have gone well too. */
const holds = (value, place, context, status) => {
  const { run, asks } = condition(value, place);
  return (asks || status.success) && truthy(run(context, status));
};

// ---- Is the file right? -------------------------------------------------------------------------------------------

const FILTERS = ["branches", "branches-ignore", "paths", "paths-ignore"];
const PLAIN = ["types"];
const EVENTS = {
  push: [...FILTERS, "tags", "tags-ignore"],
  pull_request: [...FILTERS, "types"],
  pull_request_target: [...FILTERS, "types"],
  workflow_dispatch: ["inputs"],
  workflow_call: ["inputs", "outputs", "secrets"],
  workflow_run: ["workflows", "types", "branches", "branches-ignore"],
  repository_dispatch: PLAIN,
  release: PLAIN,
  schedule: null,
  issues: PLAIN,
  issue_comment: PLAIN,
  pull_request_review: PLAIN,
  pull_request_review_comment: PLAIN,
  merge_group: [...PLAIN, "branches", "branches-ignore"],
  check_run: PLAIN,
  check_suite: PLAIN,
  create: PLAIN,
  delete: PLAIN,
  deployment: PLAIN,
  deployment_status: PLAIN,
  discussion: PLAIN,
  discussion_comment: PLAIN,
  fork: PLAIN,
  gollum: PLAIN,
  label: PLAIN,
  milestone: PLAIN,
  page_build: PLAIN,
  public: PLAIN,
  registry_package: PLAIN,
  status: PLAIN,
  watch: PLAIN,
  branch_protection_rule: PLAIN,
};
const WORKFLOW_KEYS = ["name", "run-name", "on", "permissions", "env", "defaults", "concurrency", "cache-mode", "jobs"];
const JOB_KEYS = ["name", "permissions", "needs", "if", "runs-on", "snapshot", "environment", "concurrency", "cache-mode", "outputs", "env", "defaults", "steps", "timeout-minutes", "strategy", "continue-on-error", "container", "services"];
const STEP_KEYS = ["id", "if", "name", "uses", "run", "working-directory", "shell", "with", "env", "continue-on-error", "timeout-minutes"];
const SERVICE_KEYS = ["image", "credentials", "env", "ports", "volumes", "options", "command", "entrypoint"];

function check(file) {
  const fail = (map, key, what) => {
    const line = map === null ? undefined : lineOf(map, key);
    throw new WorkflowError(line === undefined ? what : `line ${line}: ${what}`);
  };
  /** Runs `work`, and names the line of `key` when it finds something wrong. */
  const at = (map, key, work) => {
    try {
      return work();
    } catch (error) {
      if (error instanceof WorkflowError && !/^line \d/.test(error.message)) fail(map, key, error.message);
      throw error;
    }
  };
  const keys = (map, known, where) => {
    for (const key of Object.keys(map)) {
      if (known.includes(key)) continue;
      const near = known.find((k) => k.replace(/\W/g, "").toLowerCase() === key.replace(/[\W_]/g, "").toLowerCase() || `${k}s` === key || k === `${key}s` || k === `${key}es`);
      fail(map, key, `${where} has no "${key}"${near === undefined ? "" : `; it is called "${near}"`}`);
    }
  };
  const envOf = (map, place) => {
    if (map.env === undefined || map.env === null) return;
    if (!isMap(map.env)) fail(map, "env", "env wants names and values: NAME: value");
    for (const [key, value] of Object.entries(map.env)) {
      if (typeof value === "object" && value !== null) fail(map.env, key, `the value of ${key} must be one text`);
      at(map.env, key, () => template(value, place));
    }
  };
  const texts = (map, key, place) => {
    if (map[key] === undefined || map[key] === null) return;
    for (const [name, value] of isMap(map[key]) ? Object.entries(map[key]) : [[key, map[key]]]) at(isMap(map[key]) ? map[key] : map, name, () => template(value, place));
  };

  if (file === null) throw new WorkflowError("the file is empty");
  if (!isMap(file)) throw new WorkflowError('a workflow is made of "name: value" lines');
  keys(file, WORKFLOW_KEYS, "a workflow");
  if (file.on === undefined || file.on === null) throw new WorkflowError('it does not say when it runs: "on:" is missing or empty');
  const on = typeof file.on === "string" ? { [file.on]: null } : Array.isArray(file.on) ? Object.fromEntries(file.on.map((n) => [n, null])) : file.on;
  for (const [event, rule] of Object.entries(on)) {
    if (!Object.hasOwn(EVENTS, event)) fail(isMap(file.on) ? on : file, isMap(file.on) ? event : "on", `there is no event called ${event}`);
    if (event === "schedule") {
      if (!Array.isArray(rule) || rule.some((r) => typeof r?.cron !== "string")) fail(on, event, "schedule wants a list of cron: '…'");
      continue;
    }
    if (rule === null) continue;
    if (!isMap(rule)) fail(on, event, `${event} wants names and values under it`);
    keys(rule, EVENTS[event], event);
    for (const kind of ["branches", "tags", "paths"]) {
      if (rule[kind] !== undefined && rule[`${kind}-ignore`] !== undefined) fail(rule, kind, `${kind} and ${kind}-ignore cannot stand together`);
      if (rule[kind] !== undefined && asList(rule[kind]).length > 0 && asList(rule[kind]).every((p) => String(p).startsWith("!"))) fail(rule, kind, `${kind} needs one pattern without !`);
    }
    for (const [name, input] of Object.entries(rule.inputs ?? {})) if (input !== null) keys(input, ["description", "required", "default", "type", "options", "deprecationMessage"], `the input ${name}`);
  }
  if (!isMap(file.jobs) || Object.keys(file.jobs).length === 0) throw new WorkflowError('there are no jobs in it: "jobs:" is missing or empty');
  envOf(file, "the env of a workflow");
  texts(file, "concurrency", "the concurrency of a workflow");
  texts(file, "run-name", "the name of a run");

  for (const [name, job] of Object.entries(file.jobs)) {
    const jobs = file.jobs;
    if (!/^[A-Za-z_][\w-]*$/.test(name)) fail(jobs, name, `"${name}" cannot be the name of a job: only letters, digits, - and _`);
    if (!isMap(job)) fail(jobs, name, `the job ${name} is empty`);
    if (job.uses !== undefined) fail(job, "uses", "this reader does not play a job that calls another workflow");
    keys(job, JOB_KEYS, `the job ${name}`);
    if (job["runs-on"] === undefined || job["runs-on"] === null) fail(jobs, name, `the job ${name} does not say what it runs on: runs-on is missing`);
    const machine = job["runs-on"];
    if (typeof machine === "string" && !/^(?:ubuntu-|windows-|macos-|self-hosted$)/.test(machine) && !machine.includes("${{")) fail(job, "runs-on", `GitHub has no machine called ${machine}, so the job would wait for ever`);
    for (const need of asList(job.needs)) {
      if (!Object.hasOwn(jobs, need)) fail(job, "needs", `the job ${name} needs ${need}, and there is no such job`);
    }
    at(job, "if", () => condition(job.if, "the if of a job"));
    envOf(job, "the env of a job");
    for (const key of ["name", "runs-on", "concurrency", "environment", "timeout-minutes", "continue-on-error"]) texts(job, key, "a job");
    texts(job, "outputs", "a step");
    if (job.services !== undefined && job.services !== null) {
      if (!isMap(job.services)) fail(job, "services", "services wants a name, and under it an image");
      if (/^(?:windows|macos)-/.test(machine)) fail(job, "services", `services run only on Linux, not on ${machine}`);
      for (const [label, service] of Object.entries(job.services)) {
        if (!isMap(service) || service.image === undefined) fail(job.services, label, `the service ${label} has no image`);
        keys(service, SERVICE_KEYS, `the service ${label}`);
        texts(service, "image", "a job");
        envOf(service, "the env of a service");
        for (const port of asList(service.ports)) if (!/^(?:\d+:)?\d+(?:\/(?:tcp|udp))?$/.test(String(port)) && !String(port).includes("${{")) fail(service, "ports", `${port} is not a port: 8080:80 means 8080 on the machine, 80 in the service`);
      }
    }
    if (job.strategy !== undefined && job.strategy !== null) {
      const matrix = job.strategy.matrix;
      if (matrix !== undefined && (!isMap(matrix) || Object.entries(matrix).some(([k, v]) => k === "include" || k === "exclude" || !Array.isArray(v)))) fail(job, "strategy", "this reader knows only a matrix of plain lists");
    }
    if (!Array.isArray(job.steps) || job.steps.length === 0) fail(job, "steps", `the job ${name} has no list of steps`);
    const ids = new Set();
    for (const [i, step] of job.steps.entries()) {
      if (!isMap(step)) fail(job.steps, i, `a step is a map: "- run: …" or "- uses: …"`);
      const first = Object.keys(step)[0];
      for (const key of ["background", "parallel", "wait", "wait-all", "cancel"]) if (step[key] !== undefined) fail(step, key, `this reader does not play steps with ${key}`);
      keys(step, STEP_KEYS, "a step");
      if ((step.run ?? null) === null && (step.uses ?? null) === null) fail(step, first, "a step needs a run or a uses");
      if (step.run !== undefined && step.uses !== undefined) fail(step, "run", "a step has a run or a uses, never both");
      if (step.with !== undefined && step.uses === undefined) fail(step, "with", "with belongs to a uses; a run gets its values by env");
      if (step.shell !== undefined && !/^(?:bash|sh)$/.test(step.shell)) fail(step, "shell", "this reader knows only bash and sh");
      if (step.uses !== undefined && !/^(?:[\w.-]+\/[\w./-]+@\S+|\.\/\S+|docker:\/\/\S+)$/.test(step.uses)) fail(step, "uses", `${step.uses} does not name an action: owner/name@version`);
      if (step.id !== undefined) {
        if (!/^[A-Za-z_][\w-]*$/.test(String(step.id))) fail(step, "id", `"${step.id}" cannot be an id`);
        if (ids.has(step.id)) fail(step, "id", `the id ${step.id} is there twice`);
        ids.add(step.id);
      }
      at(step, "if", () => condition(step.if, "the if of a step"));
      envOf(step, "a step");
      for (const key of ["name", "run", "with", "working-directory", "continue-on-error", "timeout-minutes"]) texts(step, key, "a step");
    }
  }
  const seen = new Map();
  const walk = (name) => {
    if (seen.get(name) === "open") fail(file.jobs[name], "needs", `the job ${name} waits for itself`);
    if (seen.has(name)) return;
    seen.set(name, "open");
    for (const need of asList(file.jobs[name].needs)) walk(need);
    seen.set(name, "done");
  };
  for (const name of Object.keys(file.jobs)) walk(name);
  return on;
}

// ---- Does the event start it? -------------------------------------------------------------------------------------

function pattern(glob) {
  let out = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "\\") out += `\\${glob[++i] ?? "\\"}`;
    else if (c === "*") {
      out += glob[i + 1] === "*" ? ".*" : "[^/]*";
      if (glob[i + 1] === "*") i++;
    } else if ("?+[]".includes(c)) out += c;
    else out += c.replace(/[.^${}()|]/, "\\$&");
  }
  return new RegExp(`^${out}$`);
}
/** The last pattern that fits decides; one that begins with ! takes away. */
const fits = (patterns, name) => asList(patterns).map(String).reduce((yes, p) => (p.startsWith("!") ? yes && !pattern(p.slice(1)).test(name) : yes || pattern(p).test(name)), false);

/** null when the event starts the workflow, else why it does not. */
function refuses(on, event) {
  if (!Object.hasOwn(on, event.name)) return event.name === "workflow_dispatch" ? "it has no workflow_dispatch, so nobody can start it by hand" : `it does not listen for ${event.name}`;
  const rule = on[event.name] ?? {};
  const [mine, others, name] = event.tag !== undefined ? ["tags", "branches", event.tag] : ["branches", "tags", event.branch];
  if (event.name === "workflow_dispatch") {
    const declared = rule.inputs ?? {};
    for (const key of Object.keys(event.inputs ?? {})) if (!Object.hasOwn(declared, key)) return `it has no input called ${key}`;
    for (const [key, input] of Object.entries(declared)) {
      const value = event.inputs?.[key] ?? input?.default ?? "";
      if (String(input?.required) === "true" && value === "") return `the input ${key} is missing`;
      if (input?.type === "choice" && !asList(input.options).map(String).includes(String(value))) return `${value} is not among the options of ${key}`;
    }
    return null;
  }
  const said = `${name} is not among its ${mine}`;
  if (rule[mine] !== undefined && !fits(rule[mine], name)) return said;
  if (rule[`${mine}-ignore`] !== undefined && fits(rule[`${mine}-ignore`], name)) return said;
  if (event.name === "push" && rule[mine] === undefined && rule[`${mine}-ignore`] === undefined && (rule[others] !== undefined || rule[`${others}-ignore`] !== undefined)) return said;
  if (event.name === "pull_request" && !asList(rule.types ?? ["opened", "synchronize", "reopened"]).includes(event.action ?? "opened")) return "it does not listen for this kind of pull_request";
  const files = event.files ?? ["src/server.js"];
  if (event.tag === undefined && rule.paths !== undefined && !files.some((f) => fits(rule.paths, f))) return "none of the changed files is among its paths";
  if (event.tag === undefined && rule["paths-ignore"] !== undefined && files.every((f) => fits(rule["paths-ignore"], f))) return "all the changed files are among its paths-ignore";
  return null;
}

// ---- Playing it ---------------------------------------------------------------------------------------------------

/** What GitHub knows about the event. */
function contextOf(event, world) {
  const pull = event.name === "pull_request";
  const ref = event.tag !== undefined ? `refs/tags/${event.tag}` : pull ? "refs/pull/41/merge" : `refs/heads/${event.branch}`;
  const sha = event.sha ?? "c4f1e02";
  return {
    event_name: event.name,
    ref,
    ref_name: ref.replace(/^refs\/(?:heads|tags|pull)\//, ""),
    ref_type: event.tag === undefined ? "branch" : "tag",
    base_ref: pull ? event.branch : "",
    head_ref: pull ? (event.from ?? "new-page") : "",
    sha,
    repository: world.repository ?? "office/parcels",
    repository_owner: "office",
    actor: event.actor ?? "asha",
    triggering_actor: event.actor ?? "asha",
    workflow: "workflow",
    run_id: "7001",
    run_number: "31",
    run_attempt: "1",
    token: "",
    server_url: "https://github.com",
    workspace: "/work",
    event: {
      ...(pull ? { action: event.action ?? "opened", number: 41, pull_request: { number: 41, draft: false, base: { ref: event.branch }, head: { ref: event.from ?? "new-page", sha, repo: { fork: event.fork === true } } } } : { ref }),
      ...(event.name === "push" ? { before: event.before ?? "0000000", after: sha, deleted: false, forced: false, head_commit: { id: sha, message: event.message ?? "A small change" } } : {}),
      ...(event.name === "workflow_dispatch" ? { inputs: Object.fromEntries(Object.entries(event.inputs ?? {}).map(([k, v]) => [k, String(v)])) } : {}),
      repository: { default_branch: "main", fork: false },
    },
  };
}

function* playJob(name, file, base, world, now, orders) {
  const job = file.jobs[name];
  const said = { job: name, result: "skipped", steps: [], outputs: {} };
  const flowing = { ...base, env: {} };
  const env = { ...fillMap(file.env, "the env of a workflow", base), ...fillMap(job.env, "the env of a job", base) };
  const services = {};
  for (const [label, service] of Object.entries(job.services ?? {})) {
    const image = fillText(service.image, "a job", base);
    if (image === "") continue;
    const ports = asList(service.ports).map((p) => String(fill(p, "a job", base)).replace(/\/\w+$/, "").split(":"));
    // Without a port of the machine, GitHub takes any free one.
    services[label] = { image, env: fillMap(service.env, "the env of a service", { ...base, env }), ports: Object.fromEntries(ports.map(([a, b], i) => (b === undefined ? [a, String(49153 + i)] : [b, a]))) };
  }
  const image = job.container === undefined || job.container === null ? null : fillText(isMap(job.container) ? job.container.image : job.container, "a job", base);
  const machine = { job: name, files: false, packages: false, built: false, node: /(?:^|\/)node:(\d[\w.]*)/.exec(image ?? "")?.[1] ?? null, container: image, services, written: new Map() };
  const steps = {};
  let failed = false;
  for (const step of job.steps) {
    if ((yield { step: true }) === "cancel" || orders.cancelled) orders.cancelled = true;
    Object.assign(flowing, { env, steps, job: { status: orders.cancelled ? "cancelled" : failed ? "failure" : "success", services }, runner: { os: "Linux", arch: "X64", name: "GitHub Actions 1", temp: "/tmp" } });
    const own = { ...env, ...fillMap(step.env, "a step", flowing) };
    const context = { ...flowing, env: own };
    const title = step.name === undefined || step.name === null ? (step.uses ?? String(step.run).trim().split("\n")[0]) : fillText(step.name, "a step", context);
    const one = { name: title, does: String(step.uses ?? step.run).trim(), result: "skipped", why: null, log: "" };
    said.steps.push(one);
    const status = { success: !failed && !orders.cancelled, failure: failed && !orders.cancelled, always: true, cancelled: orders.cancelled };
    const outputs = {};
    if (holds(step.if, "the if of a step", context, status)) {
      const seen = { ...machine, env: own, step: one };
      if (step.uses !== undefined) {
        const values = fillMap(step.with, "a step", context);
        one.why = action(step.uses, values, machine, now) ?? world.action?.(step.uses, seen, values) ?? null;
      } else {
        const folder = fillText(step["working-directory"] ?? job.defaults?.run?.["working-directory"] ?? file.defaults?.run?.["working-directory"] ?? ".", "a step", context);
        const shell = step.shell ?? job.defaults?.run?.shell ?? file.defaults?.run?.shell;
        const files = machine.written;
        for (const f of ["/github/output", "/github/env"]) files.set(f, "");
        const standard = { CI: "true", GITHUB_ACTIONS: "true", GITHUB_OUTPUT: "/github/output", GITHUB_ENV: "/github/env", GITHUB_STEP_SUMMARY: "/github/summary", GITHUB_WORKSPACE: "/work" };
        for (const key of ["sha", "ref", "ref_name", "ref_type", "base_ref", "head_ref", "event_name", "repository", "actor", "run_id", "run_number", "run_attempt"]) standard[`GITHUB_${key.toUpperCase()}`] = base.github[key];
        try {
          const ended = runShell(fillText(step.run, "a step", context), {
            env: { ...standard, ...own },
            files,
            pipefail: shell === "bash",
            folder: posix.resolve("/work", folder),
            command: (words, given, place) => {
              seen.folder = place;
              seen.env = given;
              const answer = world.command(words, seen);
              for (const key of ["files", "packages", "built", "node"]) machine[key] = seen[key];
              return answer;
            },
          });
          one.why = ended.why;
          one.log = ended.log;
        } catch (error) {
          if (!(error instanceof ShellError)) throw error;
          throw new WorkflowError(`line ${lineOf(step, "run")}: ${error.message}`);
        }
        const pairs = (f) => [...files.get(f).matchAll(/^([A-Za-z_][\w-]*)=(.*)$/gm)].map(([, k, v]) => [k, v]);
        Object.assign(outputs, Object.fromEntries(pairs("/github/output")));
        Object.assign(env, Object.fromEntries(pairs("/github/env")));
      }
      one.result = one.why === null ? "success" : "failure";
      const goesOn = truthy(fill(step["continue-on-error"], "a step", context));
      if (one.result === "failure" && !goesOn) failed = true;
      if (step.id !== undefined) steps[step.id] = { outputs, outcome: one.result, conclusion: goesOn ? "success" : one.result };
    } else if (step.id !== undefined) steps[step.id] = { outputs, outcome: "skipped", conclusion: "skipped" };
  }
  said.outputs = fillMap(job.outputs, "a step", { ...flowing, env, steps });
  said.result = orders.cancelled ? "cancelled" : failed && !truthy(fill(job["continue-on-error"], "a job", base)) ? "failure" : "success";
  return said;
}

/** The actions that every Node project uses. Any other is taken to go well. */
function action(uses, values, machine, now) {
  if (/^actions\/checkout@/.test(uses)) {
    // It empties the folder first, so what npm and the build have made is gone.
    if (values.clean !== "false") Object.assign(machine, { packages: false, built: false });
    machine.files = values.ref || now.sha;
  } else if (/^actions\/setup-node@/.test(uses)) {
    if (values.cache && !machine.files) return "it keeps npm's packages by the lock file, and there is no package-lock.json here yet";
    if (values["node-version-file"] && !machine.files) return `there is no ${values["node-version-file"]} here yet`;
    machine.node = values["node-version"] || (values["node-version-file"] ? now.nodeOfProject : null) || machine.node;
  }
  return null;
}

/**
 * Plays an event through, a step at a time: it stops before each step, so that two runs can go on side by side.
 * It also stops with {wait: group, cancel} where the file asks for its turn, and with {leave: group} when it is done there.
 * Answers {starts: false, why} or {starts: true, result, jobs: [{job, result, steps: [{name, does, result, why, log}]}]}.
 */
export function* playing(source, event, world) {
  let file;
  try {
    file = parseYaml(source);
  } catch (error) {
    if (error instanceof YamlError) throw new WorkflowError(error.message);
    throw error;
  }
  const on = check(file);
  const why = refuses(on, event);
  if (why !== null) return { starts: false, why, jobs: [] };

  const github = contextOf(event, world);
  if (typeof file.name === "string") github.workflow = file.name;
  const inputs = {};
  if (event.name === "workflow_dispatch") {
    for (const [key, input] of Object.entries(on.workflow_dispatch?.inputs ?? {})) {
      const value = event.inputs?.[key] ?? input?.default ?? "";
      inputs[key] = input?.type === "boolean" ? String(value) === "true" : String(value);
    }
  }
  const pullFromFork = event.name === "pull_request" && event.fork === true;
  const secrets = { ...(pullFromFork ? {} : world.secrets), GITHUB_TOKEN: "given-by-github" };
  const base = { github, inputs, vars: world.vars ?? {}, secrets };
  const orders = { cancelled: false };
  const done = new Map();

  const turn = function* (concurrency, place, context, work) {
    if (concurrency === undefined || concurrency === null) return yield* work();
    const group = fillText(isMap(concurrency) ? concurrency.group : concurrency, place, context).toLowerCase();
    if ((yield { wait: group, cancel: isMap(concurrency) && truthy(fill(concurrency["cancel-in-progress"], place, context)) }) === "cancel") orders.cancelled = true;
    const out = yield* work();
    yield { leave: group };
    return out;
  };
  /** The jobs that this one waits for, and theirs. */
  const before = (name, all = new Set()) => {
    for (const need of asList(file.jobs[name].needs)) if (!all.has(need)) before(need, all.add(need));
    return all;
  };
  const one = function* (name) {
    if (done.has(name)) return;
    const job = file.jobs[name];
    for (const need of asList(job.needs)) yield* one(need);
    const needs = Object.fromEntries(asList(job.needs).map((n) => [n, { result: done.get(n).result, outputs: done.get(n).outputs }]));
    const results = [...before(name)].map((n) => done.get(n).result);
    const status = { success: results.every((r) => r === "success") && !orders.cancelled, failure: results.includes("failure") && !orders.cancelled, always: true, cancelled: orders.cancelled };
    const context = { ...base, needs };
    if (!holds(job.if, "the if of a job", context, status)) {
      done.set(name, { job: name, result: orders.cancelled ? "cancelled" : "skipped", steps: [], outputs: {} });
      return;
    }
    const lists = Object.entries(job.strategy?.matrix ?? {});
    const ways = lists.reduce((all, [key, values]) => all.flatMap((m) => values.map((v) => ({ ...m, [key]: v }))), [{}]);
    const runs = [];
    for (const matrix of ways) {
      const inside = { ...context, matrix, strategy: { "job-total": ways.length } };
      const run = yield* turn(job.concurrency, "a job", inside, () => playJob(name, file, inside, world, { sha: github.sha, nodeOfProject: world.node }, orders));
      runs.push(lists.length === 0 ? run : { ...run, job: `${name} (${Object.values(matrix).join(", ")})` });
    }
    const worst = ["cancelled", "failure"].find((r) => runs.some((x) => x.result === r)) ?? "success";
    done.set(name, { job: name, result: worst, outputs: Object.assign({}, ...runs.map((r) => r.outputs)), runs });
  };
  yield* turn(file.concurrency, "the concurrency of a workflow", base, function* () {
    for (const name of Object.keys(file.jobs)) yield* one(name);
  });
  const jobs = [...done.values()].flatMap((d) => d.runs ?? [d]);
  const results = [...done.values()].map((d) => d.result);
  return { starts: true, jobs, result: orders.cancelled ? "cancelled" : results.includes("failure") ? "failure" : "success" };
}

/** Plays one event to its end. */
export function play(source, event, world) {
  const run = playing(source, event, world);
  let now = run.next();
  while (!now.done) now = run.next();
  return now.value;
}

export const COLOURS = { success: "green", failure: "red", skipped: "skipped", cancelled: "cut off" };

/** The jobs and their steps as lines for a reader. */
export function told(run) {
  if (!run.starts) return [`the workflow does not start: ${run.why}`];
  const out = [];
  for (const { job, result, steps } of run.jobs) {
    out.push(`job ${job}: ${COLOURS[result]}`);
    for (const step of steps) out.push(`  ${COLOURS[step.result].padEnd(8)}${step.name}${step.why === null ? "" : `\n          ${step.why}`}`);
  }
  return out;
}

/**
 * What npm makes of a command: {does, why}. `does` is its usual name, such as "npm ci" or "npm run types", or null when it
 * is not one that the project knows. `why` says what stops it before it can begin.
 */
export function npm(words, machine, scripts) {
  if (words[0] !== "npm") return { does: null, why: null };
  const [what, script] = words.slice(1, words.includes("--") ? words.indexOf("--") : undefined).filter((w) => !w.startsWith("-"));
  const here = machine.files !== false && machine.folder === "/work";
  if (/^(?:ci|clean-install|install-clean|ic|install|i|add)$/.test(what)) {
    const exact = !/^(?:install|i|add)$/.test(what);
    if (!here) return { does: exact ? "npm ci" : "npm install", why: "there is no package-lock.json in this folder" };
    machine.packages = true;
    return { does: exact ? "npm ci" : "npm install", why: null };
  }
  const others = ["audit", "cache", "config", "doctor", "exec", "x", "help", "list", "ls", "outdated", "pkg", "prune", "rebuild", "set", "version", "view", "whoami"];
  if (what !== undefined && !/^(?:t|tst|test|start|run|run-script|rum|urn)$/.test(what) && !others.includes(what)) return { does: null, why: `npm has no command called ${what}${Object.hasOwn(scripts, what) ? `; a script is started with npm run ${what}` : ""}` };
  const name = /^(?:t|tst|test)$/.test(what) ? "test" : what === "start" ? "start" : /^(?:run|run-script|rum|urn)$/.test(what) ? script : null;
  if (name === null || name === undefined) return { does: null, why: null };
  const does = name === "test" ? "npm test" : `npm run ${name}`;
  if (!here) return { does, why: "there is no package.json in this folder" };
  if (!Object.hasOwn(scripts, name)) return { does, why: `package.json has no script called ${name}` };
  if (!machine.packages) return { does, why: "the packages are not installed on this machine" };
  return { does, why: null };
}
