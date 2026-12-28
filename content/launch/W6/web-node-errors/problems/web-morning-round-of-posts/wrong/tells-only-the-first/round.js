import { ask } from "./posts.js";

async function call(name) {
  try {
    return await ask(name);
  } catch (error) {
    throw new Error(`no answer from ${name}`, { cause: error });
  }
}

export async function round(names) {
  try {
    return await Promise.all(names.map(call));
  } catch (error) {
    throw new AggregateError([error], `1 of ${names.length} posts did not answer`);
  }
}
