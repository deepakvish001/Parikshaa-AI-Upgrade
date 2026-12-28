import { readFileSync } from "node:fs";
import { errorLines, makeCompiler, type Declarations } from "@parikshaa/studio-kit";
import type { WebFiles } from "@parikshaa/core";

/**
 * The build of one submission, in a process of its own inside a slot's sandbox (build.ts starts it): the project on
 * standard input as `{files}`, and one line of JSON out. It holds nothing worth taking: no token, no check.
 */
const kit = (name: string): string => readFileSync(new URL(import.meta.resolve(`@parikshaa/studio-kit/kit/${name}`)), "utf8");
const { files } = JSON.parse(readFileSync(0, "utf8")) as { files: WebFiles };
const { default: ts } = (await import("@parikshaa/studio-kit/kit/compiler.js" as string)) as { default: Parameters<typeof makeCompiler>[0] };
const { build, check } = makeCompiler(ts);
const made = build(files);
// Types too: a page with type errors runs, and is still not an answer (docs/learn/WEB-STUDIO.md, "Part two").
const errors = made.errors.length > 0 ? made.errors : check(files, { ...(JSON.parse(kit("types.json")) as Declarations), ...(JSON.parse(kit("react-types.json")) as Declarations) });
process.stdout.write(JSON.stringify(errors.length > 0 ? { errors: errorLines(errors) } : { files: made.files, lines: made.lines }));
