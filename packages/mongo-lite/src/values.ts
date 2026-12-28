import { Binary, BSONRegExp, Code, DBRef, Decimal128, Long, MaxKey, MinKey, ObjectId, Timestamp } from "bson";

// The database's values, as the driver's own BSON classes. Numbers are JavaScript numbers; a 64-bit integer that a number cannot
// hold stays a `Long`, and a decimal stays a `Decimal128`. A missing field is `undefined`, which no stored document holds.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Val = any;
export type Doc = Record<string, Val>;

/** The comparison of strings an operation asked for (`collation`), or none: by their bytes. */
export type Collate = ((a: string, b: string) => number) | undefined;

export const own = (o: Val, key: string): Val => (Object.hasOwn(o, key) ? o[key] : undefined);

/** Sets a field as BSON would: `__proto__` is a name like any other. */
export function put(o: Doc, key: string, value: Val): void {
  if (key === "__proto__") Object.defineProperty(o, key, { value, enumerable: true, configurable: true, writable: true });
  else o[key] = value;
}

export const isDoc = (v: Val): v is Doc =>
  v !== null && typeof v === "object" && !Array.isArray(v) && !(v instanceof Date) && v._bsontype === undefined;

const kind = (v: Val): string | undefined => (v !== null && typeof v === "object" ? v._bsontype : undefined);
export const isLong = (v: Val): v is Long => kind(v) === "Long";
export const isDecimal = (v: Val): v is Decimal128 => kind(v) === "Decimal128";
export const isObjectId = (v: Val): v is ObjectId => kind(v) === "ObjectId";
export const isRegex = (v: Val): v is BSONRegExp => kind(v) === "BSONRegExp";
export const isTimestamp = (v: Val): v is Timestamp => kind(v) === "Timestamp";
export const isBinary = (v: Val): v is Binary => kind(v) === "Binary";
export const isNumber = (v: Val): boolean => typeof v === "number" || isLong(v) || isDecimal(v);

/** What came over the wire or out of a seed, as this server keeps it. */
export function take(v: Val): Val {
  if (v === null || typeof v !== "object") return v;
  if (Array.isArray(v)) {
    for (let i = 0; i < v.length; i++) v[i] = take(v[i]);
    return v;
  }
  switch (kind(v)) {
    case undefined:
      break;
    case "Long": {
      const n = (v as Long).toNumber();
      return Number.isSafeInteger(n) ? n : v;
    }
    case "Int32":
    case "Double":
      return v.value;
    case "DBRef": {
      const ref = v as DBRef;
      const out: Doc = { $ref: ref.collection, $id: take(ref.oid) };
      if (ref.db !== undefined) out["$db"] = ref.db;
      for (const k of Object.keys(ref.fields ?? {})) put(out, k, take(ref.fields[k]));
      return out;
    }
    default:
      return v;
  }
  if (v instanceof Date) return v;
  if (v instanceof RegExp) return new BSONRegExp(v.source, v.flags.replace(/[^imxs]/g, ""));
  if (ArrayBuffer.isView(v)) return new Binary(new Uint8Array(v.buffer, v.byteOffset, v.byteLength));
  for (const k of Object.keys(v)) {
    const was = v[k];
    if (was !== null && typeof was === "object") {
      const now = take(was);
      if (now !== was) put(v, k, now);
    }
  }
  return v;
}

/** A copy that shares nothing that could be changed. */
export function copy<T>(v: T): T {
  if (v === null || typeof v !== "object") return v;
  if (Array.isArray(v)) return v.map(copy) as T;
  if (!isDoc(v)) return v;
  const out: Doc = {};
  for (const k of Object.keys(v)) put(out, k, copy((v as Doc)[k]));
  return out as T;
}

const INT32 = 2 ** 31;

/** The type a value has in BSON, by the name `$type` uses. */
export function typeName(v: Val): string {
  switch (typeof v) {
    case "undefined":
      return "missing";
    case "number":
      // The driver writes a whole number that fits as a 32-bit integer, and any other as a double.
      return Number.isInteger(v) && v >= -INT32 && v < INT32 && !Object.is(v, -0) ? "int" : "double";
    case "string":
      return "string";
    case "boolean":
      return "bool";
  }
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  if (v instanceof Date) return "date";
  switch (kind(v)) {
    case undefined:
      return "object";
    case "Long":
      return "long";
    case "Decimal128":
      return "decimal";
    case "ObjectId":
      return "objectId";
    case "Binary":
      return "binData";
    case "BSONRegExp":
      return "regex";
    case "Timestamp":
      return "timestamp";
    case "MinKey":
      return "minKey";
    case "MaxKey":
      return "maxKey";
    case "BSONSymbol":
      return "symbol";
    case "Code":
      return (v as Code).scope ? "javascriptWithScope" : "javascript";
  }
  return "object";
}

