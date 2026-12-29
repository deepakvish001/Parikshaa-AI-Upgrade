// One of the two files you change: it reads the text of a query. What it returns is between you and run.js.
import { QueryError } from "./errors.js";

export function parse(sql) {
  const words = sql.split(" ");
  if (words[0] !== "SELECT") throw new QueryError("unexpected", 1, words[0]);
  return { table: words[words.indexOf("FROM") + 1] };
}
