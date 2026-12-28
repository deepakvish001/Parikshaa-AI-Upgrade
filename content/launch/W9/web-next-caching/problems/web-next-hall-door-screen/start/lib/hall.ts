const shared = globalThis as typeof globalThis & { hallReads?: { camp: number }; hallFree?: number; hallHold?: Promise<void> };
const reads = (shared.hallReads ??= { camp: 0 });
shared.hallFree ??= 6;

/** The camp of the day. It is entered once and then stays as it is. */
export async function readCamp(): Promise<{ town: string; hall: string }> {
  reads.camp += 1;
  await new Promise((resolve) => setTimeout(resolve, 20));
  return { town: "Nashik", hall: "Town Hall, Gangapur Road" };
}

/** Somebody walks through the hall and counts. That takes a while. */
export async function countBeds(): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  await shared.hallHold;
  return shared.hallFree!;
}

/** For /api/meanwhile: nobody comes back from counting until the function it gives is called. */
export function holdTheCount(): () => void {
  let letGo = () => {};
  shared.hallHold = new Promise((resolve) => (letGo = resolve));
  return letGo;
}

export function takeBed(): number {
  shared.hallFree! -= 1;
  return shared.hallFree!;
}

export function countReads() {
  return reads;
}
