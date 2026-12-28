// A clock for practice, in milliseconds. It stands still, and moves on only when the kitchen has worked.
let time = 0;

export const now = () => time;

export async function work(ms) {
  await new Promise((resolve) => setTimeout(resolve, 5));
  time += ms;
}
