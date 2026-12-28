import { MongoError } from "./errors.js";
import { typeSet } from "./match.js";
import { toRegExp } from "./regex.js";
import { compareStrings, type Doc, isDoc, isNumber, keyOf, own, same, show, typeName, type Val } from "./values.js";

// `$jsonSchema`: MongoDB's own dialect of JSON Schema, with the account it gives of what a document broke.

const bad = (code: number, message: string): MongoError => new MongoError(code, message);
/** What a value broke, rule by rule; empty when it holds. */
export type SchemaCheck = (v: Val) => Doc[];

const JSON_TYPES: Record<string, string> = { number: "number", string: "string", object: "object", array: "array", boolean: "bool", null: "null" };
const KNOWN = new Set([
  "type", "bsonType", "enum", "allOf", "anyOf", "oneOf", "not", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "minLength", "maxLength", "pattern",
  "minItems", "maxItems", "uniqueItems", "items", "additionalItems", "properties", "patternProperties", "additionalProperties", "required", "minProperties", "maxProperties",
  "dependencies", "title", "description",
]);
const UNSUPPORTED = new Set(["$ref", "$schema", "default", "definitions", "format", "id"]);

/** Of the values it speaks of alone: a rule for numbers says nothing about text. */
const about: Record<string, (v: Val) => boolean> = { number: isNumber, string: (v) => typeof v === "string", array: Array.isArray, object: isDoc };

