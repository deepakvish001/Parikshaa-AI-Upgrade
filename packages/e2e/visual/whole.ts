import { expect, type Locator, type Page } from "@playwright/test";

/**
 * The drop zone's centred lines, which stand on half a pixel where a line is an odd number of pixels wide: the browser
 * rounds that either way by what it drew before, and the same page has two pictures. In a shot each starts on a whole pixel, rounded up.
 */
const CENTRED = ".drop-zone > :is(label, span)";

/**
 * A page or panel taller than the window, with nothing of the window drawn over it: a sticky bar keeps its own place in the
 * page (it takes the same room, so nothing moves), and Learn's phone bar is not drawn. A shot of the window itself, which
 * is where the bars are checked, is a plain `toHaveScreenshot` without `fullPage`.
 */
const STYLE = `
  [data-shot-still] { position: relative !important; inset: auto !important; }
  .ln-tabs { visibility: hidden !important; }
`;

export async function expectWhole(target: Page | Locator, name: string, options: { readonly mask?: Locator[] } = {}): Promise<void> {
  const page = "goto" in target ? target : target.page();
  const still = (on: boolean) =>
    page.evaluate((mark) => {
      for (const el of document.querySelectorAll<HTMLElement>("body *")) {
        if (!mark) delete el.dataset["shotStill"];
        else if (getComputedStyle(el).position === "sticky") el.dataset["shotStill"] = "";
      }
    }, on);
  // A picture further down loads only when it is near the window, which a shot of the whole page never scrolls to.
  await page.evaluate(async () => {
    const late = [...document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')];
    for (const img of late) img.loading = "eager";
    await Promise.all(late.map((img) => (img.complete ? undefined : new Promise((done) => (img.onload = img.onerror = done)))));
  });
  // From the top: a bar that stuck to a scrolled window was at times still drawn where it had stuck. The pointer goes too,
  // or it would stand on whatever comes under it.
  if ("goto" in target && (await page.evaluate(() => window.scrollY > 0 && (window.scrollTo({ top: 0, behavior: "instant" }), true)))) await page.mouse.move(0, 0);
  const sheet = await page.addStyleTag({ content: STYLE });
  await still(true);
  const lines = page.locator(CENTRED);
  await lines.evaluateAll((all) => {
    for (const el of all as HTMLElement[]) {
      const { left } = el.getBoundingClientRect();
      el.style.position = "relative";
      el.style.left = `${Math.round(left) - left}px`;
    }
  });
  try {
    if ("goto" in target) await expect(target).toHaveScreenshot(name, { ...options, fullPage: true });
    else await expect(target).toHaveScreenshot(name, options);
  } finally {
    await lines.evaluateAll((all) => (all as HTMLElement[]).forEach((el) => el.removeAttribute("style")));
    await still(false);
    await sheet.evaluate((el) => (el as Element).remove());
  }
}
