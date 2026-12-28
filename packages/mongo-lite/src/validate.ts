import { MongoError } from "./errors.js";
import { compile } from "./expr.js";
import { type Match, type MatchOptions, parse, walk } from "./match.js";
import { compileSchema, schemaDetails } from "./schema.js";
import type { CollectionOptions } from "./store.js";
import { type Doc, isDoc, isNumber, isRegex, typeName, type Val } from "./values.js";

export type Validate = (doc: Doc, before?: Doc) => void;

const OPTIONS: MatchOptions = {
  expr: (e) => {
    const f = compile(e, { names: new Set(), now: new Date() });
    return (d) => f({ root: d, vars: undefined });
  },
};

/** A collection's validator: refuses a document with error 121 and says which rule it broke. */
export function validatorOf(options: CollectionOptions): Validate | undefined {
  const { validator, validationLevel = "strict", validationAction = "error" } = options;
  if (!validator || !Object.keys(validator).length) return undefined;
  const m = parse(validator, OPTIONS);
  if (validationLevel === "off") return undefined;
  return (doc, before) => {
    if (m(doc) || validationAction === "warn") return;
    if (validationLevel === "moderate" && before && !m(before)) return;
    const details = whole(validator)(doc, false);
    throw new MongoError(121, "Document failed validation", { errInfo: { failingDocumentId: doc["_id"], details: details ?? {} } });
  };
}

/** Tells why a part of a filter did not hold (or, inside a `$not`, why it did); nothing when there is nothing to tell. */
type Told = (doc: Doc, held: boolean) => Doc | undefined;

function whole(filter: Doc): Told {
  const parts = Object.keys(filter).flatMap((k): Told[] => {
    const v = filter[k];
    if (k === "$and") return [clauses(k, v.map(whole))];
    if (k === "$or" || k === "$nor") return [clauses(k, v.map(whole))];
    if (k === "$jsonSchema") {
      const check = compileSchema(v);
      return [(doc) => {
        const broken = check(doc);
        return broken.length ? schemaDetails(v, broken) : undefined;
      }];
    }
    if (k === "$expr") {
      const f = OPTIONS.expr!(v);
      const m = parse({ $expr: v }, OPTIONS);
      return [(doc, held) => (m(doc) === held ? { operatorName: "$expr", specifiedAs: { $expr: v }, reason: held ? "expression did match" : "expression did not match", expressionResult: f(doc) } : undefined)];
    }
    if (k.startsWith("$")) return [];
    return field(k, v);
  });
  return parts.length === 1 ? parts[0]! : clauses("$and", parts);
}

function clauses(op: string, parts: Told[]): Told {
  return (doc, held) => {
    const inner = op === "$nor" ? !held : held;
    const told = parts.map((p, index) => ({ index, details: p(doc, inner) })).filter((x) => x.details);
    // An `$or` fails only with all of its parts; an `$and` holds only with all of them.
    if (!told.length || ((op === "$or" ? !inner : op === "$and" ? inner : false) && told.length < parts.length)) return undefined;
    return { operatorName: op, [inner ? "clausesSatisfied" : "clausesNotSatisfied"]: told };
  };
}

function field(path: string, v: Val): Told[] {
  const ops = isDoc(v) && Object.keys(v)[0]?.startsWith("$") ? Object.keys(v) : undefined;
  if (!ops) return [leaf(path, isRegex(v) ? "$regex" : "$eq", v, { [path]: v })];
  return ops.filter((o) => o !== "$options").map((o) => {
    if (o === "$not") {
      const kids = field(path, v[o]);
      const inner = kids.length === 1 ? kids[0]! : clauses("$and", kids);
      return (doc, held) => {
        const details = inner(doc, !held);
        return details && { operatorName: "$not", details };
      };
    }
    return leaf(path, o, v[o], { [path]: o === "$regex" && "$options" in v ? { $regex: v["$regex"], $options: v["$options"] } : { [o]: v[o] } });
  });
}

const NUMBERS = ["decimal", "double", "int", "long"];
const TEXTS = ["regex", "string", "symbol"];

function leaf(path: string, op: string, _arg: Val, given: Doc): Told {
  const m: Match = parse(given, OPTIONS);
  const whole = op === "$size" || op === "$all" || op === "$elemMatch";
  return (doc, held) => {
    if (m(doc) !== held) return undefined;
    const base = { operatorName: op, specifiedAs: given };
    if (op === "$exists") return { ...base, reason: (given[path]["$exists"] ? true : false) === held ? "path does exist" : "path does not exist" };
    const seen: Val[] = [];
    walk(doc, path.split("."), !whole, (x, _i, end) => {
      if (x !== undefined && !(end && Array.isArray(x) && !whole)) seen.push(x);
      return false;
    });
    if (!seen.length) return { ...base, reason: "field was missing" };
    const value = seen.length === 1 ? { consideredValue: seen[0] } : { consideredValues: seen };
    const types = [...new Set(seen.map(typeName))].sort();
    const type = types.length === 1 ? { consideredType: types[0] } : { consideredTypes: types };
    const wrongType = (expected: Doc): Doc => ({ ...base, reason: "type did not match", ...type, ...expected, ...value });
    switch (op) {
      case "$in": return { ...base, reason: held ? "matching value found in array" : "no matching value found in array", ...value };
      case "$nin": return { ...base, reason: held ? "no matching value found in array" : "matching value found in array", ...value };
      case "$ne": return { ...base, reason: held ? "comparison failed" : "comparison succeeded", ...value };
      case "$type": return { ...base, reason: held ? "type did match" : "type did not match", ...value, ...type };
      case "$mod":
        if (!seen.some(isNumber)) return wrongType({ expectedTypes: NUMBERS });
        return { ...base, reason: held ? "$mod did evaluate to expected remainder" : "$mod did not evaluate to expected remainder", ...value };
      case "$regex":
        if (!types.some((t) => TEXTS.includes(t))) return wrongType({ expectedTypes: TEXTS });
        return { ...base, reason: held ? "regular expression did match" : "regular expression did not match", ...value };
      case "$all": return { ...base, reason: held ? "array did contain all specified values" : "array did not contain all specified values", ...value };
      case "$size": case "$elemMatch":
        if (!seen.some(Array.isArray)) return wrongType({ expectedType: "array" });
        if (op === "$size") return { ...base, reason: held ? "array length was equal to given size" : "array length was not equal to given size", ...value };
        return { ...base, reason: held ? "array did satisfy the child predicate" : "array did not satisfy the child predicate", ...value };
    }
    return { ...base, reason: held ? "comparison succeeded" : "comparison failed", ...value };
  };
}
