import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { ConsoleClient, StaffExperience, StoreItem, StoreItemDraft } from "../api.ts";
import { CoinStore, Companies, Experiences, StarterPacks, Stories } from "./CommunityAdmin.tsx";

/** Companies, experiences and the coin store in the console (ROADMAP §16), against a stub of its client. */

async function axeViolations(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false } } });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}

function show(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe("companies", () => {
  it("adds a company and reports the problems it asked on a day", async () => {
    const client = {
      companies: vi.fn(async () => [{ id: "c1", slug: "acme", name: "Acme", about: "", reports: [] }]),
      practiceProblems: vi.fn(async () => [
        { id: "p1", title: "Two sum", published: true },
        { id: "p2", title: "LRU cache", published: true },
      ]),
      saveCompany: vi.fn(async () => ({ id: "c2", slug: "globex", name: "Globex", about: "" })),
      reportProblems: vi.fn(async () => 2),
      deleteReport: vi.fn(async () => undefined),
    };
    const user = userEvent.setup();
    show(<Companies client={client as unknown as ConsoleClient} canWrite />);
    const form = await screen.findByRole("form", { name: "New company" });
    await user.type(within(form).getByLabelText("Company name"), "Globex");
    await user.click(within(form).getByRole("button", { name: "Add company" }));
    await waitFor(() => expect(client.saveCompany).toHaveBeenCalledWith(null, { name: "Globex", about: "" }));

    await user.click(await screen.findByRole("button", { name: "Reports" }));
    const reports = await screen.findByRole("form", { name: "Report problems" });
    await waitFor(() => expect(within(reports).getByRole("option", { name: "LRU cache" })).toBeTruthy());
    await user.selectOptions(within(reports).getByLabelText("Problems asked"), ["p1", "p2"]);
    const day = within(reports).getByLabelText("Asked on");
    await user.clear(day);
    await user.type(day, "2026-09-15");
    await user.click(within(reports).getByRole("button", { name: /Add 2 reports/ }));
    await waitFor(() => expect(client.reportProblems).toHaveBeenCalledWith("c1", ["p1", "p2"], "2026-09-15"));
  });

  it("puts a company under Global or India for Learn's company panel, kept as soon as it is picked", async () => {
    const client = {
      companies: vi.fn(async () => [
        { id: "c1", slug: "acme", name: "Acme", about: "Product company.", reports: [] },
        { id: "c2", slug: "tcs", name: "TCS", about: "", reports: [], region: "india" },
      ]),
      practiceProblems: vi.fn(async () => []),
      setCompanyRegion: vi.fn(async () => undefined),
    };
    const user = userEvent.setup();
    const { container } = show(<Companies client={client as unknown as ConsoleClient} canWrite />);
    const acme = (await screen.findByLabelText("Region of Acme")) as HTMLSelectElement;
    expect(acme.value).toBe("global");
    expect((screen.getByLabelText("Region of TCS") as HTMLSelectElement).value).toBe("india");
    await user.selectOptions(acme, "india");
    await waitFor(() => expect(client.setCompanyRegion).toHaveBeenCalledWith(expect.objectContaining({ id: "c1", name: "Acme", about: "Product company." }), "india"));
    expect(await axeViolations(container)).toEqual([]);
  });

  it("says when a region could not be saved, and shows the one kept", async () => {
    const client = {
      companies: vi.fn(async () => [{ id: "c1", slug: "acme", name: "Acme", about: "", reports: [] }]),
      practiceProblems: vi.fn(async () => []),
      setCompanyRegion: vi.fn(async () => {
        throw new Error("boom");
      }),
    };
    const user = userEvent.setup();
    show(<Companies client={client as unknown as ConsoleClient} canWrite />);
    const acme = (await screen.findByLabelText("Region of Acme")) as HTMLSelectElement;
    await user.selectOptions(acme, "india");
    expect(await screen.findByRole("alert")).toHaveTextContent("That region could not be saved");
    expect(acme.value).toBe("global");
  });

  it("shows the region in words to staff who may not change it", async () => {
    const client = { companies: vi.fn(async () => [{ id: "c2", slug: "tcs", name: "TCS", about: "", reports: [], region: "india" }]), practiceProblems: vi.fn(async () => []) };
    show(<Companies client={client as unknown as ConsoleClient} canWrite={false} />);
    expect(await screen.findByRole("cell", { name: "India" })).toBeTruthy();
    expect(screen.queryByLabelText("Region of TCS")).toBeNull();
  });

  it("offers no editing without the right to write", async () => {
    const client = { companies: vi.fn(async () => []), practiceProblems: vi.fn(async () => []) };
    show(<Companies client={client as unknown as ConsoleClient} canWrite={false} />);
    expect(await screen.findByText("No companies yet.")).toBeTruthy();
    expect(screen.queryByRole("form", { name: "New company" })).toBeNull();
  });
});

describe("experiences", () => {
  it("publishes one that is waiting", async () => {
    const waiting: StaffExperience = {
      id: "e1",
      learnerId: "l1",
      company: { slug: "acme", name: "Acme" },
      role: "SDE 1",
      interviewed: "2026-08",
      verdict: "offer",
      rounds: [{ kind: "DSA", asked: "Two sum", problemSlugs: ["two-sum"], problems: [{ slug: "two-sum", title: "Two Sum" }] }],
      tips: "",
      author: "Asha",
      status: "pending",
      votes: 0,
      at: "2026-09-01T00:00:00Z",
    };
    const client = { experiences: vi.fn(async () => [waiting]), decideExperience: vi.fn(async () => undefined) };
    const user = userEvent.setup();
    show(<Experiences client={client as unknown as ConsoleClient} canWrite />);
    const item = await screen.findByRole("article", { name: "Acme, SDE 1, by Asha" });
    expect(within(item).getByText("(Two Sum)")).toBeTruthy();
    await user.click(within(item).getByRole("button", { name: "Publish" }));
    await waitFor(() => expect(client.decideExperience).toHaveBeenCalledWith("e1", "published"));
    expect(client.experiences).toHaveBeenCalledWith("pending");
  });
});

describe("starter packs", () => {
  it("adds a pack once, and says so", async () => {
    let imported = false;
    const client = {
      starterPacks: vi.fn(async () => [
        { name: "dsa-starter", title: "DSA", description: "Patterns.", lessons: 0, problems: 40, imported: true },
        { name: "sql-starter", title: "SQL", description: "Queries that run.", lessons: 0, problems: 8, imported },
      ]),
      importStarterPack: vi.fn(async () => {
        imported = true;
        return { track: "sql-starter", lessons: 0, problems: 8 };
      }),
    };
    const user = userEvent.setup();
    show(<StarterPacks client={client as unknown as ConsoleClient} can={{ read: true, edit: "yes", publish: "yes" }} />);
    expect(await screen.findByText("(40 problems)")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Add DSA" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Add SQL" }));
    await waitFor(() => expect(client.importStarterPack).toHaveBeenCalledWith("sql-starter"));
    expect(await screen.findByText("Added 8 problems, and the track.")).toBeTruthy();
  });

  it("leaves adding one to whoever may publish: a pack is shown to learners at once (P06)", async () => {
    const client = {
      starterPacks: vi.fn(async () => [{ name: "sql-starter", title: "SQL", description: "Queries that run.", lessons: 0, problems: 8, imported: false }]),
      importStarterPack: vi.fn(),
    };
    show(<StarterPacks client={client as unknown as ConsoleClient} can={{ read: true, edit: "yes", publish: "no" }} />);
    expect(await screen.findByRole("button", { name: "Add SQL. Needs: Content reviewer or Owner" })).toBeDisabled();
  });
});

