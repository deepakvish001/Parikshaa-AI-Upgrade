import type { Trail } from "./types";

/** The steps of one value of any type: at most `keep` of them, the one of now included. */
export class Steps<T> implements Trail<T> {
  private readonly before: T[] = [];
  private after: T[] = [];

  constructor(
    private value: T,
    private readonly keep: number,
    private readonly same: (a: T, b: T) => boolean = Object.is,
  ) {}

  get now(): T {
    return this.value;
  }

  get canBack(): boolean {
    return Boolean(this.before.at(-1));
  }

  get canForward(): boolean {
    return Boolean(this.after.at(-1));
  }

  put(value: T): void {
    if (this.same(this.value, value)) return;
    this.before.push(this.value);
    if (this.before.length >= this.keep) this.before.shift();
    this.after = [];
    this.value = value;
  }

  back(): void {
    const value = this.before.pop();
    if (!value) return;
    this.after.push(this.value);
    this.value = value;
  }

  forward(): void {
    const value = this.after.pop();
    if (!value) return;
    this.before.push(this.value);
    this.value = value;
  }
}
