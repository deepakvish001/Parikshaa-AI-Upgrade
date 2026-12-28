import { webFileKind, type WebFiles } from "@parikshaa/core/web";
import { GUARD, guardLoops, renameImports } from "./guard.ts";
import { shimSource, USED, type Arrival, type ShimSetup } from "./shim.ts";

/**
 * A learner's files as one page the preview frame can write (public/studio-preview.html).
 *
 * The frame has no address to fetch a file from, and a blob made here is not its own to read. So a file another one
 * names stands as a token; the frame makes a blob of each asset, in this order, and puts its address in the token's place.
 */
export interface PreviewPage {
  readonly html: string;
  readonly assets: readonly PreviewAsset[];
}
export interface PreviewAsset {
  readonly token: string;
  readonly type: string;
  readonly text: string;
}

const TYPE = { html: "text/html", css: "text/css", js: "text/javascript", jsx: "text/javascript", ts: "text/javascript", tsx: "text/javascript", json: "application/json", svg: "image/svg+xml", txt: "text/plain" } as const;

/** A script's own kinds: the compiler has made each plain JavaScript by now, under the name the learner gave it. */
const isScript = (path: string): boolean => ["js", "jsx", "ts", "tsx"].includes(webFileKind(path));

/** `ref` as a path of the project, read from the file `from`; null when it is not one (another site, a data: URL, a fragment). */
export function projectPath(from: string, ref: string, files: WebFiles): string | null {
  const plain = ref.trim().replace(/[?#].*$/, "");
  if (plain === "" || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(plain)) return null;
  const parts = plain.startsWith("/") ? [] : from.split("/").slice(0, -1);
  for (const part of plain.split("/")) {
    if (part === "..") parts.pop();
    else if (part !== "." && part !== "") parts.push(part);
  }
  const path = parts.join("/");
  return Object.hasOwn(files, path) ? path : null;
}

const attribute = (tag: string, name: string): string | null => {
  const m = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, "i").exec(tag);
  return m === null ? null : (m[1] ?? m[2] ?? m[3] ?? "");
};

/** A tag with one attribute's value replaced, its quotes and everything else as written. */
const withAttribute = (tag: string, name: string, value: string): string => tag.replace(new RegExp(`(\\s${name}\\s*=\\s*)(?:"[^"]*"|'[^']*'|[^\\s"'>]+)`, "i"), (_m, head: string) => `${head}"${value}"`);

/** A `srcset` with each of the project's pictures by its token, its width or density as written. A data: URL's own commas are left alone. */
const pictureSet = (value: string, to: (ref: string) => string | null): string =>
  value.replace(/(^|,)(\s*)([^\s,][^\s]*?)(?=,?(?:\s|$))/g, (all, comma: string, space: string, ref: string) => {
    const name = to(ref);
    return name === null ? all : `${comma}${space}${name}`;
  });

/**
 * `:user-invalid` and `:user-valid`, which no script can bring about: the sandbox stops the browser's own submit, and a
 * check's typing is not a hand's. The shim marks a field where a browser would call it used (USED), and the copy of the
 * sheet the preview gets takes the mark as well. `:where` keeps the rule as strong as it was written.
 */
const used = (text: string): string => text.replace(/:user-(in)?valid(?![\w-])/gi, (name, not?: string) => `:is(${name},:where([${USED}]):${not === undefined ? "" : "in"}valid)`);

/** `probe`: what answers a check's questions in the page, as text (core's `webProbeSource`); Run brings it, and a page nobody asks has none. `modules`: our own React (studio-kit's `reactModules`), by the names the page imports it by; each a blob beside the project's. */
export function buildPage(files: WebFiles, setup: Pick<ShimSetup, "id" | "to" | "entry"> & { readonly check?: boolean; readonly probe?: string | undefined; readonly arrive?: Arrival | undefined }, modules: readonly (readonly [string, string])[] = []): PreviewPage {
  const paths = Object.keys(files);
  const token = (path: string) => `parikshaa-${setup.id}-${paths.indexOf(path)}-`;
  const kit = (i: number) => `parikshaa-${setup.id}-kit${i}-`;
  const bare = (path: string) => `#project/${path}`;
  const css = (path: string, text: string): string =>
    used(text)
      .replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]+))\s*\)/gi, (all, a?: string, b?: string, c?: string) => {
        const to = projectPath(path, a ?? b ?? c ?? "", files);
        return to === null ? all : `url("${token(to)}")`;
      })
      .replace(/(@import\s+)(?:"([^"]*)"|'([^']*)')/gi, (all, head: string, a?: string, b?: string) => {
        const to = projectPath(path, a ?? b ?? "", files);
        return to === null ? all : `${head}"${token(to)}"`;
      });
  const module = (path: string, text: string): string => renameImports(text, (specifier) => {
    const to = projectPath(path, specifier, files);
    return to === null ? null : bare(to);
  });
  const script = (path: string, text: string): string => guardLoops(module(path, text));

  const page = files[setup.entry] ?? "";
  // Scripts in the page first: what stands in them is code, and a tag in a string is no tag.
  const html = page.replace(/<!--[\s\S]*?-->|(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>|$)|<(?:link|img|source|input|video|audio|image|use)\b[^>]*>|(<style\b[^>]*>)([\s\S]*?)(<\/style\s*>|$)/gi, (all, open?: string, code?: string, close?: string, style?: string, sheet?: string, end?: string, at?: number) => {
    if (all.startsWith("<!--")) return all;
    if (open !== undefined) {
      const src = attribute(open, "src");
      if (src !== null) {
        const to = projectPath(setup.entry, src, files);
        return `${to === null ? open : withAttribute(open, "src", token(to))}${close ?? ""}`;
      }
      const kind = (attribute(open, "type") ?? "").toLowerCase();
      if (!["", "module", "text/javascript", "application/javascript"].includes(kind) || (code ?? "").trim() === "") return all;
      // Its errors count lines from the script's own start: the name says which line of the page that is.
      const line = page.slice(0, at! + open.length).split("\n").length;
      return `${open}${script(setup.entry, code!)}\n//# sourceURL=${setup.entry}@${line}\n${close ?? ""}`;
    }
    if (style !== undefined) return `${style}${css(setup.entry, sheet ?? "")}${end ?? ""}`;
    const name = /^<(link|image|use)/i.test(all) ? "href" : "src";
    const to = projectPath(setup.entry, attribute(all, name) ?? "", files);
    const tag = to === null ? all : withAttribute(all, name, token(to));
    const set = /^<(img|source)/i.test(tag) ? attribute(tag, "srcset") : null;
    if (set === null) return tag;
    return withAttribute(tag, "srcset", pictureSet(set, (ref) => {
      const picture = projectPath(setup.entry, ref, files);
      return picture === null ? null : token(picture);
    }));
  });

  const imports = Object.fromEntries([...paths.filter(isScript).map((p) => [bare(p), token(p)]), ...modules.map(([name], i) => [name, kit(i)])]);
  const blobs = Object.fromEntries(paths.filter((p) => webFileKind(p) !== "html").map((p) => [p, token(p)]));
  const json = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
  // Both take themselves out, so a check that counts the page's scripts counts the learner's.
  const shim: ShimSetup = { id: setup.id, to: setup.to, entry: setup.entry, check: setup.check === true, arrive: setup.arrive ?? null, paths, guard: GUARD, used: USED, kit: modules.map((_m, i) => kit(i)) };
  const first = `<script type="importmap">${json({ imports })}</script><script>${shimSource()}(${json(shim)},${setup.probe ?? "null"},${json(blobs)});document.currentScript.previousElementSibling.remove();document.currentScript.remove();</script>`;
  const head = /<head\b[^>]*>/i.exec(html) ?? /<html\b[^>]*>/i.exec(html) ?? /<!doctype[^>]*>/i.exec(html);
  const at = head === null ? 0 : head.index + head[0].length;
  // A sheet after the sheets it imports: its blob holds their addresses. What only the page itself needs is left out.
  const ordered: string[] = paths.filter((p) => !["css", "html"].includes(webFileKind(p)));
  const take = (path: string, above: readonly string[]): void => {
    if (ordered.includes(path) || above.includes(path)) return;
    for (const other of paths) if (webFileKind(other) === "css" && css(path, files[path]!).includes(token(other))) take(other, [...above, path]);
    ordered.push(path);
  };
  for (const path of paths) if (webFileKind(path) === "css") take(path, []);
  return {
    html: html.slice(0, at) + first + html.slice(at),
    assets: [...modules.map(([, text], i) => ({ token: kit(i), type: TYPE.js, text })), ...ordered.map((path) => {
      const kind = webFileKind(path);
      const text = files[path]!;
      return { token: token(path), type: TYPE[kind], text: isScript(path) ? `${script(path, text)}\n//# sourceURL=${path}` : kind === "css" ? `${css(path, text)}\n/*# sourceURL=${path} */` : text };
    })],
  };
}