describe("the coin store", () => {
  it("adds an item, changes one, and puts them in order; what was bought is under Rewards", async () => {
    const items: StoreItem[] = [];
    const client = {
      storeItems: vi.fn(async () => [...items]),
      saveStoreItem: vi.fn(async (id: string | null, draft: StoreItemDraft) => {
        const saved = { ...draft, id: id ?? `i${items.length + 1}`, version: (draft.version ?? 0) + 1 };
        if (id === null) items.push(draft.kind === "coupon" ? { ...saved, translations: { "hi-Latn": { title: "Plus par 25% kam", line: "" } } } : saved);
        else items[items.findIndex((i) => i.id === id)] = saved;
        return saved;
      }),
      orderStoreItems: vi.fn(async (ids: readonly string[]) => void items.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))),
    };
    const user = userEvent.setup();
    show(<CoinStore client={client as unknown as ConsoleClient} canManage />);
    const form = await screen.findByRole("form", { name: "New item" });
    await user.type(within(form).getByLabelText("Item"), "Plus, a month");
    await user.selectOptions(within(form).getByLabelText("Kind"), "plus");
    await user.clear(within(form).getByLabelText("Days of Plus"));
    await user.type(within(form).getByLabelText("Days of Plus"), "30");
    await user.clear(within(form).getByLabelText("Price in coins"));
    await user.type(within(form).getByLabelText("Price in coins"), "2000");
    await user.click(within(form).getByRole("button", { name: "Add item" }));
    await waitFor(() =>
      expect(client.saveStoreItem).toHaveBeenCalledWith(null, {
        title: "Plus, a month",
        description: "",
        kind: "plus",
        plusDays: 30,
        couponPercent: 0,
        perMonth: null,
        priceCoins: 2000,
        stock: null,
        perLearner: 1,
        active: true,
        translations: {},
      }),
    );
    expect(await screen.findByText("(30 days of Plus)")).toBeTruthy();

    // A coupon, at most one a month.
    await user.type(within(form).getByLabelText("Item"), "25% off Plus");
    await user.selectOptions(within(form).getByLabelText("Kind"), "coupon");
    await user.clear(within(form).getByLabelText("Percent off"));
    await user.type(within(form).getByLabelText("Percent off"), "25");
    await user.type(within(form).getByLabelText(/A month/), "1");
    await user.click(within(form).getByRole("button", { name: "Add item" }));
    await waitFor(() => expect(client.saveStoreItem).toHaveBeenLastCalledWith(null, expect.objectContaining({ kind: "coupon", couponPercent: 25, perMonth: 1, plusDays: 0 })));
    expect(await screen.findByText("(25% off Plus, for the buyer alone)")).toBeTruthy();

    // The second again, at the version it was opened at: a Hinglish text stored before stays, though the form has no field for it. And it goes first.
    await user.click(screen.getByRole("button", { name: "Edit 25% off Plus" }));
    const edit = screen.getByRole("form", { name: "Edit 25% off Plus" });
    expect(within(edit).queryByLabelText(/Hinglish/)).toBeNull();
    await user.type(within(edit).getByLabelText("Description"), "For you alone");
    await user.click(within(edit).getByRole("button", { name: "Save item" }));
    await waitFor(() => expect(client.saveStoreItem).toHaveBeenLastCalledWith("i2", expect.objectContaining({ title: "25% off Plus", description: "For you alone", version: 1, translations: { "hi-Latn": { title: "Plus par 25% kam", line: "" } } })));
    expect(await screen.findByText("Item saved.")).toBeTruthy();
    expect(screen.getByRole("form", { name: "New item" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Move Plus, a month up" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Move 25% off Plus up" }));
    await waitFor(() => expect(client.orderStoreItems).toHaveBeenCalledWith(["i2", "i1"]));
    await waitFor(() => expect(screen.getByRole("button", { name: "Move 25% off Plus up" })).toBeDisabled());

    // No address, and no learner's email, is on this page.
    expect(screen.queryByRole("region", { name: "Store orders" })).toBeNull();
    expect(screen.getByText(/under Commerce, Rewards, Orders/)).toBeTruthy();
    expect(await axeViolations(document.body)).toEqual([]);
  });
});

