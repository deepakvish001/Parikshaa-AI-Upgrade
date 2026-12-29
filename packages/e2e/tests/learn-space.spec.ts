import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { publishStories, seedLearnSpace } from "./learn-space-seed.js";

/**
 * Lane D's screens (TP4) on the real API, opened as staff open them: a list made and filled, a smart list, a company's
 * window, a write-up written, sent and read by others, my posts, and the profile opened to anyone and closed again;
 * axe finds nothing serious or critical, dark on a laptop and on paper on phones, and no page scrolls sideways.
 */
const unique = () => Math.random().toString(36).slice(2, 8);

async function clean(page: Page) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), page.url()).toEqual([]);
  // The page never scrolls sideways; when it does, what sticks out is named.
  const out = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth <= width) return [];
    return [...document.querySelectorAll("body *")].filter((el) => el.getBoundingClientRect().right > width + 1).map((el) => `${el.tagName.toLowerCase()}.${el.getAttribute("class") ?? ""}`).slice(0, 5);
  });
  expect(out, `${page.url()} scrolls sideways`).toEqual([]);
}

async function seeded(page: Page, request: Parameters<typeof seedLearnSpace>[0], theme: "dark" | "light") {
  const site = `space-${unique()}`;
  const day = await seedLearnSpace(request, { org: `e2e-space-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` } });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day, at: (path: string) => `/practice/${site}${path}?learn_v2=1` };
}

