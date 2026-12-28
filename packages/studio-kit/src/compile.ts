import type TS from "typescript-js";
import { needsBuild, webFileKind, type WebFiles } from "@parikshaa/core/web";
import { PACKAGES } from "./react.js";

/**
 * A project with TypeScript or JSX made into what a browser runs: the same function in the Studio's worker and beside
 * the web judge (docs/learn/WEB-STUDIO.md, "Part two"). It is given the compiler and the declarations, so it is the same
 * wherever they were loaded from, and it knows no file but the project's and those declarations.
 */
export interface BuildError {
  readonly file: string;
  /** From 1. */
  readonly line: number;
  readonly column: number;
  readonly text: string;
  /** `build`: there is nothing to run. `type`: it runs, and Submit still asks for it to be put right. */
  readonly kind: "build" | "type";
}
export interface Built {
  /** The project with its scripts as plain modules, each under its own name; as given where there are `build` errors. */
  readonly files: WebFiles;
  /** For each script made, the learner's line of each line that came out (both from 1 at index 0). */
  readonly lines: Readonly<Record<string, readonly number[]>>;
  readonly errors: readonly BuildError[];
}
/** Declarations by path: `/lib/lib.dom.d.ts`, `/node_modules/@types/react/index.d.ts`. */
export type Declarations = Readonly<Record<string, string>>;

export interface Compiler {
  /** The modules, and the errors that keep the page from running. A few milliseconds. */
  build(files: WebFiles): Built;
  /** The type errors of `.ts` and `.tsx`. The slow part: up to a second. */
  check(files: WebFiles, declarations: Declarations): readonly BuildError[];
}

const MAX_ERRORS = 20;
const MAX_TEXT = 600;
const ENDINGS = ["", ".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx", "/index.js", "/index.jsx"];
const isScript = (path: string): boolean => ["js", "jsx", "ts", "tsx"].includes(webFileKind(path));
const isTyped = (path: string): boolean => ["ts", "tsx"].includes(webFileKind(path));

/** The project's file a relative import names, its ending left out or not; null when there is none. */
export function importedFile(from: string, specifier: string, files: WebFiles): string | null {
  const parts = from.split("/").slice(0, -1);
  for (const part of specifier.split("/")) {
    if (part === "..") {
      if (parts.length === 0) return null;
      parts.pop();
    } else if (part !== "." && part !== "") parts.push(part);
  }
  const path = parts.join("/");
  // TypeScript's habit of naming the .js a .ts becomes.
  const candidates = [...ENDINGS.map((e) => path + e), ...(/\.jsx?$/.test(path) ? [path.replace(/\.js(x?)$/, ".ts$1"), path.replace(/\.js$/, ".tsx")] : [])];
  return candidates.find((c) => Object.hasOwn(files, c)) ?? null;
}

/** From a source map's `mappings`, the source line (from 1) of each line that came out: its first piece's, or the line before's. */
export function sourceLines(mappings: string): number[] {
  const DIGITS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let line = 0;
  let last = 1;
  return mappings.split(";").map((row) => {
    let first: number | null = null;
    for (const piece of row === "" ? [] : row.split(",")) {
      const fields: number[] = [];
      let value = 0;
      let shift = 0;
      for (const ch of piece) {
        const digit = DIGITS.indexOf(ch);
        value += (digit & 31) << shift;
        if ((digit & 32) !== 0) shift += 5;
        else {
          fields.push((value & 1) === 1 ? -(value >> 1) : value >> 1);
          value = shift = 0;
        }
      }
      if (fields.length >= 4) {
        line += fields[2]!;
        first ??= line + 1;
      }
    }
    return (last = first ?? last);
  });
}

