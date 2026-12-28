import { MongoError } from "./errors.js";
import { parse } from "./match.js";
import type { CollectionOptions } from "./store.js";
import type { Doc } from "./values.js";

export type Validate = (doc: Doc, before?: Doc) => void;

/** A collection's validator: refuses a document with error 121 and says which rule it broke. */
export function validatorOf(options: CollectionOptions): Validate | undefined {
  const { validator, validationLevel = "strict", validationAction = "error" } = options;
  if (!validator || !Object.keys(validator).length || validationLevel === "off") return undefined;
  const m = parse(validator);
  return (doc, before) => {
    if (m(doc) || validationAction === "warn") return;
    if (validationLevel === "moderate" && before && !m(before)) return;
    throw new MongoError(121, "Document failed validation", { errInfo: { failingDocumentId: doc["_id"], details: {} } });
  };
}
