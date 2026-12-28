/** The names of the blanks in a template. "Any text" is too wide: a forgotten or misspelt blank gets through. */
export type Blanks<T extends string> = string;

/** Fills the blanks of a template. */
export function fill(template: string, values: Record<string, string>): string {
  return template;
}
