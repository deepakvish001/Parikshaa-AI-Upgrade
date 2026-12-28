import { parser } from "@lezer/javascript";

/** What a guarded loop calls on every turn; the preview's shim defines it (shim.ts). */
export const GUARD = "__parikshaaLoop";
const CALL = `${GUARD}();`;

/**
 * A script whose every loop calls the guard first, so one that never ends throws instead of freezing the page it runs in.
 * Nothing is put on a line of its own: an error's line is still the learner's. A script that does not parse comes back as
 * it is: the browser will not run it either, and says why.
 */
export function guardLoops(source: string): string {
  const tree = parser.parse(source);
  const edits: { readonly at: number; readonly text: string }[] = [];
  let broken = false;
  tree.iterate({
    enter(node) {
      if (node.type.isError) broken = true;
      if (node.name !== "ForStatement" && node.name !== "WhileStatement" && node.name !== "DoStatement") return;
      const parts = [];
      for (let child = node.node.firstChild; child !== null; child = child.nextSibling) if (!/Comment$/.test(child.name)) parts.push(child);
      const body = node.name === "DoStatement" ? parts[1] : parts.at(-1);
      if (body === undefined) return;
      if (body.name === "Block") edits.push({ at: body.from + 1, text: CALL });
      else edits.push({ at: body.from, text: `{${CALL}` }, { at: body.to, text: "}" });
    },
  });
  if (broken || edits.length === 0) return source;
  // Made outside in; at one place an opening goes after the one around it, and a close before the one around it is the same text.
  const ordered = edits.map((e, i) => ({ ...e, i })).sort((a, b) => a.at - b.at || a.i - b.i);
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
      const parent = node.node.parent;
      const dynamic = parent?.name === "ArgList" && parent.parent?.name === "CallExpression" && parent.parent.firstChild?.name === "import";
      if (parent?.name !== "ImportDeclaration" && parent?.name !== "ExportDeclaration" && !dynamic) return;
      const specifier = source.slice(node.from + 1, node.to - 1);
      const to = /^\.{0,2}\//.test(specifier) ? name(specifier) : null;
      if (to !== null) edits.push({ from: node.from, to: node.to, text: JSON.stringify(to) });
    },
  });
  return edits.reverse().reduce((text, e) => text.slice(0, e.from) + e.text + text.slice(e.to), source);
}
