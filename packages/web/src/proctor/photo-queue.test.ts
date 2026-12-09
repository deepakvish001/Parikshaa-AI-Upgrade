import { describe, expect, it } from "vitest";
import { photoQueue, PHOTO_QUEUE_SIZE } from "./photo-queue.ts";

/** §6.7: photos taken offline wait in memory, the newest five, and go oldest first when the network is back. */

describe("photos waiting for the network", () => {
  it("keeps the newest five while sends fail, and sends them in order once one works", async () => {
    const delivered: number[] = [];
    let online = false;
    const queue = photoQueue<number>(async (n) => {
      if (!online) throw new Error("offline");
      delivered.push(n);
    });
    for (let n = 1; n <= 8; n++) await queue.send(n);
    expect(queue.waiting).toBe(PHOTO_QUEUE_SIZE);
    expect(delivered).toEqual([]);
    online = true;
    await queue.retry();
    expect(delivered).toEqual([4, 5, 6, 7, 8]);
    expect(queue.waiting).toBe(0);
    await queue.send(9);
    expect(delivered).toEqual([4, 5, 6, 7, 8, 9]);
  });

  it("does not lose or repeat a photo sent while another is on its way", async () => {
    const delivered: number[] = [];
    let release: (() => void) | null = null;
    const queue = photoQueue<number>(async (n) => {
      if (n === 1) await new Promise<void>((r) => (release = r));
      delivered.push(n);
    }, 2);
    const first = queue.send(1);
    while (release === null) await Promise.resolve();
    const rest = [queue.send(2), queue.send(3), queue.send(4)];
    (release as () => void)();
    await Promise.all([first, ...rest]);
    expect(delivered).toEqual([1, 3, 4]);
  });

  it("drops a photo the server refuses, and sends the next", async () => {
    const delivered: number[] = [];
    const refused: unknown[] = [];
    const tooLarge = Object.assign(new Error("too_large (413)"), { status: 413 });
    const queue = photoQueue<number>(
      async (n) => {
        if (n === 2) throw tooLarge;
        delivered.push(n);
      },
      PHOTO_QUEUE_SIZE,
      (error) => refused.push(error),
    );
    for (let n = 1; n <= 3; n++) await queue.send(n);
    expect(delivered).toEqual([1, 3]);
    expect(queue.waiting).toBe(0);
    expect(refused).toEqual([tooLarge]);
  });
});
