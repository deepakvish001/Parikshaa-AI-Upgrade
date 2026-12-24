import type { PGlite } from "@electric-sql/pglite";
import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, orgId, type LearnConfig, type PublicPage } from "@parikshaa/core";
import { LearnPublicStore, LearnSettingsStore, LedgerStore, pgliteExecutor, PracticeStore, type SqlExecutor } from "@parikshaa/store";
import { LANDING_BY, setLanding, type LandingDeps } from "./learn-landing.js";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { LearnSettings } from "./learn-settings.js";
import { freshDatabase } from "./testing/harness.js";

/** The operator's landing command, as `parikshaa_app` (row-level security live): what it writes, and what it never writes over. */

const A = orgId("org-a");
const starter = DEFAULT_PAGES.landing;
const staffWords: PublicPage = { ...starter, seo: { ...starter.seo, title: { en: "Ours, by hand" } } };
let db: PGlite;
let sql: SqlExecutor;
let pages: LearnPublicStore;
let settings: LearnSettings;
let deps: LandingDeps;

beforeEach(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'); INSERT INTO practice_sites (org_id, slug, title, open) VALUES ('org-a', 'demo', 'Demo', true);`);
  await db.exec(`SET ROLE parikshaa_app`);
  pages = new LearnPublicStore(sql);
  settings = new LearnSettings({ store: new LearnSettingsStore(sql) });
  deps = { practice: new PracticeStore(sql), pages, settings, ledger: new LedgerStore(sql) };
});
afterEach(async () => {
  await db.close();
});

const run = (on = true, dryRun = false, more: { readonly starter?: PublicPage } = {}, with_: Partial<LandingDeps> = {}) => setLanding({ ...deps, ...with_ }, { site: "demo", on, dryRun, ...more });
const config = async (): Promise<LearnConfig> => (await settings.view(A)).config;
const audited = async () =>
  (await sql.transaction((tx) => tx.query<{ action: string; actor_kind: string }>(`SELECT action, actor_kind FROM audit_log WHERE org_id = 'org-a' ORDER BY at, ctid`), { "parikshaa.org_id": "org-a", "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" })).map((r) => r.action);

