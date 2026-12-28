import { notHere } from "./errors.js";
import type { Doc, Val } from "./values.js";

/** `$jsonSchema`: comes with the validators. */
export function schemaMatcher(_schema: Doc): (d: Val) => boolean {
  throw notHere("$jsonSchema yet");
}
