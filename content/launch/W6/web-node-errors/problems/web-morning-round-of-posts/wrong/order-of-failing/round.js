import { ask } from "./posts.js";

export async function round(names) {
  const failures = [];
  const readings = await Promise.all(
    names.map((name) =>
      ask(name).catch((error) => {
        failures.push(new Error(`no answer from ${name}`, { cause: error }));
      }),
    ),
  );
  if (failures.length > 0) {
    throw new AggregateError(failures, `${failures.length} of ${names.length} posts did not answer`);
  }
  return readings;
}