export function makeCompiler(ts: typeof TS): Compiler {
  const options: TS.CompilerOptions = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    moduleDetection: ts.ModuleDetectionKind.Force,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    isolatedModules: true,
    allowJs: true,
    checkJs: false,
    allowImportingTsExtensions: true,
    noEmit: true,
    skipLibCheck: true,
    types: [],
    lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
  };
  const { noEmit: _noEmit, allowImportingTsExtensions: _endings, lib: _lib, types: _types, ...emit } = options;

  const place = (file: TS.SourceFile, start: number) => {
    const at = file.getLineAndCharacterOfPosition(Math.min(start, file.text.length));
    return { line: at.line + 1, column: at.character + 1 };
  };
  const said = (d: TS.Diagnostic): string => ts.flattenDiagnosticMessageText(d.messageText, "\n").slice(0, MAX_TEXT);

  /** Every module a file names, with where: imports, exports from, and `import("…")`. Not the ones that are types alone. */
  const imports = (file: TS.SourceFile): { readonly at: TS.StringLiteralLike; readonly typeOnly: boolean }[] => {
    const out: { at: TS.StringLiteralLike; typeOnly: boolean }[] = [];
    const visit = (node: TS.Node): void => {
      if (ts.isImportDeclaration(node) && ts.isStringLiteralLike(node.moduleSpecifier)) out.push({ at: node.moduleSpecifier, typeOnly: node.importClause?.phaseModifier === ts.SyntaxKind.TypeKeyword });
      else if (ts.isExportDeclaration(node) && node.moduleSpecifier !== undefined && ts.isStringLiteralLike(node.moduleSpecifier)) out.push({ at: node.moduleSpecifier, typeOnly: node.isTypeOnly });
      else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] !== undefined && ts.isStringLiteralLike(node.arguments[0])) out.push({ at: node.arguments[0], typeOnly: false });
      ts.forEachChild(node, visit);
    };
    visit(file);
    return out;
  };

  const refused = (path: string, specifier: string, files: WebFiles): string | null => {
    if (!/^\.{0,2}\//.test(specifier)) return (PACKAGES as readonly string[]).includes(specifier) ? null : `There is no package "${specifier}" here: a project may import its own files, react and react-dom.`;
    const to = importedFile(path, specifier, files);
    if (to === null) return `There is no file "${specifier}" in this project.`;
    return isScript(to) ? null : `"${specifier}" is not a script. Link a style sheet in index.html.`;
  };

  /** Imports of the project's files by their whole names, seen from the page's root. */
  const named =
    (path: string, files: WebFiles): TS.TransformerFactory<TS.SourceFile> =>
    (context) =>
    (file) => {
      const f = context.factory;
      const up = "../".repeat(path.split("/").length - 1) || "./";
      const literal = (node: TS.Expression): TS.StringLiteral | null => {
        if (!ts.isStringLiteralLike(node) || !/^\.{0,2}\//.test(node.text)) return null;
        const to = importedFile(path, node.text, files);
        return to === null ? null : f.createStringLiteral(up + to);
      };
      const visit = (node: TS.Node): TS.Node => {
        if (ts.isImportDeclaration(node)) {
          const to = literal(node.moduleSpecifier);
          return to === null ? node : f.updateImportDeclaration(node, node.modifiers, node.importClause, to, node.attributes);
        }
        if (ts.isExportDeclaration(node) && node.moduleSpecifier !== undefined) {
          const to = literal(node.moduleSpecifier);
          return to === null ? node : f.updateExportDeclaration(node, node.modifiers, node.isTypeOnly, node.exportClause, to, node.attributes);
        }
        if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] !== undefined) {
          const to = literal(node.arguments[0]);
          if (to !== null) return f.updateCallExpression(node, node.expression, undefined, [to]);
        }
        return ts.visitEachChild(node, visit, context);
      };
      return ts.visitEachChild(file, visit, context);
    };

  const build = (files: WebFiles): Built => {
    if (!needsBuild(files)) return { files, lines: {}, errors: [] };
    const out: Record<string, string> = { ...files };
    const lines: Record<string, readonly number[]> = {};
    const errors: BuildError[] = [];
    for (const [path, text] of Object.entries(files)) {
      if (!isScript(path)) continue;
      const read = ts.createSourceFile(`/${path}`, text, ts.ScriptTarget.ES2022, true);
      const names = imports(read);
      // A plain script of the page (no import, no export) is not a module: left as it is.
      if (webFileKind(path) === "js" && !ts.isExternalModule(read)) continue;
      for (const { at, typeOnly } of names) {
        const why = typeOnly ? null : refused(path, at.text, files);
        if (why !== null) errors.push({ file: path, ...place(read, at.getStart(read)), text: why, kind: "build" });
      }
      const made = ts.transpileModule(text, { fileName: `/${path}`, reportDiagnostics: true, compilerOptions: { ...emit, sourceMap: true }, transformers: { after: [named(path, files)] } });
      for (const d of made.diagnostics ?? []) {
        if (d.category !== ts.DiagnosticCategory.Error) continue;
        errors.push({ file: path, ...(d.file === undefined ? { line: 1, column: 1 } : place(d.file, d.start ?? 0)), text: said(d), kind: "build" });
      }
      out[path] = made.outputText.replace(/\n?\/\/# sourceMappingURL=.*\s*$/, "\n");
      lines[path] = sourceLines((JSON.parse(made.sourceMapText ?? "{}") as { mappings?: string }).mappings ?? "");
    }
    return errors.length > 0 ? { files, lines: {}, errors: errors.slice(0, MAX_ERRORS) } : { files: out, lines, errors: [] };
  };

  // The declarations are the same every time, and most of the work: read once.
  const kept = new Map<string, TS.SourceFile>();
  const check = (files: WebFiles, declarations: Declarations): readonly BuildError[] => {
    const roots = Object.keys(files).filter(isTyped);
    if (roots.length === 0) return [];
    const textOf = (path: string): string | undefined => {
      const own = path.slice(1);
      if (Object.hasOwn(files, own) && isScript(own)) return files[own];
      return Object.hasOwn(declarations, path) ? declarations[path] : undefined;
    };
    const host: TS.CompilerHost = {
      getSourceFile: (path, version) => {
        const text = textOf(path);
        if (text === undefined) return undefined;
        const known = kept.get(path);
        if (known !== undefined && known.text === text) return known;
        const file = ts.createSourceFile(path, text, version);
        if (path.startsWith("/lib/") || path.startsWith("/node_modules/")) kept.set(path, file);
        return file;
      },
      getDefaultLibFileName: () => "/lib/lib.es2022.d.ts",
      getDefaultLibLocation: () => "/lib",
      writeFile: () => undefined,
      getCurrentDirectory: () => "/",
      getCanonicalFileName: (path) => path,
      useCaseSensitiveFileNames: () => true,
      getNewLine: () => "\n",
      fileExists: (path) => textOf(path) !== undefined,
      readFile: textOf,
      directoryExists: () => true,
      getDirectories: () => [],
    };
    const program = ts.createProgram(roots.map((path) => `/${path}`), options, host);
    const errors: BuildError[] = [];
    for (const path of roots) {
      const file = program.getSourceFile(`/${path}`);
      if (file === undefined) continue;
      for (const d of [...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file)]) {
        if (d.category !== ts.DiagnosticCategory.Error || errors.length >= MAX_ERRORS) continue;
        errors.push({ file: path, ...place(file, d.start ?? 0), text: said(d), kind: "type" });
      }
    }
    return errors;
  };
  return { build, check };
}

/** Errors as lines of text, the way a terminal shows them: `App.tsx:12:5  Type 'number' is not…`. */
export const errorLines = (errors: readonly BuildError[]): string => errors.map((e) => `${e.file}:${e.line}:${e.column}  ${e.text}`).join("\n");
