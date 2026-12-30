// A query we cannot answer. It is finished: throw it from anywhere, and the server answers 400 with these three.
export class QueryError extends Error {
  /** `at` is the place of the word in the query, 1 for the first letter. `word` is as it was typed. */
  constructor(error, at, word) {
    super(`${error} at ${at}: ${word}`);
    Object.assign(this, { error, at, word });
  }
}
