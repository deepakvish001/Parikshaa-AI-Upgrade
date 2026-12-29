import { tabDevice, type TabDevice } from "../proctor/device.ts";

let device: Promise<TabDevice> | null = null;

/**
 * This tab's id for a job's test: the same at the door, which sends it as `deviceId` when it opens the test, and on every
 * request of the test after (proctor/device.ts). One for the page: a second asker here would hear the first say "mine".
 */
export const testDevice = (): Promise<TabDevice> => (device ??= tabDevice("hire-test"));

/** For tests: the next asker is a new page. */
export const forgetTestDevice = (): void => {
  void device?.then((d) => d.close());
  device = null;
};
