// Plays the `run` of a step as bash does on the CI machine, with the rules of `bash -e`. No program is really started:
// `command(words, env, folder)` says how each one ends, as {why, says}; no `why` means that it went well.
import { posix } from "node:path";

export class ShellError extends Error {}

class Leave extends Error {
  constructor(status) {
    super("left");
    this.status = status;
  }
}

const NAME = /^[A-Za-z_]\w*/;
const UNKNOWN = new Set(["for", "while", "until", "case", "function", "select", "trap", "eval", "exec", "source"]);

/** Cuts the text into words and signs. A word is a list of pieces, so that "a $B" and 'a $B' stay different. */
function tokens(text) {
  const out = [];
  let word = null;
  let i = 0;
  const add = (piece) => (word ??= []).push(piece);
  const end = () => {
    if (word !== null) out.push({ word });
    word = null;
  };
  /** The place after the ) that closes the bracket opened before `from`. */
  const closing = (from) => {
    let depth = 1;
    for (let k = from; k < text.length; k++) {
      if (text[k] === "'") while (text[++k] !== "'" && k < text.length);
      else if (text[k] === "(") depth++;
      else if (text[k] === ")" && --depth === 0) return k;
    }
    throw new ShellError("a $( without its )");
  };
  const dollar = (quoted) => {
    const rest = text.slice(i);
    if (rest.startsWith("$((")) throw new ShellError("this reader does not count with $(( ))");
    if (rest.startsWith("$(")) {
      const to = closing(i + 2);
      add({ run: text.slice(i + 2, to), quoted });
      i = to + 1;
    } else if (rest.startsWith("${")) {
      const [whole, name, how, more] = /^\$\{([A-Za-z_]\w*)(:-|-|:)?([^}]*)\}/.exec(rest) ?? [];
      if (whole === undefined || (how === undefined && more !== "")) throw new ShellError(`this reader does not know ${rest.split(/\s/)[0]}`);
      add({ name, how, more, quoted });
      i += whole.length;
    } else {
      const name = /^\$([A-Za-z_]\w*|\?)/.exec(rest)?.[1];
      add(name === undefined ? { text: "$", quoted } : { name, quoted });
      i += 1 + (name?.length ?? 0);
    }
  };
  while (i < text.length) {
    const c = text[i];
    if (c === "\\") {
      if (text[i + 1] !== "\n") add({ text: text[i + 1] ?? "", quoted: true });
      i += 2;
    } else if (c === "'") {
      const to = text.indexOf("'", i + 1);
      if (to === -1) throw new ShellError("a ' without its partner");
      add({ text: text.slice(i + 1, to), quoted: true });
      i = to + 1;
    } else if (c === '"') {
      add({ text: "", quoted: true });
      for (i++; text[i] !== '"'; ) {
        if (i >= text.length) throw new ShellError('a " without its partner');
        if (text[i] === "\\" && /["\\$`\n]/.test(text[i + 1] ?? "")) {
          if (text[i + 1] !== "\n") add({ text: text[i + 1], quoted: true });
          i += 2;
        } else if (text[i] === "$") dollar(true);
        else add({ text: text[i++], quoted: true });
      }
      i++;
    } else if (c === "$") dollar(false);
    else if (c === "`") throw new ShellError("write $( ) for the output of a command, not ` `");
    else if (c === "#" && word === null) while (i < text.length && text[i] !== "\n") i++;
    else if (/\s/.test(c)) {
      end();
      if (c === "\n") out.push({ sign: ";" });
      i++;
    } else {
      const sign = /^(?:&&|\|\||;;|<<<?-?|>>|>&|<&|&>|[;|&()<>])/.exec(text.slice(i))?.[0];
      if (sign === undefined) add({ text: text[i++], quoted: false });
      else {
        if (/^[<>]/.test(sign) && word?.length === 1 && /^\d$/.test(word[0].text ?? "")) {
          out.push({ from: word[0].text });
          word = null;
        }
        end();
        if (sign.startsWith("<<")) throw new ShellError("this reader does not know <<");
        out.push({ sign });
        i += sign.length;
      }
    }
  }
  end();
  return out;
}