export const TYPE_NUMBERS: Record<string, number> = {
  double: 1, string: 2, object: 3, array: 4, binData: 5, undefined: 6, objectId: 7, bool: 8, date: 9, null: 10, regex: 11, dbPointer: 12,
  javascript: 13, symbol: 14, javascriptWithScope: 15, int: 16, timestamp: 17, long: 18, decimal: 19, minKey: -1, maxKey: 127,
};

/** Values of one class are compared with each other; of two classes, by the class alone. */
export function rank(v: Val): number {
  switch (typeName(v)) {
    case "minKey": return -1;
    case "missing": return 0;
    case "null": return 5;
    case "int": case "long": case "double": case "decimal": return 10;
    case "string": case "symbol": return 15;
    case "object": return 20;
    case "array": return 25;
    case "binData": return 30;
    case "objectId": return 35;
    case "bool": return 40;
    case "date": return 45;
    case "timestamp": return 47;
    case "regex": return 50;
    case "maxKey": return 127;
  }
  return 60;
}

const SURROGATE = /[\ud800-\udfff]/;
export function compareStrings(a: string, b: string): number {
  if (a === b) return 0;
  // By UTF-8 bytes. JavaScript's own order differs from it only where a surrogate pair stands.
  if (SURROGATE.test(a) || SURROGATE.test(b)) return Math.sign(Buffer.compare(Buffer.from(a), Buffer.from(b)));
  return a < b ? -1 : 1;
}

const sign = (n: number | bigint): number => (n < 0 ? -1 : n > 0 ? 1 : 0);

/** A number as an exact fraction of whole numbers: n / d. Infinities and NaN are not fractions. */
function fraction(v: number | Long | Decimal128): [bigint, bigint] | number {
  if (typeof v === "number") {
    if (!Number.isFinite(v)) return v;
    let d = 1n;
    let n = v;
    while (!Number.isInteger(n)) {
      n *= 2;
      d *= 2n;
    }
    return [BigInt(n), d];
  }
  if (isLong(v)) return [v.toBigInt(), 1n];
  const text = v.toString();
  if (text === "NaN") return NaN;
  if (text.endsWith("Infinity")) return text.startsWith("-") ? -Infinity : Infinity;
  const m = /^(-?)(\d*)\.?(\d*)(?:E([+-]?\d+))?$/i.exec(text)!;
  const digits = BigInt(`${m[1]}${m[2]}${m[3]}` || "0");
  const exponent = Number(m[4] ?? 0) - m[3]!.length;
  return exponent >= 0 ? [digits * 10n ** BigInt(exponent), 1n] : [digits, 10n ** BigInt(-exponent)];
}

export function compareNumbers(a: Val, b: Val): number {
  if (typeof a === "number" && typeof b === "number") {
    if (a === b) return 0;
    if (Number.isNaN(a)) return Number.isNaN(b) ? 0 : -1;
    if (Number.isNaN(b)) return 1;
    return a < b ? -1 : 1;
  }
  const x = fraction(a);
  const y = fraction(b);
  if (typeof x === "number" || typeof y === "number") return compareNumbers(typeof x === "number" ? x : 0, typeof y === "number" ? y : 0);
  return sign(x[0] * y[1] - y[0] * x[1]);
}

/** MongoDB's order of any two values. */
export function compare(a: Val, b: Val, collate?: Collate): number {
  if (a === b) return 0;
  const ra = rank(a);
  const rb = rank(b);
  if (ra !== rb) return ra < rb ? -1 : 1;
  switch (ra) {
    case 10:
      return compareNumbers(a, b);
    case 15:
      return collate ? sign(collate(String(a), String(b))) : compareStrings(String(a), String(b));
    case 20: {
      const ka = Object.keys(a);
      const kb = Object.keys(b);
      for (let i = 0; i < ka.length && i < kb.length; i++) {
        const x = a[ka[i]!];
        const y = b[kb[i]!];
        const c = sign(rank(x) - rank(y)) || compareStrings(ka[i]!, kb[i]!) || compare(x, y, collate);
        if (c) return c;
      }
      return sign(ka.length - kb.length);
    }
    case 25: {
      for (let i = 0; i < a.length && i < b.length; i++) {
        const c = compare(a[i], b[i], collate);
        if (c) return c;
      }
      return sign(a.length - b.length);
    }
    case 30: {
      const x = a as Binary;
      const y = b as Binary;
      return sign(x.position - y.position) || sign(x.sub_type - y.sub_type) || sign(Buffer.compare(x.value(), y.value()));
    }
    case 35:
      return sign(Buffer.compare(a.id, b.id));
    case 40:
      return a ? 1 : -1;
    case 45:
      return sign(a.getTime() - b.getTime());
    case 47:
      return sign((a as Timestamp).t - (b as Timestamp).t) || sign((a as Timestamp).i - (b as Timestamp).i);
    case 50:
      return compareStrings(a.pattern, b.pattern) || compareStrings(a.options, b.options);
    case 60:
      return compareStrings(JSON.stringify(a), JSON.stringify(b));
  }
  return 0;
}