test("lists, a company, a write-up and the profile on a laptop", async ({ page, request, browser }) => {
  test.setTimeout(120_000);
  const { site, day, at } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });
  const code = day.code!;
  // One person's on every site there is: another run may hold the last one.
  const username = `asha-${unique()}`;

  // A list of one's own, made empty and filled from the site's code problems.
  await page.goto(at("/lists"));
  await expect(page.getByRole("list", { name: "Your lists" }).getByRole("link", { name: /Bookmarks/ })).toBeVisible();
  await clean(page);
  await page.getByRole("button", { name: "New list" }).click();
  await page.getByRole("dialog").getByRole("textbox", { name: "Name" }).fill("Infosys round");
  await page.getByRole("dialog").getByRole("button", { name: "Make the list" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Infosys round" })).toBeVisible();
  await page.getByRole("button", { name: "Add problems" }).click();
  await page.getByRole("dialog").getByRole("searchbox").fill(code.title);
  // The list narrows a moment after the last key: pressed before that, a row moves away from under the press.
  await expect(page.getByRole("dialog").getByRole("list", { name: "Problems found" }).getByRole("listitem")).toHaveCount(1);
  await page.getByRole("dialog").getByRole("button", { name: `Add ${code.title}` }).click();
  await expect(page.getByRole("dialog").getByText("In the list")).toBeVisible();
  await clean(page);
  await page.getByRole("dialog").getByRole("button", { name: "Done" }).click();
  await expect(page.getByRole("table", { name: "Infosys round" }).getByRole("link", { name: code.title })).toBeVisible();
  await clean(page);

  // A smart list: what it holds is said before it is kept.
  await page.getByRole("link", { name: "All lists" }).click();
  await page.getByRole("button", { name: "Smart list" }).click();
  const smart = page.getByRole("dialog", { name: "New smart list" });
  await smart.getByLabel("Problems that are").selectOption("unsolved");
  await expect(smart.getByRole("status")).toContainText(code.title);
  await smart.getByRole("textbox", { name: "Name" }).fill("Still to do");
  await clean(page);
  await smart.getByRole("button", { name: "Make the list" }).click();
  await expect(page.getByRole("table", { name: "Still to do" }).getByRole("link", { name: code.title })).toBeVisible();

  // A company: its window, and what people wrote about it.
  await page.goto(at("/companies"));
  await page.getByRole("list", { name: "Companies" }).getByRole("link", { name: /Infosys/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Infosys" })).toBeVisible();
  await page.getByRole("radio", { name: /30 days/ }).click();
  await expect(page.getByRole("table", { name: "What Infosys was reported asking" }).getByRole("row")).toHaveCount(4);
  await clean(page);
  // The quiz questions it was reported asking are not among them. What is shown is kept as a list.
  await expect(page.getByRole("status").filter({ hasText: "/ 3 solved" })).toBeVisible();
  await page.getByRole("button", { name: "Save as a list" }).click();
  await expect(page.getByRole("table", { name: "Infosys", exact: true }).getByRole("row")).toHaveCount(4);
  await page.goto(at("/companies/infosys"));
  await page.getByRole("link", { name: "See all" }).click();
  await expect(page.getByRole("combobox", { name: "Company" })).toHaveValue("infosys");
  await page.getByRole("link", { name: /Infosys, Systems engineer/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Online test" })).toBeVisible();
  await clean(page);
  await page.getByRole("button", { name: "Helpful" }).click();
  await expect(page.getByRole("button", { name: "Helpful, 1" })).toHaveAttribute("aria-pressed", "true");

  // One's own write-up: kept as a draft across a reload, sent without a name, and read by others once published.
  await page.goto(at("/experiences/new"));
  await page.getByRole("combobox", { name: "Company" }).selectOption({ label: "Infosys" });
  await page.getByRole("textbox", { name: "Role" }).fill("Backend intern");
  await page.getByLabel("Month of the interview").fill("2026-08");
  await page.getByRole("combobox", { name: "Kind of round" }).selectOption("Coding");
  await page.getByRole("textbox", { name: "What was asked" }).fill("Reverse a linked list, then in groups of k.");
  await expect(page.getByText("Draft kept")).toBeVisible();
  // Left within the app before the last words were kept, and come back to; then across a reload.
  await page.getByRole("textbox", { name: "Role" }).fill("Backend intern, Pune");
  await page.getByRole("link", { name: "All write-ups" }).click();
  await page.getByRole("link", { name: "Write about yours" }).click();
  await expect(page.getByRole("textbox", { name: "Role" })).toHaveValue("Backend intern, Pune");
  await page.getByRole("textbox", { name: "Role" }).fill("Backend intern");
  await expect(page.getByText("Draft kept")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Role" })).toHaveValue("Backend intern");
  await clean(page);
  await page.getByRole("button", { name: "Send to our team" }).click();
  await expect(page.getByText("Only you see it until then.", { exact: false })).toBeVisible();
  await publishStories(day.org);

  await page.goto(at("/posts"));
  await expect(page.getByRole("tab", { name: "Write-ups, 2" })).toBeVisible();
  await clean(page);

  // The profile: private, a project added, opened to anyone with its address, closed again.
  await page.goto(at("/profile"));
  await expect(page.getByRole("img", { name: /in the last year/ })).toBeVisible();
  await page.getByRole("button", { name: "Add a project" }).click();
  const project = page.getByRole("dialog", { name: "Projects" });
  await project.getByRole("textbox", { name: "Name" }).fill("Bus tracker");
  await clean(page);
  await project.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("region", { name: "Projects" })).toContainText("Bus tracker");
  await clean(page);
  await page.getByRole("button", { name: "Share" }).click();
  const share = page.getByRole("dialog", { name: "Share your profile" });
  await share.getByRole("textbox").fill(username);
  await share.getByRole("checkbox", { name: "By topic" }).uncheck();
  await share.getByRole("checkbox", { name: "I am 18 or older" }).check();
  await clean(page);
  await share.getByRole("button", { name: "Open to others" }).click();
  await expect(page.getByText("Anyone with its address can open your profile", { exact: false })).toBeVisible();

  const visitor = await (await browser.newContext()).newPage();
  await visitor.goto(new URL(`/practice/${site}/profile/${username}?learn_v2=1`, page.url()).href);
  await expect(visitor.getByRole("heading", { level: 1, name: "Asha Verma" })).toBeVisible();
  await expect(visitor.getByRole("region", { name: "Projects" })).toContainText("Bus tracker");
  await expect(visitor.getByRole("region", { name: "By topic" })).toHaveCount(0);
  await clean(visitor);
  await page.getByRole("button", { name: "Sharing" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Close to others" }).click();
  await expect(page.getByText("Only you can see this page", { exact: false })).toBeVisible();
  await visitor.reload();
  await expect(visitor.getByRole("heading", { name: "No such profile" })).toBeVisible();
  await visitor.context().close();
});

for (const width of [390, 320] as const) {
  test(`every page fits a phone ${width} px wide, on paper`, async ({ page, request }) => {
    test.setTimeout(120_000);
    const { day, at } = await seeded(page, request, "light");
    await page.setViewportSize({ width, height: 844 });
    for (const [path, ready] of [
      ["/aaj", page.getByRole("region", { name: "Interview experiences" })],
      ["/lists", page.getByRole("list", { name: "Your lists" })],
      ["/companies", page.getByRole("list", { name: "Companies" })],
      ["/companies/infosys", page.getByRole("table")],
      ["/experiences", page.getByRole("list", { name: "Write-ups" })],
      ["/experiences/new", page.getByRole("textbox", { name: "Role" })],
      [`/experiences/${day.story}`, page.getByRole("heading", { level: 2, name: "HR" })],
      ["/posts", page.getByRole("tab", { name: /^All/ })],
      ["/profile", page.getByRole("button", { name: "Edit", exact: true })],
      ["/notes", page.getByRole("article", { name: day.mine!.note.title })],
    ] as const) {
      await page.goto(at(path));
      await expect(ready.first(), path).toBeVisible();
      await clean(page);
    }
  });
}
