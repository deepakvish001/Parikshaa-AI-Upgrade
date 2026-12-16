import { fileURLToPath } from "node:url";
import { expect, type Page } from "@playwright/test";

/**
 * What the proctored contest's browser specs share (docs/learn/CONTEST.md §8.2 C6): Chromium's fake camera and
 * microphone, the camera showing a face (fixtures/face.y4m: one frame, 320×240, drawn for these tests from
 * fixtures/face.svg, so ours to give away: CC0), and a stand-in for sharing the screen, which a headless browser has
 * none of.
 */

/** Where Chromium is, when it is not where this Playwright would download it (a machine with its own browsers). */
const executablePath = process.env["E2E_CHROME"] || undefined;

/** For a contest spec that needs no fake devices: only Chromium itself, where E2E_CHROME says it is. */
export const contestBrowser = executablePath === undefined ? {} : { launchOptions: { executablePath } };

export const FACE_FIXTURE = fileURLToPath(new URL("../fixtures/face.y4m", import.meta.url));

/** Launch options for a contest spec: fake devices that need no prompt, the camera showing the face. */
export const contestLaunch = {
  launchOptions: {
    args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", `--use-file-for-fake-video-capture=${FACE_FIXTURE}`],
    ...(executablePath === undefined ? {} : { executablePath }),
  },
  permissions: ["camera", "microphone"],
};

/**
 * Sharing the whole screen, as a headless browser cannot: `getDisplayMedia` answers with a canvas's stream that says
 * it is a monitor (`displaySurface: "monitor"`, as Chrome says of "Entire screen"), drawing the time once a second so
 * its pictures differ. `window.__stopShare()` ends it as the browser's own "Stop sharing" would.
 */
export async function fakeScreenShare(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const devices = navigator.mediaDevices;
    if (devices === undefined) return;
    const tracks: MediaStreamTrack[] = [];
    devices.getDisplayMedia = async () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext("2d")!;
      const draw = () => {
        ctx.fillStyle = "#1b2430";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#e8edf2";
        ctx.font = "36px sans-serif";
        ctx.fillText(`The whole screen, ${new Date().toISOString()}`, 40, 90);
      };
      draw();
      setInterval(draw, 1000);
      const stream = canvas.captureStream(1);
      const track = stream.getVideoTracks()[0]!;
      const settings = track.getSettings.bind(track);
      track.getSettings = () => ({ ...settings(), displaySurface: "monitor" }) as MediaTrackSettings;
      tracks.push(track);
      return stream;
    };
    (window as unknown as { __stopShare: () => void }).__stopShare = () => {
      for (const t of tracks) {
        t.stop();
        t.dispatchEvent(new Event("ended"));
      }
    };
  });
}

/** Type into the contest's code editor (CodeMirror), replacing what is there. */
export async function writeCode(page: Page, letter: string, source: string): Promise<void> {
  const editor = page.getByRole("textbox", { name: `Code for problem ${letter}` });
  await expect(editor).toBeVisible();
  await editor.click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.press("Delete");
  await page.keyboard.insertText(source);
}

/**
 * The lobby's first steps in the page (§3.1 L5-L6): the contest's own notice (its screen pictures said) agreed to by
 * its hash, every device turned on, and the identity photos taken from the camera; the attempt is made on the way.
 */
export async function consentDevicesIdentity(page: Page): Promise<void> {
  await expect(page.getByRole("heading", { name: "What is collected, and your consent" })).toBeVisible();
  await expect(page.locator(".ct-notice-card")).toContainText(/screen/i);
  await page.getByLabel("I have read the notice, and I agree to what it says is collected during this contest.").check();
  await page.getByRole("button", { name: "I agree" }).click();
  await expect(page.getByRole("heading", { name: "Turn on your devices" })).toBeVisible();
  for (const row of await page.locator(".ct-sys li, .ct-sys-row").all()) {
    const on = row.getByRole("button", { name: "Turn on" });
    if (await on.isVisible()) await on.click();
  }
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("heading", { name: "Who you are", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Take my photo" }).click();
  await page.getByRole("button", { name: "Use this photo" }).click();
  await page.getByRole("button", { name: "Take a photo of my ID" }).click();
  await page.getByRole("button", { name: "Send and start answering" }).click();
}
