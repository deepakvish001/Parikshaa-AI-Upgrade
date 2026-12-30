// This file is yours, and so are the files you add. server.js calls handle() for every request.
import { add, open, remove, repliesOf, setLike, topOf } from "./comments.js";

const STATUS = { empty_text: 400, no_such_comment: 404, is_deleted: 410, not_yours: 403 };

const ROUTES = [
  ["POST", /^\/notices\/([\w-]+)\/comments$/, 201, ([notice], _, body) => add(notice, body)],
  ["GET", /^\/notices\/([\w-]+)\/comments$/, 200, ([notice], query) => topOf(notice, query)],
  ["GET", /^\/comments\/(\d+)\/replies$/, 200, ([id], query) => repliesOf(Number(id), query)],
  ["DELETE", /^\/comments\/(\d+)$/, 200, ([id], { student }) => remove(Number(id), student)],
  ["PUT", /^\/comments\/(\d+)\/likes\/(\w+)$/, 200, ([id, student]) => setLike(Number(id), student, true)],
  ["DELETE", /^\/comments\/(\d+)\/likes\/(\w+)$/, 200, ([id, student]) => setLike(Number(id), student, false)],
];

await open();

/** `path` is like "/comments/7/replies", `query` is { after: "…" } or {}, `body` is the JSON that came, or {}. */
export async function handle({ method, path, query, body }) {
  for (const [verb, pattern, right, work] of ROUTES) {
    const found = verb === method && pattern.exec(path);
    if (!found) continue;
    const out = await work(found.slice(1), query, body);
    return { status: out.error === undefined ? right : STATUS[out.error], body: out };
  }
  return { status: 404, body: { error: "no_such_page" } };
}
