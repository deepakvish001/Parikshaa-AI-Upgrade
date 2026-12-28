import { MongoError } from "./errors.js";
import { add, decimal } from "./update.js";
import { type Val, compareNumbers, Decimal128, isDecimal, isLong, Long, typeName } from "./values.js";

// Sums, averages and roundings as the server makes them: to the last digit, since a learner's answer is compared with its.

/** The sum of two doubles, and exactly what its rounding lost. */
function twoSum(a: number, b: number): [number, number] {
  const s = a + b;
  const bb = s - a;
  return [s, a - (s - bb) + (b - bb)];
}

/**
 * Adds as the server's `$sum` and `$avg` do: what each addition loses is carried into the next. In what order that is done
 * shows in the last digit; this one gave the server's own on 6,000 random lists out of 6,000. (`$add` does not do it.)
 */
export class Sum {
  private sum = 0;
  private lost = 0;
  private exact: Val = 0;
  private wholes = true;
  private decimal: Decimal128 | undefined;
  count = 0;

  add(v: Val): this {
    this.count++;
    if (isDecimal(v)) {
      this.decimal = this.decimal ? decimal(this.decimal, v, "+") : v;
      return this;
    }
    if (this.wholes && (isLong(v) || Number.isInteger(v))) {
      try {
        this.exact = add(this.exact, v);
      } catch {
        this.wholes = false;
      }
    } else this.wholes = false;
    const x = Number(v);
    if (!Number.isFinite(x) || !Number.isFinite(this.sum)) {
      this.sum += x;
      return this;
    }
    const [y, small] = twoSum(x, this.lost);
    const [s, rest] = twoSum(this.sum, y);
    this.sum = s;
    this.lost = rest + small;
    return this;
  }
  get total(): Val {
    if (this.decimal) return decimal(this.decimal, this.wholes ? this.exact : decimal(whole34(this.sum), whole34(this.lost), "+"), "+");
    return this.wholes ? this.exact : this.sum;
  }
  get average(): Val {
    if (!this.count) return null;
    if (this.decimal) return divideDecimal(this.total, this.count);
    return Number(this.wholes ? this.exact : this.sum) / this.count;
  }
}

/** A double as a decimal of 34 digits: its exact value, not the short one it is written with. */
function whole34(n: number): Decimal128 {
  if (!Number.isFinite(n)) return Decimal128.fromString(String(n));
  let d = 1n;
  let places = 0;
  let x = n;
  // Halves, quarters, … are decimals too: n / 2^k is n·5^k / 10^k.
  while (!Number.isInteger(x)) {
    x *= 2;
    d *= 5n;
    places++;
  }
  return Decimal128.fromStringWithRounding(`${BigInt(x) * d}E${-places}`);
}

const parts = (v: Val): { c: bigint; e: number } | undefined => {
  const text = typeName(v) === "double" ? v.toPrecision(15) : String(v);
  const m = /^(-?)(\d*)\.?(\d*)(?:E([+-]?\d+))?$/i.exec(text);
  return m ? { c: BigInt(`${m[1]}${m[2]}${m[3]}`), e: Number(m[4] ?? 0) - m[3]!.length } : undefined;
};

export function divideDecimal(a: Val, b: Val): Decimal128 {
  const x = parts(a);
  const y = parts(b);
  if (!x || !y || y.c === 0n) return Decimal128.fromString(String(Number(a) / Number(b)));
  if (x.c === 0n) return Decimal128.fromString("0");
  const size = (n: bigint): number => (n < 0n ? -n : n).toString().length;
  const shift = Math.max(0, 40 - size(x.c) + size(y.c));
  const n = x.c * 10n ** BigInt(shift);
  let q = n / y.c;
  let e = x.e - y.e - shift;
  const inexact = n % y.c !== 0n;
  if (inexact) {
    // One more digit that says "a little more", so that rounding to 34 digits is right.
    q = q * 10n + (q < 0n ? -1n : 1n);
    e -= 1;
  } else while (q % 10n === 0n && e < x.e - y.e) {
    q /= 10n;
    e++;
  }
  return Decimal128.fromStringWithRounding(`${q}E${e}`);
}

/** Rounds (half to even) or cuts at a decimal place, on the number's exact value. */
export function roundAt(v: Val, place: number, cut: boolean): Val {
  if (isDecimal(v)) {
    const p = parts(v);
    if (!p) return v;
    if (-p.e <= place) {
      const c = p.c * 10n ** BigInt(place + p.e);
      return c.toString().replace("-", "").length > 34 ? v : Decimal128.fromString(`${c}E${-place}`);
    }
    return Decimal128.fromStringWithRounding(`${toPlace(p.c, 10n ** BigInt(-p.e - place), cut)}E${-place}`);
  }
  if (typeof v === "number" && !Number.isFinite(v)) return v;
  if (place >= 0 && (isLong(v) || Number.isInteger(v))) return v;
  let n: bigint;
  let d = 1n;
  if (isLong(v)) n = v.toBigInt();
  else {
    let x = v as number;
    while (!Number.isInteger(x)) {
      x *= 2;
      d *= 2n;
    }
    n = BigInt(x);
  }
  if (place >= 0) {
    const r = toPlace(n * 10n ** BigInt(place), d, cut);
    const out = Number(`${r}e${-place}`);
    return out === 0 && (v as number) < 0 ? -0 : out;
  }
  const r = toPlace(n, d * 10n ** BigInt(-place), cut) * 10n ** BigInt(-place);
  return isLong(v) && !Number.isSafeInteger(Number(r)) ? Long.fromBigInt(r) : Number(r);
}

function toPlace(n: bigint, d: bigint, cut: boolean): bigint {
  const q = n / d;
  if (cut) return q;
  const r = n % d;
  const twice = (r < 0n ? -r : r) * 2n;
  const away = twice > d || (twice === d && q % 2n !== 0n);
  return away ? q + (n < 0n ? -1n : 1n) : q;
}

export const numberOf = (v: Val): number => (isDecimal(v) || isLong(v) ? Number(v.toString()) : v);

export function deviation(values: Val[], sample: boolean): number | null {
  let mean = 0;
  let m2 = 0;
  let n = 0;
  for (const v of values) {
    const x = numberOf(v);
    n++;
    const delta = x - mean;
    mean += delta / n;
    m2 += delta * (x - mean);
  }
  if (sample) return n > 1 ? Math.sqrt(m2 / (n - 1)) : null;
  return n ? Math.sqrt(m2 / n) : null;
}

/** The value below which a share of a sorted list lies: an element of the list, as the server's discrete method. */
export function percentiles(values: Val[], ps: number[]): (number | null)[] {
  const sorted = values.map(numberOf).sort((a, b) => compareNumbers(a, b));
  return ps.map((p) => (sorted.length ? sorted[Math.max(0, Math.min(sorted.length - 1, Math.ceil(p * sorted.length) - 1))]! : null));
}

export const wrong = (code: number, message: string): MongoError => new MongoError(code, message);