/** Makes a tree of the words: lists of `a && b || c`, pipes, { }, ( ) and if. */
function parse(text) {
  const all = tokens(text);
  let at = 0;
  const sign = () => all[at]?.sign;
  const bare = (token) => (token?.word?.length > 0 && token.word.every((p) => p.text !== undefined && !p.quoted) ? token.word.map((p) => p.text).join("") : null);
  const lines = () => {
    while (sign() === ";") at++;
  };
  const must = (word) => {
    if (bare(all[at]) !== word) throw new ShellError(`${word} is missing`);
    at++;
  };
  const list = (...stops) => {
    const out = [];
    for (lines(); at < all.length && !stops.includes(bare(all[at])) && !stops.includes(sign()); lines()) {
      const chain = [{ link: null, pipe: pipe() }];
      while (sign() === "&&" || sign() === "||") {
        const link = all[at++].sign;
        lines();
        chain.push({ link, pipe: pipe() });
      }
      out.push(chain);
      if (sign() === "&") throw new ShellError("this reader does not play a command in the background (&)");
      if (at < all.length && sign() !== ";" && !stops.includes(sign()) && !stops.includes(bare(all[at]))) throw new ShellError(`${sign() ?? bare(all[at])} is not expected here`);
    }
    return out;
  };
  const pipe = () => {
    const not = bare(all[at]) === "!";
    if (not) at++;
    const parts = [one()];
    while (sign() === "|") {
      at++;
      lines();
      parts.push(one());
    }
    return { not, parts };
  };
  const one = () => {
    const first = bare(all[at]);
    if (UNKNOWN.has(first)) throw new ShellError(`this reader does not know "${first}" in a run`);
    if (first === "{") {
      at++;
      const inside = list("}");
      must("}");
      return { group: inside };
    }
    if (sign() === "(") {
      at++;
      const inside = list(")");
      if (sign() !== ")") throw new ShellError("a ( without its )");
      at++;
      return { group: inside, own: true };
    }
    if (first === "if") {
      const ways = [];
      let other = [];
      do {
        at++;
        const test = list("then");
        must("then");
        ways.push({ test, then: list("elif", "else", "fi") });
      } while (bare(all[at]) === "elif");
      if (bare(all[at]) === "else") {
        at++;
        other = list("fi");
      }
      must("fi");
      return { ways, other };
    }
    const words = [];
    const goes = [];
    for (;;) {
      const token = all[at];
      if (token?.word !== undefined) words.push(all[at++].word);
      else if (token?.from !== undefined || /^(?:>>?|&>|>&|<)$/.test(token?.sign ?? "")) {
        const from = token.from ?? "1";
        if (token.from !== undefined) at++;
        const how = all[at++].sign;
        const to = all[at++]?.word;
        if (to === undefined) throw new ShellError(`${how} goes nowhere`);
        goes.push({ from, how, to });
      } else break;
    }
    if (words.length === 0 && goes.length === 0) throw new ShellError(`a command is missing${sign() === undefined ? "" : ` before ${sign()}`}`);
    return { words, goes };
  };
  const out = list();
  if (at < all.length) throw new ShellError(`${sign() ?? "this"} is not expected here`);
  return out;
}

/**
 * Plays a script. `env` is what the step gives it, `files` the small files that its job has written so far (a Map).
 * Answers {status, why, log}: `why` is what the last failed command said.
 */
