import type { ContentType } from "@parikshaa/store";

/**
 * A project comes in two forms (docs/content/PROJECT.md). `project@1` is a program of one language whose files are joined
 * into one and driven by its input; Learn never showed one. `project@2` is a small system in several languages, held to
 * checks from outside, and is what Learn's Projects are. They are one content type, each with a schema of its own.
 */
export const PROJECT_2 = "parikshaa.content/project@2";
export const isProject2 = (item: unknown): boolean => typeof item === "object" && item !== null && (item as { schema?: unknown }).schema === PROJECT_2;

/** The schema an item is held to, by its file's name in docs/content/schema. */
export const schemaFileOf = (type: ContentType, item: unknown): string => (type === "project" && isProject2(item) ? "project-2.schema.json" : `${type}.schema.json`);