export function compileSchema(schema: Doc): SchemaCheck {
  for (const k of Object.keys(schema)) {
    if (UNSUPPORTED.has(k)) throw bad(9, `$jsonSchema keyword '${k}' is not currently supported`);
    if (k === "encrypt" || k === "encryptMetadata" || k === "keyId" || k === "algorithm") throw bad(238, `Parikshaa's practice database does not have encrypted fields (${k}). (Real MongoDB does.)`);
    if (!KNOWN.has(k)) throw bad(9, `Unknown $jsonSchema keyword: ${k}`);
  }
  if ("type" in schema && "bsonType" in schema) throw bad(9, "Cannot specify both $jsonSchema keywords 'type' and 'bsonType'");
  for (const k of ["title", "description"]) if (k in schema && typeof schema[k] !== "string") throw bad(14, `$jsonSchema keyword '${k}' must be of type string`);
  const types = readTypes(schema);
  const rules: SchemaCheck[] = [];
  const rule = (kind: keyof typeof about, check: SchemaCheck): void => {
    if (types && !types.has(kind) && !(kind === "number" && ["int", "long", "double", "decimal"].some((t) => types.has(t)))) return;
    const speaks = about[kind]!;
    rules.push((v) => (speaks(v) ? check(v) : []));
  };
  const one = (op: string, given: Doc, reason: string, v: Val, more: Doc = {}): Doc[] => [{ operatorName: op, specifiedAs: given, reason, consideredValue: v, ...more }];
  const has = (k: string): boolean => Object.hasOwn(schema, k);
  const number = (k: string): Val => {
    if (!isNumber(schema[k])) throw bad(14, `$jsonSchema keyword '${k}' must be a number`);
    return schema[k];
  };
  const size = (k: string): number => {
    const n = schema[k];
    if (!isNumber(n)) throw bad(9, `Expected a number in: ${k}: ${show(n)}`);
    if (!Number.isInteger(Number(n))) throw bad(9, `Expected an integer: ${k}: ${show(n)}`);
    if (Number(n) < 0) throw bad(9, `Expected a non-negative number in: ${k}: ${show(n)}`);
    return Number(n);
  };
  const flag = (k: string): boolean => {
    if (typeof schema[k] !== "boolean") throw bad(14, `$jsonSchema keyword '${k}' must be a boolean`);
    return schema[k];
  };

  if (has("multipleOf")) {
    const by = Number(number("multipleOf"));
    if (!(by > 0)) throw bad(9, "$jsonSchema keyword 'multipleOf' must have a positive value");
    rule("number", (v) => (isMultiple(Number(v), by) ? [] : one("multipleOf", { multipleOf: schema["multipleOf"] }, "considered value is not a multiple of the specified value", v)));
  }
  for (const [k, ex, holds] of [["maximum", "exclusiveMaximum", (v: number, n: number, open: boolean) => (open ? v < n : v <= n)], ["minimum", "exclusiveMinimum", (v: number, n: number, open: boolean) => (open ? v > n : v >= n)]] as const) {
    const open = has(ex) ? flag(ex) : false;
    if (has(ex) && !has(k)) throw bad(9, `$jsonSchema keyword '${k}' must be a present if ${ex} is present`);
    if (!has(k)) continue;
    const n = Number(number(k));
    rule("number", (v) => (holds(Number(v), n, open) ? [] : one(k, { [k]: schema[k], ...(has(ex) ? { [ex]: schema[ex] } : {}) }, "comparison failed", v)));
  }
  for (const [k, holds] of [["maxLength", (l: number, n: number) => l <= n], ["minLength", (l: number, n: number) => l >= n]] as const) {
    if (!has(k)) continue;
    const n = size(k);
    rule("string", (v) => (holds([...v].length, n) ? [] : one(k, { [k]: schema[k] }, "specified string length was not satisfied", v)));
  }
  if (has("pattern")) {
    if (typeof schema["pattern"] !== "string") throw bad(14, "$jsonSchema keyword 'pattern' must be a string");
    const re = toRegExp(schema["pattern"], "");
    rule("string", (v) => (re.test(v) ? [] : one("pattern", { pattern: schema["pattern"] }, "regular expression did not match", v)));
  }
  for (const [k, holds] of [["minItems", (l: number, n: number) => l >= n], ["maxItems", (l: number, n: number) => l <= n]] as const) {
    if (!has(k)) continue;
    const n = size(k);
    rule("array", (v) => (holds(v.length, n) ? [] : one(k, { [k]: schema[k] }, "array did not match specified length", v, { numberOfItems: v.length })));
  }
  if (has("uniqueItems") && flag("uniqueItems")) {
    rule("array", (v) => {
      const seen = new Set<string>();
      for (const x of v) {
        const key = keyOf(x);
        if (seen.has(key)) return one("uniqueItems", { uniqueItems: true }, "found a duplicate item", v, { duplicatedValue: x });
        seen.add(key);
      }
      return [];
    });
  }
  if (has("items") || has("additionalItems")) items(schema, rule);
  objects(schema, rule);
  for (const k of ["allOf", "anyOf", "oneOf"] as const) {
    if (!has(k)) continue;
    const list = schema[k];
    if (!Array.isArray(list)) throw bad(14, `$jsonSchema keyword '${k}' must be an array`);
    if (!list.length) throw bad(2, `$jsonSchema keyword '${k}' must be a non-empty array`);
    const all = list.map((s) => compileSchema(needDoc(k, s, `$jsonSchema keyword '${k}' must be an array of objects, but found an element of type ${typeName(s)}`)));
    rules.push((v) => {
      const broken = all.map((c, index) => ({ index, details: c(v) })).filter((x) => x.details.length);
      const good = all.length - broken.length;
      if (k === "allOf" ? !broken.length : k === "anyOf" ? good > 0 : good === 1) return [];
      if (k === "oneOf" && good > 1) return [{ operatorName: k, reason: "more than one subschema matched", matchingSchemaIndexes: all.map((_, i) => i).filter((i) => !broken.some((b) => b.index === i)) }];
      return [{ operatorName: k, schemasNotSatisfied: broken }];
    });
  }
  if (has("not")) {
    const c = compileSchema(needDoc("not", schema["not"]));
    rules.push((v) => (c(v).length ? [] : [{ operatorName: "not", reason: "child expression matched" }]));
  }
  if (has("enum")) {
    const list = schema["enum"];
    if (!Array.isArray(list)) throw bad(14, `$jsonSchema keyword 'enum' must be an array, but found an element of type ${typeName(list)}`);
    if (!list.length) throw bad(9, "$jsonSchema keyword 'enum' cannot be an empty array");
    if (new Set(list.map((x) => keyOf(x))).size !== list.length) throw bad(9, "$jsonSchema keyword 'enum' array cannot contain duplicate values.");
    rules.push((v) => (list.some((x) => same(x, v)) ? [] : one("enum", { enum: list }, "value was not found in enum", v)));
  }
  if (types) {
    const k = has("type") ? "type" : "bsonType";
    rules.push((v) => (types.has(typeName(v)) || (types.has("number") && isNumber(v)) ? [] : one(k, { [k]: schema[k] }, "type did not match", v, { consideredType: typeName(v) })));
  }
  return (v) => rules.flatMap((r) => r(v));
}

