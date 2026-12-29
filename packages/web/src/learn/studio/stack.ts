import { webFileKind, type WebSetup } from "@parikshaa/core/web";

/** What a problem's project is written in, by its files and packages: "React", "Express and MongoDB". */
export function stackOf(setup: WebSetup): string {
  if (setup.runs === "next") return "Next.js";
  if (setup.runs !== undefined) {
    const has = (name: string) => (setup.packages as readonly string[] | undefined)?.includes(name) === true;
    const base = has("express") ? "Express" : "Node.js";
    return has("mongodb") ? `${base} and MongoDB` : base;
  }
  const kinds = new Set(setup.files.map((f) => webFileKind(f.path)));
  if (kinds.has("tsx")) return "React and TypeScript";
  if (kinds.has("jsx")) return "React";
  if (kinds.has("ts")) return "TypeScript";
  // A script the learner may not touch is the page's, not the work.
  const script = setup.files.some((f) => webFileKind(f.path) === "js" && f.readOnly !== true);
  return script || (setup.allowNew && kinds.has("js")) ? "HTML, CSS and JavaScript" : "HTML and CSS";
}
