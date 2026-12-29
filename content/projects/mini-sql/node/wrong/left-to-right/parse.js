// One of the two files you change: it reads the text of a query. What it returns is between you and run.js.
// First the text becomes tokens, each with its place. Then there is one method for each line of the grammar.
import { QueryError } from "./errors.js";

const KEYWORDS = new Set(["SELECT", "FROM", "WHERE", "AND", "OR", "GROUP", "BY", "ORDER", "ASC", "DESC", "LIMIT", "COUNT", "SUM", "NULL"]);
// A quote that finds no end is `open`, a sign nobody knows is `strange`. The grammar meets them when it gets there.
const TOKEN = /[ \t\r\n]+|(?<number>-?\d+(?:\.\d+)?)|(?<text>'(?:[^']|'')*')|(?<word>[A-Za-z_]\w*)|(?<sign>!=|[=<>(),*])|(?<open>')|(?<strange>.)/gsu;

function tokensOf(sql) {
  const tokens = [];
  for (const { 0: word, index, groups } of sql.matchAll(TOKEN)) {
    const kind = Object.keys(groups).find((k) => groups[k] !== undefined);
    if (kind === undefined) continue;
    tokens.push({ kind: kind === "word" && KEYWORDS.has(word.toUpperCase()) ? "keyword" : kind, word, at: index + 1 });
  }
  return [...tokens, { kind: "end", word: "", at: sql.length + 1 }];
}

class Reader {
  constructor(sql) {
    this.tokens = tokensOf(sql);
    this.i = 0;
  }

  fail() {
    const { kind, at, word } = this.tokens[this.i];
    throw new QueryError(kind === "open" ? "open_text" : "unexpected", at, word);
  }

  // Goes past the next token if it is one of these keywords or signs, and says which.
  skip(...wanted) {
    const { kind, word } = this.tokens[this.i];
    if ((kind !== "keyword" && kind !== "sign") || !wanted.includes(word.toUpperCase())) return undefined;
    this.i += 1;
    return word.toUpperCase();
  }

  need(...wanted) {
    return this.skip(...wanted) ?? this.fail();
  }

  // The next token, which must be one of these kinds.
  take(...kinds) {
    if (!kinds.includes(this.tokens[this.i].kind)) this.fail();
    return this.tokens[this.i++];
  }

  list(separator, read) {
    const all = [read()];
    while (this.skip(separator)) all.push(read());
    return all;
  }

  query() {
    this.need("SELECT");
    const star = this.tokens[this.i];
    const items = this.skip("*") ? [{ all: true, at: star.at, word: "*" }] : this.list(",", () => this.item());
    this.need("FROM");
    const query = { items, table: this.take("word") };
    if (this.skip("WHERE")) query.where = this.either();
    if (this.skip("GROUP") && this.need("BY")) query.group = this.take("word");
    if (this.skip("ORDER") && this.need("BY")) query.order = { item: this.item(), down: this.skip("ASC", "DESC") === "DESC" };
    if (this.skip("LIMIT")) {
      if (!/^\d+$/.test(this.tokens[this.i].word)) this.fail();
      query.limit = Number(this.take("number").word);
    }
    this.take("end");
    return query;
  }

  item() {
    const fn = this.skip("COUNT", "SUM");
    if (fn === undefined) return this.take("word");
    this.need("(");
    const inside = fn === "COUNT" && this.skip("*") ? { word: "*" } : this.take("word");
    this.need(")");
    return { ...inside, fn };
  }

  // OR stands over AND, so it is read first: each of its sides is a whole list of ANDs.
  either() {
    let left = this.test();
    for (let join = this.skip("AND", "OR"); join; join = this.skip("AND", "OR")) left = { join, of: [left, this.test()] };
    return left;
  }

  test() {
    if (this.skip("(")) {
      const inside = this.either();
      this.need(")");
      return inside;
    }
    return { column: this.take("word"), sign: this.need("=", "!=", "<", ">"), value: this.value() };
  }

  value() {
    const token = this.tokens[this.i];
    if (this.skip("NULL")) return { ...token, is: null };
    const { kind, word } = this.take("number", "text");
    return { ...token, is: kind === "number" ? Number(word) : word.slice(1, -1).replaceAll("''", "'") };
  }
}

export const parse = (sql) => new Reader(sql).query();