describe("the landing command", () => {
  it("says what it would do on a dry run, and writes nothing", async () => {
    expect(await run(true, true)).toEqual({ kind: "on", text: "published", switched: true, dryRun: true, siteOpen: true });
    expect(await pages.page(A, "landing")).toBeNull();
    expect((await settings.view(A)).version).toBe(0);
    expect(await audited()).toEqual([]);
  });

  it("saves, publishes and turns on that switch alone, once, with its entries in the audit log", async () => {
    await settings.save(A, { ...DEFAULT_LEARN_CONFIG, freezesPerMonth: 5 }, 0, "Ravi");
    expect(await run()).toMatchObject({ text: "published", switched: true });
    expect(await pages.livePage(A, "landing")).toMatchObject({ page: starter });
    expect(await config()).toEqual({ ...DEFAULT_LEARN_CONFIG, freezesPerMonth: 5, features: { ...DEFAULT_LEARN_CONFIG.features, landing: true } });
    const done = ["learn.public_page_saved", "learn.public_page_published", "learn.settings_saved"];
    expect(await audited()).toEqual(done);
    expect(await run()).toMatchObject({ text: "already", switched: false });
    expect(await audited()).toEqual(done);
    expect((await pages.page(A, "landing"))!.version).toBe(1);
  });

  it("is undone by the switch, and the words stay", async () => {
    await run();
    expect(await run(false, true)).toEqual({ kind: "off", switched: true, dryRun: true });
    expect((await config()).features.landing).toBe(true);
    expect(await run(false)).toEqual({ kind: "off", switched: true, dryRun: false });
    expect((await config()).features.landing).toBe(false);
    expect((await pages.page(A, "landing"))!.live).toEqual(starter);
    expect(await run(false)).toMatchObject({ switched: false });
  });

  it("leaves staff's words alone, a draft or published, and shows only what they published", async () => {
    await pages.savePage(A, "landing", staffWords, 0, "Ravi");
    expect(await run()).toMatchObject({ text: "staff_draft", switched: false });
    expect(await pages.page(A, "landing")).toMatchObject({ draft: staffWords, live: null, version: 1 });
    expect((await config()).features.landing).toBe(false);
    await pages.setPageLive(A, "landing", true, 1, "Ravi", new Date());
    expect(await run()).toMatchObject({ text: "staff_published", switched: true });
    expect((await pages.page(A, "landing"))!.live).toEqual(staffWords);
    // A draft staff write over the command's own page is theirs too, and what is up stays up.
    const mine = { ...staffWords, seo: { ...staffWords.seo, title: { en: "Newer" } } };
    await pages.savePage(A, "landing", mine, 1, "Mina");
    expect(await run()).toMatchObject({ text: "staff_published", switched: false });
    expect(await pages.page(A, "landing")).toMatchObject({ draft: mine, live: staffWords });
  });

  it("tells a staff draft over its own page from a page of staff's that is up", async () => {
    await run();
    await pages.savePage(A, "landing", staffWords, 1, "Ravi");
    await run(false);
    expect(await run()).toMatchObject({ text: "staff_draft_over_starter", switched: true });
    expect(await pages.page(A, "landing")).toMatchObject({ draft: staffWords, live: starter, updatedBy: "Ravi" });
  });

  it("takes the starter staff only saved as it was, and puts a newer starter over its own older one", async () => {
    await pages.savePage(A, "landing", starter, 0, "Ravi");
    expect(await run()).toMatchObject({ text: "published" });
    await run(true, false, { starter: staffWords });
    // Staff had saved the older words, and nobody can tell they did not mean them: left alone.
    expect((await pages.page(A, "landing"))!.live).toEqual(starter);
    await db.exec(`RESET ROLE; DELETE FROM learn_public_pages; SET ROLE parikshaa_app`);
    await run();
    expect((await pages.page(A, "landing"))!.updatedBy).toBe(LANDING_BY);
    expect(await run(true, false, { starter: staffWords })).toMatchObject({ text: "published" });
    expect((await pages.page(A, "landing"))!.live).toEqual(staffWords);
  });

  it("loses to a staff edit made while it runs, at each step", async () => {
    // Staff's first save lands between its read and its save.
    const beforeSave: LandingDeps["pages"] = {
      page: (...a) => pages.page(...a),
      setPageLive: (...a) => pages.setPageLive(...a),
      savePage: async (...a) => {
        if ((await pages.page(A, "landing")) === null) await pages.savePage(A, "landing", staffWords, 0, "Ravi");
        return pages.savePage(...a);
      },
    };
    expect(await run(true, false, {}, { pages: beforeSave })).toMatchObject({ text: "staff_draft", switched: false });
    expect(await pages.page(A, "landing")).toMatchObject({ draft: staffWords, live: null, updatedBy: "Ravi" });

    // Staff save over the starter between its save and its publish.
    await db.exec(`RESET ROLE; DELETE FROM learn_public_pages; SET ROLE parikshaa_app`);
    const beforePublish: LandingDeps["pages"] = {
      page: (...a) => pages.page(...a),
      savePage: (...a) => pages.savePage(...a),
      setPageLive: async (...a) => {
        if ((await pages.page(A, "landing"))!.version === 1) await pages.savePage(A, "landing", staffWords, 1, "Ravi");
        return pages.setPageLive(...a);
      },
    };
    expect(await run(true, false, {}, { pages: beforePublish })).toMatchObject({ text: "staff_draft", switched: false });
    expect(await pages.page(A, "landing")).toMatchObject({ draft: staffWords, live: null, version: 2 });
  });

  it("keeps another setting staff save while it turns the switch", async () => {
    await run(true, true);
    let once = true;
    const racing: LandingDeps["settings"] = {
      view: (...a) => settings.view(...a),
      save: async (...a) => {
        if (once) {
          once = false;
          await settings.save(A, { ...DEFAULT_LEARN_CONFIG, freezesPerMonth: 9 }, 0, "Ravi");
        }
        return settings.save(...a);
      },
    };
    expect(await run(true, false, {}, { settings: racing })).toMatchObject({ switched: true });
    expect(await config()).toMatchObject({ freezesPerMonth: 9, features: { landing: true } });
  });

  it("refuses a site that is not there, one without courses, and a starter that is not filled in", async () => {
    expect(await setLanding(deps, { site: "nope", on: true, dryRun: false })).toEqual({ kind: "no_site" });
    expect(await run(true, false, { starter: { ...starter, seo: { ...starter.seo, title: { en: "[to fill]" } } } })).toMatchObject({ kind: "refused" });
    await settings.save(A, { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "courses" ? { ...s, state: "off" } : s)) }, 0, "Ravi");
    expect(await run()).toMatchObject({ kind: "refused", why: expect.stringContaining("Courses is not on") });
    expect(await pages.page(A, "landing")).toBeNull();
    // Published and then Courses went off: the page would not show, so the switch is not touched either.
    await settings.save(A, DEFAULT_LEARN_CONFIG, 1, "Ravi");
    await run();
    await settings.save(A, { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "courses" ? { ...s, state: "off" } : s)) }, 3, "Ravi");
    expect(await run()).toMatchObject({ kind: "refused" });
    expect((await config()).features.landing).toBe(false);
  });
});
