/** Names said by their letters. */
const SHORT = new Set(["dsa", "sql", "dbms", "os", "cn", "oop", "oops", "hr", "bfs", "dfs", "dp", "bst", "stl", "gcd", "hcf", "lcm", "lru", "io", "ai", "cs", "cpu", "tcp", "udp", "ip", "osi", "dns", "http", "acid", "er", "c"]);
/** Names with a spelling of their own. */
const SPELT: Readonly<Record<string, string>> = { cpp: "C++", js: "JavaScript", javascript: "JavaScript", python: "Python", java: "Java", nosql: "NoSQL", linux: "Linux", solid: "SOLID", venn: "Venn" };

/** A tag as words: `time-and-work` → "Time and work"; a name already in words stays as it is. */
export function tagWords(tag: string): string {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(tag)) return tag;
  const words = tag.split("-").map((w) => (Object.hasOwn(SPELT, w) ? SPELT[w]! : SHORT.has(w) ? w.toUpperCase() : w)).join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
