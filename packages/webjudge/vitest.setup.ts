import { spawnSync } from "node:child_process";
import { chromiumPath } from "./src/browser.js";

/**
 * Chromium once, alone, before any test: the first start on a machine reads some hundreds of megabytes from its disk.
 * Three test files that each start one in the same second waited past the 20 seconds a judge gives its browser.
 */
export default function warm(): void {
  let path: string;
  try {
    path = chromiumPath();
  } catch {
    return; // The tests skip themselves, or say so where they may not.
  }
  const { status, error, stderr } = spawnSync(path, ["--headless", "--no-sandbox", "--disable-gpu", "--dump-dom", "about:blank"], { timeout: 120_000, encoding: "utf8" });
  if (status !== 0) console.warn(`Chromium did not start alone: ${error?.message ?? stderr.slice(-300)}`);
}
