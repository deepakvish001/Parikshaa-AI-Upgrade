// One of the two files you change: it answers a query that parse.js has read.

/** `tables` is { students: { columns: { id: "number", name: "text", … }, rows: [[1, "Riya", …], …] }, … }. */
export function run(query, tables) {
  const { columns, rows } = tables[query.table];
  return { columns: Object.keys(columns), rows };
}
