import { parser } from "@lezer/javascript";

/** What guarded code calls on every turn of a loop and every call of a function; the preview's shim defines it (shim.ts). */
export const GUARD = "__parikshaaTurn";
const CALL = `${GUARD}();`;

/**
 * A script whose every loop and function calls the guard first, so one that never ends throws instead of freezing the page it runs in:
 * browsers run the preview frame on Studio's own thread, so that page's freeze would be Studio's. Functions too, for what
 * goes round without a loop (a promise that always makes the next).
 *
 * Nothing is put on a line of its own: an error's line is still the learner's. A script that does not parse comes back as
 * it is: the browser will not run it either, and says why.
 */
export function guardLoops(source: string): string {
  const edits: { readonly at: number; readonly text: string; readonly close: boolean }[] = [];
  const open = (at: number, text: string) => edits.push({ at, text, close: false });
  const wrap = (body: { readonly from: number; readonly to: number }, before: string, after: string) => {
    open(body.from, before);
    edits.push({ at: body.to, text: after, close: true });
  };
  let broken = false;
  parser.parse(source).iterate({
    enter(node) {
      if (node.type.isError) broken = true;
      const loop = node.name === "ForStatement" || node.name === "WhileStatement" || node.name === "DoStatement";
      const arrow = node.name === "ArrowFunction";
      if (!loop && !arrow && !["FunctionDeclaration", "FunctionExpression", "MethodDeclaration"].includes(node.name)) return;
      const parts = [];
      for (let child = node.node.firstChild; child !== null; child = child.nextSibling) if (!/Comment$/.test(child.name)) parts.push(child);
      const body = node.name === "DoStatement" ? parts[1] : parts.at(-1);
      if (body === undefined) return;
      if (body.name !== "Block") {
        if (loop) wrap(body, `{${CALL}`, "}");
        else if (arrow) wrap(body, `(${GUARD}(),`, ")");
        return;
      }
      // After "use strict", which must stay first.
      let at = body.from + 1;
      if (!loop) for (let line = body.firstChild?.nextSibling ?? null; line?.name === "ExpressionStatement" && line.firstChild?.name === "String"; line = line.nextSibling) at = line.to;
      open(at, at === body.from + 1 ? CALL : `;${CALL}`);
    },
  });
  if (broken || edits.length === 0) return source;
  // Made outside in: at one place the outer opening goes first, and the inner closing.
  const ordered = edits.map((e, i) => ({ ...e, i })).sort((a, b) => a.at - b.at || Number(b.close) - Number(a.close) || (a.close ? b.i - a.i : a.i - b.i));
  let out = "";
  let from = 0;
  for (const e of ordered) {
    out += source.slice(from, e.at) + e.text;
    from = e.at;
  }
  return out + source.slice(from);
}

/** The relative modules a script imports, each put through `name` (a bare specifier of the page's import map). */
export function renameImports(source: string, name: (specifier: string) => string | null): string {
  const edits: { from: number; to: number; text: string }[] = [];
  parser.parse(source).iterate({
    enter(node) {
      if (node.name !== "String") return;
      if (!["ImportDeclaration", "ExportDeclaration", "DynamicImport"].includes(node.node.parent?.name ?? "")) return;
      const specifier = source.slice(node.from + 1, node.to - 1);
      const to = /^\.{0,2}\//.test(specifier) ? name(specifier) : null;
      if (to !== null) edits.push({ from: node.from, to: node.to, text: JSON.stringify(to) });
    },
  });
  return edits.reverse().reduce((text, e) => text.slice(0, e.from) + e.text + text.slice(e.to), source);
}
