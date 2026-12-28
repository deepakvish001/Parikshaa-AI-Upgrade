interface Room {
  olderAsked: number;
  failures: number;
  open: Promise<void> | null;
  release: () => void;
}

// For trying the page: how often older reports were asked for, and whether the answer fails or waits.
const shared = globalThis as typeof globalThis & { nadipurWireRoom?: Room };
const room = (shared.nadipurWireRoom ??= { olderAsked: 0, failures: 0, open: null, release: () => {} });

export const olderAsked = () => room.olderAsked;

/** The next `times` requests for older reports fail. */
export function failNext(times: number) {
  room.failures = times;
}

/** While held, requests for older reports wait for their answer. */
export function hold(on: boolean) {
  room.release();
  room.open = on ? new Promise((open) => (room.release = open)) : null;
}

/** As after a new start: nothing asked, nothing held, nothing fails. */
export function resetRoom() {
  hold(false);
  room.olderAsked = 0;
  room.failures = 0;
}

/** Each request for older reports passes here. Gives false when it is to fail. */
export async function passOlder(): Promise<boolean> {
  room.olderAsked += 1;
  await new Promise((done) => setTimeout(done, 50));
  await room.open;
  if (room.failures === 0) return true;
  room.failures -= 1;
  return false;
}
