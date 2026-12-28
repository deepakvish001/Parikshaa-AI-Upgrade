import type { WebFiles } from "@parikshaa/core/web";

/** The packages a project may import: our own React (kit/react.json), by the names it is imported by. */
export const PACKAGES = ["react", "react-dom", "react-dom/client"] as const;
/** What the compiler's own JSX calls import, beside those. */
const JSX = "react/jsx-runtime";

/** `kit/react.json`: each module's text by its name; `#react` holds the code, the others name what is in it. */
export type ReactKit = Readonly<Record<string, string>>;

/** Whether a built project imports React, so whether a page needs the kit. */
export const usesReact = (built: WebFiles): boolean => Object.values(built).some((text) => /\bfrom\s*"react(?:-dom)?(?:\/[a-z-]+)?"|\bimport\s*\(?\s*"react/.test(text));

export const reactModules = (kit: ReactKit): readonly (readonly [name: string, text: string])[] => ["#react", ...PACKAGES, JSX].map((name) => [name, kit[name] ?? ""] as const);
