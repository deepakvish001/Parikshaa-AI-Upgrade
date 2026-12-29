/**
 * What a cell made, as kernel.py says it: plain words, cells and pictures, which the page draws itself. Nothing in it is
 * ever put in a page as HTML. The learner's own code can say anything in Python's place, so each is read through here.
 */
export type Output =
  | { readonly kind: "text"; readonly text: string; readonly error: boolean }
  | { readonly kind: "value"; readonly text: string }
  | { readonly kind: "cut" }
  | { readonly kind: "chart"; readonly png: string; readonly title: string }
  | {
      readonly kind: "table";
      readonly columns: readonly string[];
      readonly number: readonly boolean[];
      readonly index: readonly string[];
      readonly rows: readonly (readonly string[])[];
      /** The whole table: rows, columns. */
      readonly of: readonly [number, number];
      /** The rows, or columns, left out are before this one. */
      readonly gapRow: number | null;
      readonly gapColumn: number | null;
    }
  | { readonly kind: "error"; readonly name: string; readonly text: string; readonly line: number | null; readonly where: readonly (readonly [cell: string, line: number, code: string])[] };

export interface Variable {
  readonly name: string;
  readonly type: string;
  readonly shape: string;
}

const MOST_TEXT = 110_000;
const MOST_PICTURE = 8_000_000;
export const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown, most = 400): string | null => (typeof v === "string" ? v.slice(0, most) : null);
const count = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;
const texts = (v: unknown, most: number): readonly string[] | null => (Array.isArray(v) && v.length <= most && v.every((x) => typeof x === "string") ? (v as string[]).map((x) => x.slice(0, 400)) : null);

export function readOutput(data: unknown): Output | null {
  if (!isRecord(data)) return null;
  switch (data["kind"]) {
    case "text": {
      const said = text(data["text"], MOST_TEXT);
      return said === null ? null : { kind: "text", text: said, error: data["error"] === true };
    }
    case "value": {
      const said = text(data["text"], MOST_TEXT);
      return said === null ? null : { kind: "value", text: said };
    }
    case "cut":
      return { kind: "cut" };
    case "chart": {
      const png = data["png"];
      // A PNG's first bytes, and nothing but base64: it goes into an image's address.
      return typeof png === "string" && png.length <= MOST_PICTURE && /^iVBORw0KGgo[A-Za-z0-9+/]*={0,2}$/.test(png) ? { kind: "chart", png, title: text(data["title"]) ?? "" } : null;
    }
    case "table": {
      const columns = texts(data["columns"], 40);
      const index = texts(data["index"], 60);
      const number = data["number"];
      const rows = Array.isArray(data["rows"]) && data["rows"].length <= 60 ? data["rows"].map((r) => texts(r, 40)) : null;
      const of = data["of"];
      if (columns === null || index === null || rows === null || !Array.isArray(number) || !Array.isArray(of) || !count(of[0]) || !count(of[1])) return null;
      if (rows.length !== index.length || rows.some((r) => r === null || r.length !== columns.length)) return null;
      const gap = (v: unknown) => (count(v) ? v : null);
      return { kind: "table", columns, index, number: columns.map((_, i) => number[i] === true), rows: rows as (readonly string[])[], of: [of[0], of[1]], gapRow: gap(data["gapRow"]), gapColumn: gap(data["gapColumn"]) };
    }
    case "error": {
      const name = text(data["name"], 100);
      const said = text(data["text"], 5000);
      const where = Array.isArray(data["where"]) ? data["where"].slice(0, 8).flatMap((w: unknown) => (Array.isArray(w) && typeof w[0] === "string" && count(w[1]) && typeof w[2] === "string" ? [[w[0].slice(0, 20), w[1], w[2].slice(0, 400)] as const] : [])) : [];
      return name === null || said === null ? null : { kind: "error", name, text: said, line: count(data["line"]) ? data["line"] : null, where };
    }
    default:
      return null;
  }
}

export const readVariables = (data: unknown): readonly Variable[] =>
  (Array.isArray(data) ? data.slice(0, 100) : []).flatMap((v: unknown) => {
    const [name, type, shape] = texts(v, 3) ?? [];
    return name === undefined || type === undefined || shape === undefined ? [] : [{ name, type, shape }];
  });

/** What is printed piece by piece is one text on the page; an error's words stay apart from the rest. */
export function withOutput(all: readonly Output[], next: Output): readonly Output[] {
  const last = all.at(-1);
  if (next.kind === "text" && last?.kind === "text" && last.error === next.error) return [...all.slice(0, -1), { ...last, text: last.text + next.text }];
  return [...all, next];
}
