import { MongoError, notHere } from "./errors.js";
import { type Doc, type Val, compare, isDoc, isNumber, show } from "./values.js";

/** A collation with every field said, as the server keeps it with an index. */
export function fullCollation(v: Doc): Doc | undefined {
  readCollation(v);
  if (v["locale"] === "simple") return undefined;
  const out: Doc = { locale: "", caseLevel: false, caseFirst: "off", strength: 3, numericOrdering: false, alternate: "non-ignorable", maxVariable: "punct", normalization: false, backwards: false };
  return { ...out, ...v, version: "57.1" };
}

export interface Collated {
  /** All its fields: two collations are one when these are the same. */
  full: Doc;
  compare: (a: string, b: string) => number;
  /** Two strings the collation calls equal have one key. */
  key: (s: string) => string;
}

/** An operation's `collation`, by the same Unicode tables (ICU) the server uses. */
export function readCollation(v: Val): Collated | undefined {
  if (v === undefined || v === null) return undefined;
  if (!isDoc(v)) throw new MongoError(14, `collation has to be a document`);
  const spec: Doc = v;
  const locale = spec["locale"];
  if (typeof locale !== "string") throw new MongoError(40414, "BSON field 'collation.locale' is missing but a required field");
  if (locale === "simple") return undefined;
  for (const k of Object.keys(spec)) if (!["locale", "strength", "caseLevel", "numericOrdering", "caseFirst", "alternate", "maxVariable", "normalization", "backwards", "version"].includes(k)) throw new MongoError(40415, `BSON field 'collation.${k}' is an unknown field.`);
  const strength = spec["strength"] === undefined ? 3 : Number(spec["strength"]);
  if (spec["strength"] !== undefined && (!isNumber(spec["strength"]) || ![1, 2, 3, 4, 5].includes(strength))) throw new MongoError(2, `Enumeration value '${show(spec["strength"])}' for field 'collation.strength' is not a valid value.`);
  if (strength > 3) throw notHere(`collation strength ${strength}`);
  for (const k of ["caseLevel", "backwards", "normalization"]) if (spec[k]) throw notHere(`collation's ${k}`);
  if (spec["alternate"] === "shifted") throw notHere("collation's alternate: 'shifted'");
  if (spec["caseFirst"] !== undefined && spec["caseFirst"] !== "off") throw notHere("collation's caseFirst");
  let c: Intl.Collator;
  try {
    if (!Intl.Collator.supportedLocalesOf(locale.replace("_", "-").split("@")[0]!).length) throw new Error("no such locale");
    c = new Intl.Collator(locale.replace("_", "-").split("@")[0], { sensitivity: strength === 1 ? "base" : strength === 2 ? "accent" : "variant", numeric: spec["numericOrdering"] === true, ignorePunctuation: false });
  } catch {
    throw new MongoError(2, `Field 'locale' is invalid in: ${show(spec)}`);
  }
  const keys: string[] = [];
  const known = new Map<string, string>();
  return {
    full: { locale, strength, numericOrdering: spec["numericOrdering"] === true },
    compare: (a, b) => c.compare(a, b),
    key: (s) => {
      let k = known.get(s);
      if (k === undefined) {
        k = keys.find((x) => c.compare(x, s) === 0);
        if (k === undefined) keys.push((k = s));
        known.set(s, k);
      }
      return k;
    },
  };
}

export const compareWith = (c: Collated | undefined, a: Val, b: Val): number => compare(a, b, c?.compare);
