import { readFileSync } from "node:fs";

const posts = JSON.parse(readFileSync(process.argv[2], "utf8"));

export const names = posts.map((post) => post.name);

// How many lines are open now, and the most that were open together.
export const lines = { open: 0, most: 0 };

// Calls a post. The promise gives its rain in mm, or is rejected with the line's own error.
export function ask(name) {
  const post = posts.find((one) => one.name === name);
  lines.open += 1;
  lines.most = Math.max(lines.most, lines.open);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      lines.open -= 1;
      if (post.fails === undefined) resolve(post.mm);
      else reject(Object.assign(new Error(`connect to ${post.at}`), { code: post.fails }));
    }, post.afterMs);
  });
}
