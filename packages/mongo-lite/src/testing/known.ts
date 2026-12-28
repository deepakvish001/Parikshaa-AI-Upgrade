import type { Difference } from "./fuzz.js";

// Where ours differs from the real server and we know why. Anything else that differs is a fault, and so is an entry here that no longer differs.

const LACKS = "left out on purpose: a clear error names it";
const HINT = "the real error also prints the server's inner form of the query";
const DOUBLE = "`1` and `1.0` are one value here: the error shows the key as 1, the real one as 1.0";
/** The listed operations (cases-*.ts), by name. */
export const KNOWN: Record<string, string> = {
  'mixed find {"v.":1}': "a path that ends in a dot: the real server finds list elements by it",
  'mixed find {"v":{"$bitsAllSet":5}}': LACKS,
  'mixed find {"v":{"$bitsAnySet":[0,1]}}': LACKS,
  'mixed find {"v":{"$bitsAllClear":[1]}}': LACKS,
  'mixed find {"v":{"$bitsAnyClear":5}}': LACKS,
  'people find {"$where":"this.age > 30"}': LACKS,
  'people find {"$text":{"$search":"x"}}': LACKS,
  'people find {"address":{"$near":[1,2]}}': LACKS,
  'people find {} {"sort":{"name":{"$meta":"textScore"}}}': LACKS,
  'people projection {"x":{"$meta":"nope"}}': LACKS,
  'mixed expression {"$convert":{"input":"$v","to":"date","onError":"bad","onNull":"nil"}}': LACKS,
  'expression {"$toDate":9007199254740992}': LACKS,
  'people find {} {"hint":{"age":1}}': HINT,
  'people find {} {"hint":"nope"}': HINT,
  'people updateOne {"_id":1} {"$set":{"ok":1}} {"hint":"nope"}': HINT,
  "index: a hint": HINT,
  "index, hidden": HINT,
  "insertMany the same number, written as a double": DOUBLE,
  "index: unique": DOUBLE,
  'index s, sparse: [{},{"sort":{"s":1}}]': "documents that sort alike: the real server promises no order among them",
};

/** An error without the part that says where in the server it was met. */
export const plainMessage = (m: string): string => m.replace(/^(Failed to optimize pipeline|Executor error during [^:]*(: \S+)?|Plan executor error during \w+) :: caused by :: /, "");

const failed = (o: { code?: number; ok?: unknown }): boolean => o.code !== undefined;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const alike = (v: any): string => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x) && x.constructor === Object ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x));

/** The same for random operations. */
export const MADE_ON_PURPOSE: ((d: Difference) => boolean)[] = [
  // The order of the fields an upsert takes from its filter.
  (d) => d.kind === "upsert" && alike(d.real.ok) === alike(d.ours.ok),
  // The same documents where no order was asked. With an index the real server's depends on the plan it tries out and keeps; ours
  // follows it for what learners write (cases-index.ts), and not in every tangle of $or, $nor and $not.
  (d) => d.kind === "find" && Array.isArray(d.real.ok) && Array.isArray(d.ours.ok) && [...d.real.ok].map(alike).sort().join() === [...d.ours.ok].map(alike).sort().join(),
  // An expression with two faults: which of them is told first. Both servers refuse it.
  (d) => (d.kind === "expression" || d.kind === "pipeline" || d.kind === "projection") && failed(d.real) && failed(d.ours),
];
