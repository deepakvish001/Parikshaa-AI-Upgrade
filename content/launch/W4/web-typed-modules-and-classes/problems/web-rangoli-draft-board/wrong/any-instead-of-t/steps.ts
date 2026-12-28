import type { Trail } from "./types";

/** The steps of one value of any type: at most `keep` of them, the one of now included. */
export class Steps<T> implements Trail<T> {
  private readonly values: any[];
  private at = 0;

  constructor(
    first: any,
    private readonly keep: number,
    private readonly same: (a: any, b: any) => boolean = Object.is,
  ) {
    this.values = [first];
  }

  get now(): any {
    return this.values[this.at];
  }

  get canBack(): boolean {
    return this.at > 0;
  }

  get canForward(): boolean {
    return this.at < this.values.length - 1;
  }

  put(value: any): void {
    if (this.same(this.now, value)) return;
    this.values.splice(this.at + 1); // what lay ahead is gone
    this.values.push(value);
    if (this.values.length > this.keep) this.values.shift();
    this.at = this.values.length - 1;
  }

  back(): void {
    if (this.canBack) this.at -= 1;
  }

  forward(): void {
    if (this.canForward) this.at += 1;
  }
}
