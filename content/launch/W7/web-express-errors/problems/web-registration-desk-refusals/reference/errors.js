import { ZodError } from "zod";
import { DeskError } from "./refusals.js";

const INTERNAL = { status: 500, code: "internal", message: "Something went wrong" };

export function answerError(err, req, res, next) {
  const { status, ...error } = refusalFor(err) ?? INTERNAL;
  if (status === 500) console.error(err);
  res.status(status).json({ error });
}

// What the caller is told, or null when the fault is ours.
function refusalFor(err) {
  if (err instanceof DeskError) return { status: err.status, code: err.code, message: err.message };

  // The kind of an error does not say whose fault it is. The status does.
  const status = err?.status;
  if (!(status >= 400 && status <= 499)) return null;

  if (err instanceof ZodError) {
    const fields = Object.fromEntries(err.issues.map((issue) => [issue.path.join("."), issue.message]));
    return { status, code: "invalid_input", message: "Please correct the form", fields };
  }
  if (err.type === "entity.parse.failed") return { status, code: "broken_json", message: "The body is not JSON" };
  if (err.type === "entity.too.large") return { status, code: "body_too_large", message: "The body may have 2 KB at most" };
  if (err instanceof URIError) return { status, code: "bad_address", message: "The address has a broken % in it" };
  return { status, code: "refused", message: err.message };
}
