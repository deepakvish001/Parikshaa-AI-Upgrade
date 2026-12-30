// One of the two files you change: it answers a query that parse.js has read.
import { QueryError } from "./errors.js";

const SIGNS = { "=": (a, b) => a === b, "!=": (a, b) => a !== b, "<": (a, b) => a < b, ">": (a, b) => a > b };

// NULL is "we do not know": no comparison with it holds, not even that it is different.
function holds(cond, row) {
  if (cond.join === "OR") return cond.of.some((c) => holds(c, row));
  if (cond.join === "AND") return cond.of.every((c) => holds(c, row));
  const value = row[cond.column.word];
  if (value === null || cond.value.is === null) return cond.sign === "!=" && value !== cond.value.is;
  return SIGNS[cond.sign](value, cond.value.is);
}

// Looks at every name from left to right, so the first mistake in the text is the one that is told.
function check({ items, where, group, order }, columns) {
  const wrong = (error, { at, word }) => {
    throw new QueryError(error, at, word);
  };
  const typeOf = (token) => (Object.hasOwn(columns, token.word) ? columns[token.word] : wrong("no_such_column", token));
  const together = group !== undefined || items.some((i) => i.fn) || order?.item.fn !== undefined;
  const checkItem = (item) => {
    if (item.all) return together && wrong("not_grouped", item);
    if (item.word === "*") return;
    const type = typeOf(item);
    if (item.fn === "SUM" && type !== "number") wrong("wrong_type", item);
    if (item.fn === undefined && together && item.word !== group?.word) wrong("not_grouped", item);
  };
  const checkCond = (cond) => {
    if (cond.join) return cond.of.forEach(checkCond);
    const type = typeOf(cond.column);
    if (cond.value.is !== null && cond.value.kind !== type) wrong("wrong_type", cond.value);
  };
  items.forEach(checkItem);
  if (where) checkCond(where);
  if (group) typeOf(group);
  if (order) checkItem(order.item);
  return together;
}

// What an item is for some rows: one row of the table, or a whole group.
function valueOf({ fn, word }, rows) {
  if (fn === undefined) return rows[0][word];
  if (word === "*") return rows.length;
  const known = rows.map((row) => row[word]).filter((value) => value !== null);
  if (fn === "COUNT") return known.length;
  return known.length === 0 ? null : known.reduce((a, b) => a + b);
}

// NULL comes before everything else.
const compare = (a, b) => (a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1);

/** `tables` is { students: { columns: { id: "number", name: "text", … }, rows: [[1, "Riya", …], …] }, … }. */
export function run(query, tables) {
  const { items, table, where, group, order, limit } = query;
  if (!Object.hasOwn(tables, table.word)) throw new QueryError("no_such_table", table.at, table.word);
  const { columns, rows } = tables[table.word];
  const names = Object.keys(columns);
  const together = check(query, columns);
  const found = rows.map((row) => Object.fromEntries(names.map((name, i) => [name, row[i]]))).filter((row) => where === undefined || holds(where, row));
  // From here on every line of the answer comes from a list of rows, whether there are groups or not.
  let lines = found.map((row) => [row]);
  if (group) lines = [...Map.groupBy(found, (row) => row[group.word]).values()];
  else if (together) lines = [found];
  // The sort keeps equals in the order they had, also when it goes down.
  if (order) lines.sort((a, b) => compare(valueOf(order.item, a), valueOf(order.item, b)) * (order.down ? -1 : 1));
  const shown = items[0].all ? names.map((word) => ({ word })) : items;
  return { columns: shown.map(({ fn, word }) => (fn ? `${fn}(${word})` : word)), rows: lines.slice(0, limit).map((line) => shown.map((item) => valueOf(item, line))) };
}
