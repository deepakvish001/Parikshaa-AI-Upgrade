// Reads the part of YAML that a workflow file uses: maps, lists, texts, [a, b], {a: b}, | and >, comments, &name and *name.
// parseYaml(text) gives the value. lineOf(map, key) says on which line of the file that key stood.

export class YamlError extends Error {}

const LINES = new WeakMap();
export const lineOf = (map, key) => LINES.get(map)?.[key];

const KEY = /^(?:"(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|(?:[^\s#\-?:,[\]{}&*!|>'"%@`]|[-?:](?=\S))(?:[^\s:]|:(?=\S)|\s+(?=[^\s:#]))*)\s*:(?=\s|$)/;
const ESCAPES = { n: "\n", t: "\t", r: "\r", 0: "\0", e: "\x1b", '"': '"', "\\": "\\", "/": "/", " ": " " };

/** A text without quotes may mean a number, true, false or nothing. */
function scalar(text) {
  if (/^(?:~|null|Null|NULL|)$/.test(text)) return null;
  if (/^(?:true|True|TRUE)$/.test(text)) return true;
  if (/^(?:false|False|FALSE)$/.test(text)) return false;
  if (/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(text) || /^0(?:x[\da-fA-F]+|o[0-7]+)$/.test(text)) return Number(text);
  return text;
}

export function parseYaml(source) {
  const rows = source.replace(/^\uFEFF/, "").split(/\r?\n/);
  const names = new Map();
  let row = 0;
  let col = 0;

  const fail = (what, at = row) => {
    throw new YamlError(`line ${at + 1}: ${what}`);
  };
  const left = () => (rows[row] ?? "").slice(col);
  const ends = (text) => /^\s*(?:#.*)?$/.test(text);
  const dash = () => /^-(?:\s|$)/.test(left());

  /** Goes to the next row that says something. Its indent, or -1 at the end of the file. */
  const next = () => {
    while (row < rows.length && ends(rows[row])) row++;
    if (row >= rows.length) return -1;
    if (/^\s*\t/.test(rows[row])) fail("a tab at the start; YAML wants spaces");
    col = rows[row].search(/\S/);
    return col;
  };
  /** After a value nothing but a comment may stand on its row. */
  const closeRow = () => {
    if (!ends(left()) || /^#/.test(left())) fail(`"${left().trim()}" is too much here`);
    row++;
    col = 0;
  };

  const quoted = () => {
    const from = row;
    const quote = rows[row][col++];
    let out = "";
    for (;;) {
      if (row >= rows.length) fail(`a ${quote} without its partner`, from);
      const c = rows[row][col];
      if (c === undefined) {
        // The text goes on in the next row: one space, or as many line ends as there are empty rows.
        out = out.replace(/[ \t]+$/, "");
        let empty = 0;
        for (row++; row < rows.length && rows[row].trim() === ""; row++) empty++;
        out += empty > 0 ? "\n".repeat(empty) : " ";
        col = Math.max(0, (rows[row] ?? "").search(/\S/));
      } else if (c === quote && quote === "'" && rows[row][col + 1] === "'") {
        out += "'";
        col += 2;
      } else if (c === quote) {
        col++;
        return out;
      } else if (c === "\\" && quote === '"') {
        const e = rows[row][col + 1];
        const code = /^\\(?:x([\da-fA-F]{2})|u([\da-fA-F]{4}))/.exec(left());
        if (e === undefined) {
          row++;
          col = Math.max(0, (rows[row] ?? "").search(/\S/));
        } else if (code !== null) {
          out += String.fromCharCode(parseInt(code[1] ?? code[2], 16));
          col += code[0].length;
        } else if (Object.hasOwn(ESCAPES, e)) {
          out += ESCAPES[e];
          col += 2;
        } else fail(`\\${e} means nothing between double quotes`);
      } else {
        out += c;
        col++;
      }
    }
  };

  /** [a, "b, c"] and {a: 1}, on one row or more. */
  const flow = () => {
    const from = row;
    const open = rows[row][col++];
    const close = open === "[" ? "]" : "}";
    const out = open === "[" ? [] : {};
    const lines = {};
    const space = () => {
      for (;;) {
        if (row >= rows.length) fail(`a ${open} without its ${close}`, from);
        const here = /^\s*(?:(?<=\s|^)#.*)?/.exec(left())[0].length;
        col += here;
        if (col < rows[row].length) return rows[row][col];
        row++;
        col = 0;
      }
    };
    const word = () => {
      if (/["']/.test(rows[row][col])) return quoted();
      const found = /^(?:[^\s,[\]{}:#]|:(?![\s,[\]{}]|$)|(?<=\S)#|\s+(?=[^\s,[\]{}:#]))+/.exec(left())?.[0];
      if (found === undefined) fail(`"${left().trim()}" is not expected here`);
      col += found.length;
      return scalar(found);
    };
    const value = () => (/[[{]/.test(rows[row][col]) ? flow() : rows[row][col] === "*" ? alias() : word());
    while (space() !== close) {
      if (open === "[") {
        out.push(value());
        if (space() === ":") fail("a map in a list needs its own { }");
      } else {
        const at = row;
        const key = String(word());
        if (Object.hasOwn(out, key)) fail(`${key} is there twice`);
        lines[key] = at + 1;
        out[key] = null;
        if (space() === ":") {
          col++;
          if (!/[,}]/.test(space())) out[key] = value();
        }
      }
      const after = space();
      if (after === ",") col++;
      else if (after !== close) fail(`"${left().trim()}": a comma or a ${close} should come here`);
    }
    col++;
    LINES.set(out, lines);
    return out;
  };

  /** The text under a | or a >. */
  const block = (above) => {
    const [, style, a, b] = /^([|>])([-+]|\d)?([-+]|\d)?/.exec(left());
    const keep = [a, b].find((x) => /[-+]/.test(x ?? "")) ?? "";
    const deeper = [a, b].find((x) => /\d/.test(x ?? ""));
    col += 1 + (a ?? "").length + (b ?? "").length;
    closeRow();
    let indent = deeper === undefined ? null : Math.max(above, 0) + Number(deeper);
    const kept = [];
    for (; row < rows.length; row++) {
      const own = rows[row].search(/[^ ]/);
      if (own === -1) {
        kept.push(indent === null ? "" : rows[row].slice(indent));
        continue;
      }
      if (own <= above || (indent !== null && own < indent)) break;
      indent ??= own;
      kept.push(rows[row].slice(indent));
    }
    let blank = 0;
    while (kept.at(-1) === "") {
      kept.pop();
      blank++;
    }
    let text = style === ">" && kept[0] === "" ? "\n" : (kept[0] ?? "");
    for (let i = 1; i < kept.length; i++) {
      const before = kept.slice(0, i).findLast((l) => l !== "") ?? "";
      const loose = style === "|" || /^\s/.test(kept[i]) || /^\s/.test(before);
      if (loose) text += `\n${kept[i]}`;
      else if (kept[i] === "") text += "\n";
      else text += kept[i - 1] === "" ? kept[i] : ` ${kept[i]}`;
    }
    if (kept.length === 0) return keep === "+" ? "\n".repeat(blank) : "";
    return text + (keep === "-" ? "" : keep === "+" ? "\n".repeat(blank + 1) : "\n");
  };

  /** A text without quotes, perhaps going on in the rows under it. */
  const plain = (above) => {
    if (/^[@`%]/.test(left())) fail(`a text that begins with ${left()[0]} must stand in quotes`);
    const parts = [];
    let empty = 0;
    for (;;) {
      const said = /^(?:[^#]|(?<=\S)#)*/.exec(left())[0];
      if (/:(?:\s|$)/.test(said) && parts.length > 0) fail(`"${said.trim()}" is too far to the right`);
      if (/:(?:\s|$)/.test(said)) fail(`a text with ": " in it must stand in quotes: ${said.trim()}`);
      parts.push((parts.length === 0 ? "" : empty > 0 ? "\n".repeat(empty) : " ") + said.trim());
      const comment = said.length < left().length;
      row++;
      col = 0;
      if (comment) break;
      const back = row;
      for (empty = 0; row < rows.length && rows[row].trim() === ""; row++) empty++;
      if (next() <= above || row !== back + empty) break;
    }
    return parts.length === 1 ? scalar(parts[0]) : parts.join("");
  };

  const alias = () => {
    const name = /^\*([^\s,[\]{}]+)/.exec(left())?.[1];
    if (name === undefined || !names.has(name)) fail(`a text that begins with * must stand in quotes`);
    col += name.length + 1;
    return names.get(name);
  };

  /** What stands after a "key:" or a "-": on its row, or under it. */
  const value = (above, inMap) => {
    col += /^\s*/.exec(left())[0].length;
    if (ends(left())) {
      row++;
      const indent = next();
      return indent > above || (inMap && indent === above && dash()) ? node(above) : null;
    }
    const c = left()[0];
    if (c === "&") {
      const name = /^&(\S+)/.exec(left())?.[1];
      if (name === undefined) fail("a text that begins with & must stand in quotes");
      col += name.length + 1;
      const said = value(above, inMap);
      names.set(name, said);
      return said;
    }
    if (c === "!") fail("a text that begins with ! must stand in quotes, or in ${{ }}");
    if (c === "|" || c === ">") return block(above);
    if (!/[*"'[{]/.test(c)) {
      if (inMap && dash()) fail("a list begins on the row under its key");
      return plain(above);
    }
    const said = c === "*" ? alias() : c === "[" || c === "{" ? flow() : quoted();
    closeRow();
    return said;
  };

  const list = (indent) => {
    const out = [];
    const lines = [];
    do {
      lines.push(row + 1);
      col += /^-\s*/.exec(left())[0].length;
      if (!ends(left()) && (KEY.test(left()) || dash())) out.push(node(indent));
      else out.push(value(indent, false));
    } while (next() === indent && dash());
    LINES.set(out, lines);
    return out;
  };

  const map = (indent) => {
    const out = {};
    const lines = {};
    do {
      if (dash()) fail(`"${left().trim()}": a list cannot begin between the keys of a map`);
      const found = KEY.exec(left())?.[0];
      if (found === undefined) fail(`"name: value" should stand here, not "${left().trim()}"`);
      const at = row;
      let key;
      if (/^["']/.test(found)) key = quoted();
      else key = String(scalar(found.slice(0, -1).trim()) ?? "null");
      if (Object.hasOwn(out, key)) fail(`${key} is there twice`);
      col = rows[at].indexOf(":", col) + 1;
      if (!/^["']/.test(found)) col = rows[at].length - rows[at].slice(rows[at].indexOf(found) + found.length).length;
      lines[key] = at + 1;
      out[key] = value(indent, true);
      if (next() > indent) fail(`"${left().trim()}" does not line up with anything above it`);
    } while (next() === indent);
    LINES.set(out, lines);
    return out;
  };

  /** A map, a list or a single value that begins at the cursor. `above` is the indent it belongs under. */
  const node = (above) => {
    if (dash()) return list(col);
    if (KEY.test(left())) return map(col);
    return value(above, false);
  };

  if (next() >= 0 && /^---(?:\s|$)/.test(rows[row])) {
    if (!ends(rows[row].slice(3))) fail("write nothing after ---");
    row++;
  }
  if (next() === -1) return null;
  const out = node(-1);
  if (next() !== -1 && !/^(?:---|\.\.\.)\s*$/.test(rows[row])) fail(`"${left().trim()}" does not line up with anything above it`);
  return out;
}
