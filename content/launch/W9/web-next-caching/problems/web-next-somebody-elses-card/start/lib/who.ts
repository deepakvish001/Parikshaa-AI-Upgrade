let key = "";

export function enter(theirKey: string): void {
  key = theirKey;
}

export function whoIsHere(): string {
  return key;
}
