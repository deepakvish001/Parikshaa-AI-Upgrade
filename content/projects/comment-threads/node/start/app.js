// This file is yours, and so are the files you add. server.js calls handle() for every request.
// Here for you: db from "./db.js".

/** `path` is like "/comments/7/replies", `query` is { after: "…" } or {}, `body` is the JSON that came, or {}. */
export async function handle({ method, path, query, body }) {
  if (method === "GET") return { status: 200, body: { count: 0, comments: [], next: null } };
  return { status: 501, body: { error: "not_written_yet" } };
}
