/** The names of the blanks in a template: `"Test in {subject} on {day}"` gives `"subject" | "day"`. */
export type Blanks<T extends string> = T extends `${string}{${infer Name}}${infer Rest}` ? Name | Blanks<Rest> : never;

/** Puts each value in its blanks, in one pass. An empty value leaves its blank as it stands. */
export function fill<T extends string>(template: T, values: Record<Blanks<T>, string>): string {
  const given: Record<string, string> = values;
  return template.replace(/\{([a-z]+)\}/g, (blank, name) => given[name] ?? blank);
}
