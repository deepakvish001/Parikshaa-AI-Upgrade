import type Anthropic from "@anthropic-ai/sdk";
import { pgliteExecutor } from "@parikshaa/store";
import { describe, expect, it } from "vitest";
import type { EmailMessage } from "./delivery.js";
import {
  LOOKS,
  databaseCheck,
  diskCheck,
  judgeCheck,
  judgeQueueCheck,
  messagesCheck,
  opsAlertsFromEnv,
  OpsWatch,
  RequestMeter,
  requestsCheck,
  siteCheck,
  storageCheck,
  type OpsCheck,
} from "./ops-watch.js";
import { freshDatabase, wire } from "./testing/harness.js";

const MINUTE = 60_000;

/** A watch over checks the test sets by hand, a clock it moves, and a mailbox that can refuse. */
function bench(ids: readonly string[] = ["database"], options: { readonly timeoutMs?: number } = {}) {
  let now = Date.UTC(2026, 11, 31, 4, 0);
  const wrong = new Map<string, string | (() => Promise<string | null>)>();
  const mail: EmailMessage[] = [];
  const logged: string[] = [];
  const box = { refuses: false };
  const checks: OpsCheck[] = ids.map((id) => ({
    id,
    name: `The ${id}`,
    first: `Look at the ${id}`,
    look: async () => {
      const said = wrong.get(id);
      return typeof said === "function" ? said() : (said ?? null);
    },
  }));
  const watch = new OpsWatch({
    checks,
    mailer: {
      send: async (message) => {
        if (box.refuses) throw new Error("refused");
        mail.push(message);
      },
    },
    to: "ops@example.in",
    place: "staging.example.in",
    now: () => now,
    ...(options.timeoutMs === undefined ? {} : { timeoutMs: options.timeoutMs }),
    log: (level, fields, message) => logged.push(`${level} ${message} ${JSON.stringify(fields)}`),
  });
  const minutes = async (n: number) => {
    for (let i = 0; i < n; i += 1) {
      now += MINUTE;
      await watch.tick();
    }
  };
  return { watch, wrong, mail, logged, box, minutes, pass: (ms: number) => (now += ms) };
}

describe("OpsWatch", () => {
  it("tells nobody of one or two bad minutes, and tells once at the third", async () => {
    const b = bench();
    b.wrong.set("database", "No answer in 10 s");
    await b.minutes(2);
    b.wrong.clear();
    await b.minutes(5);
    expect(b.mail).toEqual([]);
    expect(b.watch.down()).toEqual([]);

    b.wrong.set("database", "No answer in 10 s");
    await b.minutes(3);
    expect(b.watch.down()).toEqual(["database"]);
    expect(b.mail).toHaveLength(1);
    expect(b.mail[0]).toMatchObject({ to: "ops@example.in", subject: "[staging.example.in] Down: The database" });
    expect(b.mail[0]!.text).toContain("No answer in 10 s");
    expect(b.mail[0]!.text).toContain("First: Look at the database");
    await b.minutes(60);
    expect(b.mail).toHaveLength(1);
  });

  it("says it works again after three good minutes, with how long it was down, once", async () => {
    const b = bench();
    b.wrong.set("database", "gone");
    await b.minutes(13);
    b.wrong.clear();
    await b.minutes(2);
    expect(b.watch.down()).toEqual(["database"]);
    await b.minutes(20);
    expect(b.watch.down()).toEqual([]);
    expect(b.mail.map((m) => m.subject)).toEqual(["[staging.example.in] Down: The database", "[staging.example.in] Working again: The database"]);
    expect(b.mail[1]!.text).toContain("after 13 min");
  });

  it("says again every six hours what is still down", async () => {
    const b = bench();
    b.wrong.set("database", "gone");
    await b.minutes(3 + 6 * 60 - 1);
    expect(b.mail).toHaveLength(1);
    await b.minutes(1);
    expect(b.mail).toHaveLength(2);
    expect(b.mail[1]!.text).toContain("for 362 min");
  });

  it("puts what changed in one minute in one mail, and names all that is down", async () => {
    const b = bench(["database", "judge", "disk"]);
    b.wrong.set("database", "gone");
    b.wrong.set("judge", "It answered 503");
    await b.minutes(3);
    expect(b.mail).toHaveLength(1);
    expect(b.mail[0]!.subject).toBe("[staging.example.in] Down: The database, The judge");
    b.wrong.delete("judge");
    await b.minutes(3);
    expect(b.mail).toHaveLength(2);
    expect(b.mail[1]!.subject).toBe("[staging.example.in] Down: The database");
    expect(b.mail[1]!.text).toContain("WORKING AGAIN: The judge");
  });

  it("tries a mail that did not go again the next minute, and says nothing of a fault nobody was told of", async () => {
    const b = bench();
    b.box.refuses = true;
    b.wrong.set("database", "gone");
    await b.minutes(5);
    expect(b.mail).toEqual([]);
    expect(b.logged.filter((l) => l.includes("could not be mailed"))).toHaveLength(3);
    b.box.refuses = false;
    await b.minutes(1);
    expect(b.mail).toHaveLength(1);

    const quiet = bench();
    quiet.box.refuses = true;
    quiet.wrong.set("database", "gone");
    await quiet.minutes(4);
    quiet.wrong.clear();
    await quiet.minutes(3);
    quiet.box.refuses = false;
    await quiet.minutes(5);
    expect(quiet.mail).toEqual([]);
  });

  it("counts a check that throws or never answers as wrong, and never repeats an error's message", async () => {
    const b = bench(["database", "judge"], { timeoutMs: 20 });
    b.wrong.set("database", () => Promise.reject(Object.assign(new Error("Key (email)=(asha@example.in) already exists"), { code: "23505" })));
    b.wrong.set("judge", () => new Promise(() => undefined));
    await b.minutes(3);
    expect(b.watch.down()).toEqual(["database", "judge"]);
    expect(b.mail[0]!.text).toContain("Failed: Error (23505)");
    expect(b.mail[0]!.text + b.mail[0]!.html + b.logged.join()).not.toContain("asha@");
  });

  it("is not ready when no look has finished for five minutes", async () => {
    const b = bench();
    await b.minutes(1);
    b.pass(6 * MINUTE);
    expect(b.watch.down()).toEqual(["watch"]);
    await b.minutes(1);
    expect(b.watch.down()).toEqual([]);
  });
});