export const same = (a: Val, b: Val, collate?: Collate): boolean => compare(a, b, collate) === 0;

/** A text that two values share exactly when `compare` calls them equal: the key of a map. */
export function keyOf(v: Val, collationKey?: (s: string) => string): string {
  const r = rank(v);
  switch (r) {
    case 10: {
      if (typeof v === "number") return Object.is(v, -0) ? "n0" : `n${v}`;
      const f = fraction(v);
      if (typeof f === "number") return `n${f}`;
      const n = Number(f[0]) / Number(f[1]);
      return compareNumbers(n, v) === 0 ? keyOf(n) : isLong(v) ? `d${v.toString()}` : `d${reduced(f)}`;
    }
    case 15: {
      const s = collationKey ? collationKey(String(v)) : String(v);
      return `s${s.length}:${s}`;
    }
    case 20:
      return `{${Object.keys(v).map((k) => `${k.length}:${k}=${keyOf(v[k], collationKey)}`).join(",")}}`;
    case 25:
      return `[${v.map((x: Val) => keyOf(x, collationKey)).join(",")}]`;
    case 30:
      return `b${v.sub_type}:${v.toString("hex")}`;
    case 35:
      return `o${v.toHexString()}`;
    case 40:
      return v ? "T" : "F";
    case 45:
      return `t${v.getTime()}`;
    case 47:
      return `ts${v.toString()}`;
    case 50:
      return `/${v.pattern}/${v.options}`;
    case 60:
      return `c${JSON.stringify(v)}`;
  }
  return `#${r}`;
}

function reduced([n, d]: [bigint, bigint]): string {
  let a = n < 0n ? -n : n;
  let b = d;
  while (b) [a, b] = [b, a % b];
  const g = a || 1n;
  return d / g === 1n ? `${n / g}` : `${n / g}/${d / g}`;
}

/** A value as MongoDB writes it in its error messages. */
export function show(v: Val): string {
  switch (typeName(v)) {
    case "missing": return "MISSING";
    case "double": return Number.isFinite(v) ? (Number.isInteger(v) && Math.abs(v) < 1e15 ? `${Object.is(v, -0) ? "-0" : v}.0` : showDouble(v)) : Number.isNaN(v) ? "nan.0" : v > 0 ? "inf.0" : "-inf.0";
    case "string": return `"${v}"`;
    case "object": {
      const keys = Object.keys(v);
      return keys.length ? `{ ${keys.map((k) => `${k}: ${show(v[k])}`).join(", ")} }` : "{}";
    }
    case "array": return v.length ? `[ ${v.map(show).join(", ")} ]` : "[]";
    case "objectId": return `ObjectId('${v.toHexString()}')`;
    case "date": return `new Date(${v.getTime()})`;
    case "regex": return `/${v.pattern}/${v.options}`;
    case "timestamp": return `Timestamp(${v.t}, ${v.i})`;
    case "binData": return v.sub_type === 4 ? `UUID("${v.toString("hex").replace(/^(.{8})(.{4})(.{4})(.{4})/, "$1-$2-$3-$4-")}")` : `BinData(${v.sub_type}, ${v.toString("hex").toUpperCase()})`;
    case "decimal": case "long": return v.toString();
    case "minKey": return "MinKey";
    case "maxKey": return "MaxKey";
  }
  return String(v);
}

function showDouble(v: number): string {
  const text = String(v);
  return /e/.test(text) ? text.replace(/e([+-])(\d)$/, "e$10$2") : text;
}

export const MIN = new MinKey();
export const MAX = new MaxKey();
export { Binary, BSONRegExp, Decimal128, Long, ObjectId, Timestamp };
