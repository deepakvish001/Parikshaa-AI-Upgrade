// This file is yours, and so are the files you add. server.js calls handle() for every request.
// Here for you: db from "./db.js", now from "./clock.js", register from "./register.js".

/** `path` is like "/meals/tue-lunch", `body` is the JSON that came, or {}. */
export async function handle({ method, path, body }) {
  if (method === "POST" && path === "/meals") return { status: 201, body };
  return { status: 501, body: { error: "not_written_yet" } };
}
