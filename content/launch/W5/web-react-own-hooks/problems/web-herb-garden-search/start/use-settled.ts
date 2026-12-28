/** Gives `value` once it has stood unchanged for `ms` milliseconds. */
export function useSettled<T>(value: T, ms: number): T {
  // Your code: for now each new value goes through at once.
  return value;
}
