import type { Trail } from "./types";

/** The steps of one text. */
export class Steps implements Trail<string> {
  now: string;
  canBack = true;
  canForward = true;
  before: string[] = [];

  constructor(first: string, keep: number) {
    this.now = first;
  }

  put(value: string): void {
    this.before.push(this.now);
    this.now = value;
  }

  back(): void {
    const value = this.before.pop();
    if (value) this.now = value;
  }

  forward(): void {
    // Nothing yet.
  }
}