function isMultiple(v: number, by: number): boolean {
  if (Number.isInteger(v) && Number.isInteger(by)) return v % by === 0;
  // In decimal, as it is written: 0.3 is a multiple of 0.1.
  const places = (n: number): number => (/e-(\d+)$/.exec(String(n)) ? Number(/e-(\d+)$/.exec(String(n))![1]) : (String(n).split(".")[1]?.length ?? 0));
  const scale = 10 ** Math.max(places(v), places(by));
  return Math.round(v * scale) % Math.round(by * scale) === 0;
}

function needDoc(k: string, v: Val, message = `$jsonSchema keyword '${k}' must be an object`): Doc {
  if (!isDoc(v)) throw bad(14, message);
  return v;
}

function readTypes(schema: Doc): Set<string> | undefined {
  if ("bsonType" in schema) {
    for (const t of Array.isArray(schema["bsonType"]) ? schema["bsonType"] : [schema["bsonType"]]) if (typeof t !== "string") throw bad(14, "$jsonSchema keyword 'bsonType' must be either a string or an array of strings");
    return typeSet(schema["bsonType"], "$jsonSchema keyword 'bsonType'");
  }
  if (!("type" in schema)) return undefined;
  const list = Array.isArray(schema["type"]) ? schema["type"] : [schema["type"]];
  return new Set(list.map((t: Val) => {
    if (typeof t !== "string") throw bad(14, "$jsonSchema keyword 'type' must be either a string or an array of strings");
    if (t === "integer") throw bad(9, "$jsonSchema type 'integer' is not currently supported.");
    const name = JSON_TYPES[t];
    if (!name) throw bad(2, `Unknown type name alias: ${t}`);
    return name;
  }));
}

type Rule = (kind: "number" | "string" | "array" | "object", check: SchemaCheck) => void;

function items(schema: Doc, rule: Rule): void {
  const spec = schema["items"];
  const more = schema["additionalItems"];
  if (spec !== undefined && !isDoc(spec) && !Array.isArray(spec)) throw bad(14, `$jsonSchema keyword 'items' must be an array or an object, not ${typeName(spec)}`);
  if (more !== undefined && typeof more !== "boolean" && !isDoc(more)) throw bad(14, "$jsonSchema keyword 'additionalItems' must be either an object or a boolean, but got " + typeName(more));
  if (isDoc(spec)) {
    const c = compileSchema(spec);
    rule("array", (v) => {
      for (const [itemIndex, x] of v.entries()) {
        const details = c(x);
        if (details.length) return [{ operatorName: "items", reason: "At least one item did not match the sub-schema", itemIndex, details }];
      }
      return [];
    });
    return;
  }
  if (!Array.isArray(spec)) return;
  const each = spec.map((s) => compileSchema(needDoc("items", s, `$jsonSchema keyword 'items' requires that each element of the array is an object, but found a ${typeName(s)}`)));
  rule("array", (v) => {
    const broken = each.map((c, itemIndex) => ({ itemIndex, details: itemIndex < v.length ? c(v[itemIndex]) : [] })).filter((x) => x.details.length);
    return broken.length ? [{ operatorName: "items", details: broken }] : [];
  });
  if (more === false) {
    rule("array", (v) => (v.length <= each.length ? [] : [{ operatorName: "additionalItems", specifiedAs: { additionalItems: false }, reason: "found additional items", additionalItems: v.slice(each.length) }]));
  } else if (isDoc(more)) {
    const c = compileSchema(more);
    rule("array", (v) => {
      for (let i = each.length; i < v.length; i++) {
        const details = c(v[i]);
        if (details.length) return [{ operatorName: "additionalItems", reason: "At least one additional item did not match the sub-schema", itemIndex: i, details }];
      }
      return [];
    });
  }
}

