import { expect, type Locator, type Page } from "@playwright/test";

/**
 * The drop zone's centred lines, which stand on half a pixel where a line is an odd number of pixels wide: the browser
 * rounds that either way by what it drew before, and the same page has two pictures. In a shot each starts on a whole pixel, rounded up.
 */
const CENTRED = ".drop-zone > :is(label, span)";

/**
 * A page or panel taller than the window, with nothing of the window drawn over it: a sticky bar keeps its own place in the
 * page (it takes the same room, so nothing moves), and Learn's phone bar is not drawn. A shot of the window itself, which
 * is where the bars are checked, is `expectWindow` when a date is masked in it, else a plain `toHaveScreenshot` without `fullPage`.
 */
const STYLE = `
  [data-shot-still] { position: relative !important; inset: auto !important; }
  .ln-tabs { visibility: hidden !important; }

/* The dots (learn/dots.tsx) never rest, and each machine's WebGL draws them in its own way: their place alone is kept. */
.dt-panel > canvas, .la-above, .dt-foot p { visibility: hidden !important; }
`;

/**
 * One day for every shot: each date in the marked places (`.ln-dated`, what a test masks, the footer's year) is written as
 * 26 December 2026, 10:30 am, in the form it has. A mask is as wide as the words under it, so without this each day, and
 * each night at twelve in India, drew another picture. Returns what puts the page's own words back.
 */
async function oneDay(page: Page, masked: readonly Locator[]): Promise<() => Promise<void>> {
  const write = (roots: Element[]) => {
    const held = ((window as unknown as { shotWords?: Map<Text, string> }).shotWords ??= new Map());
    for (const root of roots) {
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walk.nextNode() !== null) {
        const node = walk.currentNode as Text;
        if (held.has(node)) continue;
        const words = node.data
          .replace(/\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/g, "Saturday")
          .replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g, "Sat")
          .replace(/\b(January|February|March|April|June|July|August|September|October|November|December)\b/g, "December")
          .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b/g, "Dec")
          .replace(/\b20\d\d\b/g, "2026")
          .replace(/\b\d{1,2}:\d\d(\s?)(am|pm)\b/gi, "10:30$1am")
          .replace(/(?<![\d:.,])\d{1,2}(?![\d:.,]\d|\d)/g, "26");
        if (words === node.data) continue;
        held.set(node, node.data);
        node.data = words;
      }
    }
  };
  await page.locator(".ln-dated").evaluateAll(write);
  for (const place of masked) await place.evaluateAll(write);
  await oneYear(page);
  return () =>
    page.evaluate(() => {
      const from = window as unknown as { shotWords?: Map<Text, string> };
      for (const [node, words] of from.shotWords ?? []) node.data = words;
      delete from.shotWords;
    });
}

/** The year at the foot of a page, Learn's, its sign-in's or an outside page's, written as 2026: it turns on 1 January. */
export async function oneYear(page: Page): Promise<void> {
  await page.evaluate(() => {
    const held = ((window as unknown as { shotWords?: Map<Text, string> }).shotWords ??= new Map());
    for (const el of document.querySelectorAll("footer span, .la-foot span")) {
      const node = el.firstChild;
      if (!(node instanceof Text) || !/^© 20\d\d /.test(node.data) || node.data.startsWith("© 2026 ")) continue;
      held.set(node, node.data);
      node.data = node.data.replace(/20\d\d/, "2026");
    }
  });
}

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
  const ownWords = await oneDay(page, options.mask ?? []);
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
    await ownWords();
    await still(false);
    await sheet.evaluate((el) => (el as Element).remove());
  }
}

/** The window as it stands, bars and all, with the masked dates written as one day (`oneDay`). */
export async function expectWindow(page: Page, name: string, options: { readonly mask: Locator[] }): Promise<void> {
  const ownWords = await oneDay(page, options.mask);
  try {
    await expect(page).toHaveScreenshot(name, options);
  } finally {
    await ownWords();
  }
}

/** The console's sign-in and sign-up (console SignIn.tsx): the dots beside the form never rest, and the foot says this year. */
export async function stillSignIn(page: Page): Promise<void> {
  await page.addStyleTag({ content: ".signin-brand > canvas { visibility: hidden !important; }" });
  await page.locator(".signin-foot").evaluate((foot) => (foot.textContent = "© 2026 Parikshaa · Built for Indian institutions"));
}
