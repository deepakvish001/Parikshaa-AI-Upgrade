/** Something that changes step by step, and can go back and forward again. */
export interface Trail<T> {
  readonly now: T;
  readonly canBack: boolean;
  readonly canForward: boolean;
  put(value: T): void;
  back(): void;
  forward(): void;
}
