// Asks the guide for the walks of a month. The browser asks over the net, and remembers what it has asked.
const asked = new Map<string, Promise<string[]>>();

export function walksOf(month: string): Promise<string[]> {
  if (typeof window === "undefined") return import("./walks").then(({ guideSays }) => guideSays(month));
  let answer = asked.get(month);
  if (answer === undefined) {
    answer = fetch(`/api/walks?month=${month}`).then((response) => response.json() as Promise<string[]>);
    asked.set(month, answer);
  }
  return answer;
}
