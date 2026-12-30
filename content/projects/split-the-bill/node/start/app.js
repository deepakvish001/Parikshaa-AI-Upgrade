// This file is yours, and so are the files you add. server.js calls handle() for every request.
// Here for you: db from "./db.js".

/** `path` is like "/groups/goa/expenses", `body` is the JSON that came, or {}. */
export async function handle({ method, path, body }) {
  if (method === "POST" && path === "/groups") return { status: 201, body };
  return { status: 501, body: { error: "not_written_yet" } };
}