function objects(schema: Doc, rule: Rule): void {
  const sub = (k: string): Doc => needDoc(k, schema[k]);
  const props = "properties" in schema ? sub("properties") : undefined;
  if (props) {
    const each = Object.keys(props).map((name) => {
      const s = needDoc(name, props[name], `Nested schema for $jsonSchema property '${name}' must be an object`);
      return { name, s, check: compileSchema(s) };
    });
    rule("object", (v) => {
      const broken = each.flatMap(({ name, s, check }) => {
        const x = own(v, name);
        const details = x === undefined ? [] : check(x);
        return details.length ? [{ propertyName: name, ...(s["title"] === undefined ? {} : { title: s["title"] }), ...(s["description"] === undefined ? {} : { description: s["description"] }), details }] : [];
      });
      return broken.length ? [{ operatorName: "properties", propertiesNotSatisfied: broken }] : [];
    });
  }
  const patterns = "patternProperties" in schema ? Object.entries(sub("patternProperties")).map(([p, s]) => ({ p, re: toRegExp(p, ""), check: compileSchema(needDoc(p, s, `$jsonSchema keyword 'patternProperties' has property '${p}' which is not an object`)) })) : [];
  if (patterns.length) {
    rule("object", (v) => {
      const broken = patterns.flatMap(({ p, re, check }) => Object.keys(v).filter((k) => re.test(k)).flatMap((k) => {
        const details = check(v[k]);
        return details.length ? [{ propertyName: k, regexMatched: p, details }] : [];
      }));
      return broken.length ? [{ operatorName: "patternProperties", details: broken }] : [];
    });
  }
  const more = schema["additionalProperties"];
  if (more !== undefined) {
    if (typeof more !== "boolean" && !isDoc(more)) throw bad(14, "$jsonSchema keyword 'additionalProperties' must be an object or a boolean");
    const extra = (v: Doc): string[] => Object.keys(v).filter((k) => !(props && Object.hasOwn(props, k)) && !patterns.some((p) => p.re.test(k)));
    if (more === false) {
      rule("object", (v) => {
        const found = extra(v);
        return found.length ? [{ operatorName: "additionalProperties", specifiedAs: { additionalProperties: false }, additionalProperties: found }] : [];
      });
    } else if (isDoc(more)) {
      const c = compileSchema(more);
      rule("object", (v) => {
        for (const k of extra(v)) {
          const details = c(v[k]);
          if (details.length) return [{ operatorName: "additionalProperties", reason: "at least one additional property did not match the subschema", failingProperty: k, details }];
        }
        return [];
      });
    }
  }
  const lacks = (v: Doc, names: string[]): string[] => names.filter((n) => own(v, n) === undefined).sort(compareStrings);
  if ("required" in schema) {
    const names = readNames("required", schema["required"]);
    rule("object", (v) => {
      const missing = lacks(v, names);
      return missing.length ? [{ operatorName: "required", specifiedAs: { required: names }, missingProperties: missing }] : [];
    });
  }
  for (const [k, holds] of [["minProperties", (l: number, n: number) => l >= n], ["maxProperties", (l: number, n: number) => l <= n]] as const) {
    if (!(k in schema)) continue;
    const n = schema[k];
    if (!isNumber(n) || !Number.isInteger(Number(n)) || Number(n) < 0) throw bad(9, `Expected a non-negative number in: ${k}: ${show(n)}`);
    rule("object", (v) => {
      const count = Object.keys(v).length;
      return holds(count, Number(n)) ? [] : [{ operatorName: k, specifiedAs: { [k]: n }, reason: "specified number of properties was not satisfied", numberOfProperties: count }];
    });
  }
  if ("dependencies" in schema) {
    const each = Object.entries(sub("dependencies")).map(([k, d]) => ({ k, names: Array.isArray(d) ? readNames("dependencies", d) : undefined, check: isDoc(d) ? compileSchema(d) : undefined }));
    rule("object", (v) => {
      const broken = each.flatMap(({ k, names, check }): Doc[] => {
        if (own(v, k) === undefined) return [];
        if (names) {
          const missing = lacks(v, names);
          return missing.length ? [{ conditionalProperty: k, missingProperties: missing }] : [];
        }
        const details = check?.(v) ?? [];
        return details.length ? [{ conditionalProperty: k, details }] : [];
      });
      return broken.length ? [{ operatorName: "dependencies", failingDependencies: broken }] : [];
    });
  }
}

function readNames(k: string, v: Val): string[] {
  if (!Array.isArray(v)) throw bad(14, `$jsonSchema keyword '${k}' must be an array, but found an element of type ${typeName(v)}`);
  if (!v.length) throw bad(9, `$jsonSchema keyword '${k}' cannot be an empty array`);
  for (const x of v) if (typeof x !== "string") throw bad(14, `$jsonSchema keyword '${k}' must be an array of strings, but found an element of type: ${typeName(x)}`);
  if (new Set(v).size !== v.length) throw bad(9, `$jsonSchema keyword '${k}' array cannot contain duplicate values`);
  return v;
}

/** The account of a whole schema, as `errInfo.details` has it. */
export function schemaDetails(schema: Doc, broken: Doc[]): Doc {
  return {
    operatorName: "$jsonSchema", ...(schema["title"] === undefined ? {} : { title: schema["title"] }), ...(schema["description"] === undefined ? {} : { description: schema["description"] }),
    schemaRulesNotSatisfied: broken,
  };
}
