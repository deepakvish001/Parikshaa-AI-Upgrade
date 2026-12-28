export type Blanks<T extends string> = any;

export function fill(template: string, values: Record<string, any>): string {
  return template.replace(/\{([a-z]+)\}/g, (blank, name) => values[name] || blank);
}