describe("community v2", () => {
  const experience: StaffExperience = {
    id: "e1",
    learnerId: "l1",
    company: { slug: "acme", name: "Acme" },
    role: "SDE 1",
    interviewed: "2026-08",
    verdict: "offer",
    rounds: [{ kind: "DSA", asked: "Two sum.", problemSlugs: [] }],
    tips: "",
    author: "Asha",
    status: "held",
    votes: 0,
    at: "2026-09-01T00:00:00Z",
  };

  it("shows reported write-ups with their reasons, and keeps one", async () => {
    const client = {
      experiences: vi.fn(async () => []),
      flaggedExperiences: vi.fn(async () => [{ experience, flags: [{ reason: "fake", note: "Never came to campus", at: "2026-09-05T00:00:00Z" }, { reason: "wrong_company", note: "", at: "2026-09-05T00:00:00Z" }] }]),
      resolveFlags: vi.fn(async () => undefined),
    };
    const user = userEvent.setup();
    show(<Experiences client={client as unknown as ConsoleClient} canWrite />);
    const reported = await screen.findByRole("article", { name: "Reported: Acme, SDE 1, by Asha" });
    expect(reported.textContent).toContain("Looks made up — Never came to campus");
    expect(reported.textContent).toContain("About another company");
    expect(reported.textContent).toContain("Held");
    await user.click(within(reported).getByRole("button", { name: "Keep it" }));
    await waitFor(() => expect(client.resolveFlags).toHaveBeenCalledWith("e1", true));
  });

  it("publishes a success story", async () => {
    const client = {
      stories: vi.fn(async () => [
        { id: "s1", learnerId: "l1", company: "Acme", role: "SDE 1", story: "A hundred problems and the plan.", authorName: "Asha", status: "pending", createdAt: "2026-09-01T00:00:00Z", publishedAt: null },
      ]),
      decideStory: vi.fn(async () => undefined),
    };
    const user = userEvent.setup();
    show(<Stories client={client as unknown as ConsoleClient} canWrite />);
    const story = await screen.findByRole("article", { name: "Acme, SDE 1, by Asha" });
    await user.click(within(story).getByRole("button", { name: "Publish" }));
    await waitFor(() => expect(client.decideStory).toHaveBeenCalledWith("s1", "published"));
    expect(client.stories).toHaveBeenCalledWith("pending");
  });

  it("uploads a company's logo as base64, and refuses one too big before sending it", async () => {
    const client = {
      companies: vi.fn(async () => [{ id: "c1", slug: "acme", name: "Acme", about: "", reports: [] }]),
      practiceProblems: vi.fn(async () => []),
      setCompanyLogo: vi.fn(async () => undefined),
    };
    const user = userEvent.setup();
    show(<Companies client={client as unknown as ConsoleClient} canWrite />);
    const input = await screen.findByLabelText("Logo for Acme");
    await user.upload(input, new File([new Uint8Array(101 * 1024)], "big.png", { type: "image/png" }));
    expect(await screen.findByText("A logo is at most 100 KB")).toBeTruthy();
    expect(client.setCompanyLogo).not.toHaveBeenCalled();
    await user.upload(input, new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47])], "logo.png", { type: "image/png" }));
    await waitFor(() => expect(client.setCompanyLogo).toHaveBeenCalledWith("c1", { mime: "image/png", data: "iVBORw==" }));
    expect(await screen.findByText("Logo saved.")).toBeTruthy();
  });
});