export function runShell(text, { env, files, command, folder = "/work", pipefail = false }) {
  const vars = { ...env };
  const given = new Set(Object.keys(env));
  const log = [];
  const flags = { e: true, pipefail };
  let why = null;
  let last = 0;
  let inner = 0;
  let here = folder;

  const valueOf = (piece) => {
    if (piece.text !== undefined) return piece.text;
    if (piece.run !== undefined) {
      const out = [];
      try {
        // Inside $( ) bash does not stop at the first failure.
        const e = flags.e;
        flags.e = false;
        try {
          last = list(parse(piece.run), (t) => out.push(t), true);
        } finally {
          flags.e = e;
        }
      } catch (error) {
        if (!(error instanceof Leave)) throw error;
        last = error.status;
      }
      inner = last;
      return out.join("").replace(/\n+$/, "");
    }
    if (piece.name === "?") return String(last);
    const value = vars[piece.name] ?? "";
    if (piece.how === ":-") return value === "" ? piece.more : value;
    if (piece.how === "-") return vars[piece.name] ?? piece.more;
    if (piece.how === ":") {
      const [from, length] = piece.more.split(":").map((n) => Number(n.trim() || 0));
      return value.slice(from, length === undefined ? undefined : from + length);
    }
    return value;
  };
  /** One word as written may become none (an empty $A) or several (a $A with spaces in it). */
  const expand = (word) => {
    const out = [""];
    let real = false;
    for (const piece of word) {
      const value = valueOf(piece);
      if (piece.quoted || piece.text !== undefined) {
        out[out.length - 1] += value;
        real = true;
      } else {
        const parts = value.split(/\s+/);
        out[out.length - 1] += parts[0];
        out.push(...parts.slice(1));
        if (value.trim() !== "") real = true;
      }
    }
    return real ? out.filter((w, i) => w !== "" || word.some((p) => p.quoted) || (i === 0 && out.length === 1)) : [];
  };
  const joined = (word) => word.map((p) => valueOf(p)).join("");

  const test = (words) => {
    if (words[0] === "!") return !test(words.slice(1));
    const and = words.indexOf("&&");
    if (and !== -1) return test(words.slice(0, and)) && test(words.slice(and + 1));
    if (words.length === 0) return false;
    if (words.length === 1) return words[0] !== "";
    if (words.length === 2) {
      if (words[0] === "-z") return words[1] === "";
      if (words[0] === "-n") return words[1] !== "";
      if (words[0] === "-f" || words[0] === "-e" || words[0] === "-s") return files.has(words[1]);
    }
    const [a, sign, b] = words;
    if (words.length === 3 && (sign === "=" || sign === "==")) return a === b;
    if (words.length === 3 && sign === "!=") return a !== b;
    if (words.length === 3 && sign === "-eq") return Number(a) === Number(b);
    if (words.length === 3 && sign === "-ne") return Number(a) !== Number(b);
    throw new ShellError(`this reader does not know the test [ ${words.join(" ")} ]`);
  };

  const simple = ({ words, goes }, say, input) => {
    const own = {};
    let rest = words;
    inner = 0;
    while (rest.length > 0 && rest[0][0].text !== undefined && !rest[0][0].quoted) {
      const start = rest[0].findIndex((p) => p.text === undefined || p.quoted);
      const head = rest[0].slice(0, start === -1 ? undefined : start).map((p) => p.text).join("");
      const name = /^[A-Za-z_]\w*(?==)/.exec(head)?.[0];
      if (name === undefined) break;
      const tail = [{ text: head.slice(name.length + 1), quoted: true }, ...(start === -1 ? [] : rest[0].slice(start))];
      own[name] = joined(tail);
      rest = rest.slice(1);
    }
    const said = rest.flatMap((w) => expand(w));
    let out = say;
    for (const { from, how, to } of goes) {
      const name = joined(to);
      if (how === "<" || how === ">&" || from === "2") continue;
      if (how === ">" || how === "&>") files.set(name, "");
      out = (t) => files.set(name, (files.get(name) ?? "") + t);
    }
    if (said.length === 0) {
      Object.assign(vars, own);
      // `A=$(b)` ends as b ended.
      return inner;
    }
    const [name, ...args] = said;
    switch (name) {
      case "echo": {
        const bare = args[0] === "-n" || args[0] === "-e" ? args.slice(1) : args;
        out(bare.join(" ") + (args[0] === "-n" ? "" : "\n"));
        return 0;
      }
      case "printf": {
        let i = 1;
        out((args[0] ?? "").replace(/%s/g, () => args[i++] ?? "").replaceAll("\\n", "\n"));
        return 0;
      }
      case "cat":
      case "tee": {
        const from = args.filter((a) => !a.startsWith("-"));
        const body = name === "tee" || from.length === 0 ? input : from.map((f) => files.get(f)).join("");
        if (name === "cat" && from.some((f) => !files.has(f))) {
          why = `cat: ${from.find((f) => !files.has(f))}: no such file`;
          return 1;
        }
        if (name === "tee") for (const f of from) files.set(f, (args.includes("-a") ? (files.get(f) ?? "") : "") + body);
        out(body);
        return 0;
      }
      case "true":
      case ":":
      case "sleep":
      case "wait":
        return 0;
      case "cd":
        here = posix.resolve(here, args[0] ?? "/root");
        return 0;
      case "pwd":
        out(`${here}\n`);
        return 0;
      case "false":
        why = "false always fails";
        return 1;
      case "exit": {
        const status = args.length === 0 ? last : Number(args[0]) & 255;
        if (status !== 0) why ??= `exit ${status}`;
        throw new Leave(status);
      }
      case "export":
        for (const a of args) {
          const [, key, value] = /^([A-Za-z_]\w*)(?:=([\s\S]*))?$/.exec(a) ?? [];
          if (key === undefined) throw new ShellError(`export ${a}`);
          if (value !== undefined) vars[key] = value;
          given.add(key);
        }
        return 0;
      case "set":
        for (const [i, a] of args.entries()) {
          if (/^[-+]\w*e/.test(a)) flags.e = a[0] === "-";
          if (/^[-+]\w*o$/.test(a) && args[i + 1] === "pipefail") flags.pipefail = a[0] === "-";
        }
        return 0;
      case "[":
      case "[[":
      case "test":
        return test(name === "test" ? args : args.slice(0, -1)) ? 0 : 1;
    }
    const seen = { ...Object.fromEntries([...given].map((k) => [k, vars[k] ?? ""])), ...own };
    const answer = command(said, seen, here) ?? {};
    if (answer.says !== undefined) out(answer.says);
    if (answer.why === undefined || answer.why === null) return 0;
    why = `${said.join(" ")}: ${answer.why}`;
    return 1;
  };

  const one = (part, say, tested, input) => {
    if (part.group !== undefined) {
      if (part.own !== true) return list(part.group, say, tested);
      const before = { ...vars };
      const place = here;
      try {
        return list(part.group, say, tested);
      } catch (error) {
        if (error instanceof Leave) return error.status;
        throw error;
      } finally {
        for (const k of Object.keys(vars)) if (!Object.hasOwn(before, k)) delete vars[k];
        Object.assign(vars, before);
        here = place;
      }
    }
    if (part.ways !== undefined) {
      for (const way of part.ways) if (list(way.test, say, true) === 0) return list(way.then, say, tested);
      return list(part.other, say, tested);
    }
    return simple(part, say, input);
  };

  const pipe = ({ not, parts }, say, tested) => {
    let input = "";
    const ends = [];
    for (const [i, part] of parts.entries()) {
      const out = [];
      // Only a pipe's last part speaks to the step; the others speak to the next part.
      ends.push(one(part, i === parts.length - 1 ? say : (t) => out.push(t), tested || not || parts.length > 1, input));
      input = out.join("");
    }
    const status = flags.pipefail ? (ends.findLast((s) => s !== 0) ?? 0) : ends.at(-1);
    last = not ? (status === 0 ? 1 : 0) : status;
    return last;
  };

  /** `tested`: the list stands in an if, or left of && or ||; there a failure does not end the script. */
  function list(chains, say, tested) {
    let status = 0;
    for (const chain of chains) {
      let ran = 0;
      for (const [i, { link, pipe: part }] of chain.entries()) {
        if ((link === "&&" && status !== 0) || (link === "||" && status === 0)) continue;
        ran = i;
        status = pipe(part, say, tested || i < chain.length - 1);
      }
      if (status !== 0 && flags.e && !tested && ran === chain.length - 1 && !chain[ran].pipe.not) throw new Leave(status);
    }
    last = status;
    return status;
  }

  let status;
  try {
    status = list(parse(text), (t) => log.push(t), false);
  } catch (error) {
    if (!(error instanceof Leave)) throw error;
    status = error.status;
  }
  return { status, why: status === 0 ? null : (why ?? `it ended with ${status}`), log: log.join("") };
}