describe("what it looks at", () => {
  it("requests: five faults in five minutes, the worst route first; a deliberate 503 is not one", async () => {
    let now = 0;
    const meter = new RequestMeter({ now: () => now });
    const check = requestsCheck(meter);
    for (let i = 0; i < 50; i += 1) meter.count("/practice/:site/problems", 200);
    for (let i = 0; i < 50; i += 1) meter.count("/practice/:site/run", 503);
    for (let i = 0; i < 4; i += 1) meter.count("/practice/:site/submit", 500);
    expect(await check.look()).toBeNull();
    now += 2 * MINUTE;
    meter.count("/practice/:site/problems", 502);
    expect(await check.look()).toBe("5 of 105 requests failed in the last 5 minutes. Most: /practice/:site/submit (4), /practice/:site/problems (1)");
    now += 3 * MINUTE;
    expect(meter.read()).toMatchObject({ total: 1, faults: 1 });
    now += 60 * MINUTE;
    expect(meter.read()).toMatchObject({ total: 0, faults: 0 });
  });

  it("the judge: its own health, and what the queue turned away in five minutes", async () => {
    const answering = (status: number) => (async () => new Response("{}", { status })) as unknown as typeof fetch;
    expect(await judgeCheck("judge", "The code judge", "http://runner:4000/", answering(200)).look()).toBeNull();
    expect(await judgeCheck("judge", "The code judge", "http://runner:4000", answering(503)).look()).toContain("503");
    expect(await judgeCheck("judge", "The code judge", "http://127.0.0.1:9").look()).toMatch(/^It could not be reached \((ECONNREFUSED|no answer)\)$/);

    let now = 0;
    const queue = { refused: 40, waiting: { contest: 1, practice: 2 } };
    const check = judgeQueueCheck(() => [queue, null], () => now);
    expect(await check.look()).toBeNull();
    queue.refused = 44;
    now += MINUTE;
    expect(await check.look()).toBeNull();
    queue.refused = 45;
    now += MINUTE;
    expect(await check.look()).toBe('5 programs were turned away as "judge busy" in the last 5 minutes; 3 are waiting now');
    now += 6 * MINUTE;
    expect(await check.look()).toBeNull();
  });

  it("another site: answered by its name, and never a reason to call this server unwell", async () => {
    const answering = (status: number, body: unknown = {}) => (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;
    const site = (f: typeof fetch) => siteCheck("https://www.example.in", f);
    expect(await site(answering(200)).look()).toBeNull();
    expect(await site(answering(503, { ok: false, down: ["database", "<b>"] })).look()).toBe("It answered 503: down there: database");
    expect(await site(answering(403)).look()).toBe("It answered 403");
    expect(await siteCheck("http://127.0.0.1:9").look()).toMatch(/^It could not be reached/);
    const mail: EmailMessage[] = [];
    const watch = new OpsWatch({ checks: [site(answering(502))], mailer: { send: async (m) => void mail.push(m) }, to: "ops@example.in", place: "staging.example.in" });
    for (let i = 0; i < LOOKS; i++) await watch.tick();
    expect(mail.map((m) => m.subject)).toEqual(["[staging.example.in] Down: www.example.in"]);
    expect(watch.down()).toEqual([]);
  });

  it("the storage and the disk", async () => {
    expect(await storageCheck({ get: async () => null }).look()).toBeNull();
    await expect(storageCheck({ get: async () => Promise.reject(new Error("Storage answered 401")) }).look()).rejects.toThrow();
    expect(await diskCheck("/", async () => ({ bavail: 11, blocks: 100 })).look()).toBeNull();
    expect(await diskCheck("/", async () => ({ bavail: 7, blocks: 100 })).look()).toBe("7% of the disk is free");
    expect(await diskCheck("/").look().then((said) => said === null || said.includes("% of the disk"))).toBe(true);
  });

  it("messages: late ones, and many given up on; the model's own work waiting is no mail", async () => {
    const db = await freshDatabase();
    const sql = pgliteExecutor(db);
    const now = Date.UTC(2026, 11, 31, 4, 0);
    const check = messagesCheck(sql, () => now);
    const add = async (id: string, purpose: string, status: string, minutesAgo: number) =>
      sql.query(`INSERT INTO outbox (id, org_id, kind, subject, purpose, status, send_after) VALUES ($1, 'ops-org', 'hire', '{}', $2, $3, $4)`, [
        id,
        purpose,
        status,
        new Date(now - minutesAgo * MINUTE).toISOString(),
      ]);
    try {
      await sql.query(`INSERT INTO organisations (id, name) VALUES ('ops-org', 'Ops')`);
      expect(await databaseCheck(sql).look()).toBeNull();
      expect(await check.look()).toBeNull();
      await add("soon", "invite", "pending", 14);
      await add("later", "invite", "pending", -60);
      const { SCREEN_PURPOSE } = await import("@parikshaa/store");
      await add("reading", SCREEN_PURPOSE, "pending", 600);
      for (let i = 0; i < 9; i += 1) await add(`failed-${i}`, "invite", "failed", 5);
      for (let i = 0; i < 9; i += 1) await add(`old-${i}`, "invite", "failed", 90);
      expect(await check.look()).toBeNull();
      await add("late", "invite", "pending", 16);
      await add("failed-9", "invite", "failed", 5);
      expect(await check.look()).toBe("1 waiting more than 15 minutes past their time; 10 given up on in the last hour");
    } finally {
      await db.close();
    }
  });

  it("who is told: OPS_ALERT_EMAIL, else the sign-ups' address, else nobody; the site's host names the server", () => {
    expect(opsAlertsFromEnv({ OPS_ALERT_EMAIL: " a@example.in ", SIGNUP_NOTIFY_EMAIL: "b@example.in", PUBLIC_URL: "https://staging.example.in" })).toEqual({ to: "a@example.in", place: "staging.example.in" });
    expect(opsAlertsFromEnv({ OPS_ALERT_EMAIL: "", SIGNUP_NOTIFY_EMAIL: "b@example.in" })).toEqual({ to: "b@example.in", place: "parikshaa" });
    expect(opsAlertsFromEnv({ OPS_ALERTS: "off", OPS_ALERT_EMAIL: "a@example.in" }).to).toBeNull();
    expect(opsAlertsFromEnv({}).to).toBeNull();
  });
});

describe("/health/ready", () => {
  it("answers 200 while all is well and 503 with what is down, and the watch hears of every answer", async () => {
    const db = await freshDatabase();
    let down: string[] = [];
    const heard: [string, number][] = [];
    const { app } = await wire(pgliteExecutor(db), {
      client: {} as unknown as Anthropic,
      server: { watch: { count: (route, status) => void heard.push([route, status]), down: () => down } },
    });
    try {
      const well = await app.inject({ method: "GET", url: "/api/health/ready" });
      expect([well.statusCode, well.json()]).toEqual([200, { ok: true, down: [] }]);
      expect(well.headers["cache-control"]).toBe("no-store");
      down = ["judge"];
      const ill = await app.inject({ method: "GET", url: "/api/health/ready" });
      expect([ill.statusCode, ill.json()]).toEqual([503, { ok: false, down: ["judge"] }]);
      // Up is not the same as ready: a deploy's own wait asks /health.
      expect((await app.inject({ method: "GET", url: "/api/health" })).statusCode).toBe(200);
      await app.inject({ method: "GET", url: "/api/nowhere/asha@example.in" });
      expect(heard.map(([, status]) => status)).toEqual([200, 503, 200, 404]);
      expect(JSON.stringify(heard)).not.toContain("asha@");
    } finally {
      await app.close();
      await db.close();
    }
  });
});
