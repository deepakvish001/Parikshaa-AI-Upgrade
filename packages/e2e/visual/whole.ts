import { expect, type Locator, type Page } from "@playwright/test";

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
  const sheet = await page.addStyleTag({ content: STYLE });
  await still(true);
  try {
    if ("goto" in target) await expect(target).toHaveScreenshot(name, { ...options, fullPage: true });
    else await expect(target).toHaveScreenshot(name, options);
  } finally {
    await still(false);
    await sheet.evaluate((el) => (el as Element).remove());
  }
}
