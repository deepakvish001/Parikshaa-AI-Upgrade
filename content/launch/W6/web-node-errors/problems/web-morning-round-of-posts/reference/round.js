import { ask } from "./posts.js";

export async function round(names) {
  const answers = await Promise.allSettled(names.map((name) => ask(name)));

  const failures = [];
  for (const [i, answer] of answers.entries()) {
    if (answer.status === "rejected") {
      failures.push(new Error(`no answer from ${names[i]}`, { cause: answer.reason }));
    }
  }
  if (failures.length > 0) {
    throw new AggregateError(failures, `${failures.length} of ${names.length} posts did not answer`);
  }
  return answers.map((answer) => answer.value);
}
