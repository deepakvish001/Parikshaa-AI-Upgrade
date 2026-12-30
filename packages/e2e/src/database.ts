import { orgId } from "@parikshaa/core";
import { BillingStore, connect, IdentityStore, migrate, PracticeStore, PrepStore, staffScope } from "@parikshaa/store";

/**
 * The harnesses' database: a real Postgres, migrated as the schema owner and
 * served to the application as the runtime role, as in production.
 *
 *   E2E_OWNER_URL  default postgres://parikshaa_owner@localhost:5432/parikshaa_e2e
 *   E2E_APP_URL    default postgres://parikshaa_app@localhost:5432/parikshaa_e2e
 *
 * The defaults carry no password: a throwaway test cluster uses `trust`
 * authentication on localhost (as CI does), or PGPASSWORD / ~/.pgpass. No
 * credential lives in the repository, even a test one.
 */
export const ownerUrl = process.env["E2E_OWNER_URL"] ?? "postgres://parikshaa_owner@localhost:5432/parikshaa_e2e";
export const appUrl = process.env["E2E_APP_URL"] ?? "postgres://parikshaa_app@localhost:5432/parikshaa_e2e";

export const ORG = "e2e";
export const OWNER_EMAIL = "owner@e2e.test";
export const OWNER_PASSWORD = "e2e owner password, long enough";
export const SECRET = "e2e-secret-".repeat(4);
/** A second organisation, with a privacy notice: its candidates are asked for consent, the first's are not. */
export const PRIVATE_ORG = "e2e-private";
export const PRIVATE_OWNER_EMAIL = "owner@private.e2e.test";

/** Parikshaa's own operators (PARIKSHAA_OPERATORS), in an organisation of Parikshaa's: a test takes the next one ({@link seedOperator}). */
const PARIKSHAA_ORG = "e2e-parikshaa";
export const OPERATORS: readonly string[] = Array.from({ length: 60 }, (_, i) => `operator-${i + 1}@parikshaa.e2e.test`);

/** Parikshaa's own Learn site, one with Jobs (HIRE_LEARN_SITE), with one code problem to solve ({@link JOBS_PROBLEM}). */
export const LEARN_AND_JOBS = "learn-and-jobs";
export const JOBS_PROBLEM = "echo-a-number";

/** The key-encryption key for attempts' data keys: fixed, so a kept database (E2E_RESET=0) still opens. */
export const DATA_KEY = Buffer.alloc(32, 5).toString("base64");

/** Start from nothing: drop everything, migrate, and create the organisation and its owner. */
export async function resetDatabase(hashPassword: (password: string) => Promise<string>): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.exec(`DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public; GRANT USAGE ON SCHEMA public TO parikshaa_app;`);
    const executor = sql;
    await migrate(executor);
    // Company IDs are drawn at random (migration 0067); here each follows from
    // the organisation's id, so pages and their screenshots are the same every run.
    // Six characters of a hash are alike now and then among a run's few hundred
    // (CI, 30 Dec 2026), and trying again would draw the same: the next one is taken.
    await sql.exec(`
      CREATE FUNCTION e2e_company_id() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
      DECLARE again text := '';
      BEGIN
        LOOP
          NEW.public_id := 'PKC-' || upper(substr(md5(NEW.id || again), 1, 6));
          EXIT WHEN NOT EXISTS (SELECT 1 FROM public.organisations WHERE public_id = NEW.public_id);
          again := again || '+';
        END LOOP;
        RETURN NEW;
      END $$;
      CREATE TRIGGER e2e_company_id BEFORE INSERT ON public.organisations FOR EACH ROW EXECUTE FUNCTION e2e_company_id();
      UPDATE public.organisations SET public_id = 'PKC-' || upper(substr(md5(id), 1, 6));
    `);
    const identity = new IdentityStore(executor);
    await identity.createOrganisation(orgId(ORG), "E2E College");
    await identity.createUser({
      orgId: orgId(ORG),
      email: OWNER_EMAIL,
      name: "Asha Rao",
      role: "owner",
      passwordHash: await hashPassword(OWNER_PASSWORD),
    });
    await identity.createOrganisation(orgId(PRIVATE_ORG), "E2E Private Ltd");
    await identity.createUser({
      orgId: orgId(PRIVATE_ORG),
      email: PRIVATE_OWNER_EMAIL,
      name: "Priya Menon",
      role: "owner",
      passwordHash: await hashPassword(OWNER_PASSWORD),
    });
    await identity.createOrganisation(orgId(PARIKSHAA_ORG), "Parikshaa");
    await new PracticeStore(executor).saveSite({ orgId: orgId(PARIKSHAA_ORG), slug: LEARN_AND_JOBS, title: "Parikshaa Learn", welcome: "", open: true });
    await sql.query(
      `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, position, published) VALUES ($1, 'p-jobs', $2, 'Echo a number', $3, 'easy', 1, true)`,
      [PARIKSHAA_ORG, JOBS_PROBLEM, JSON.stringify({ id: "p-jobs", kind: "code", stem: "Read a number and print it.", maxScore: 1, rubric: [], language: "python", languages: ["python"], tests: [{ id: "t", input: "1\n", expected: "1\n", hidden: false, weight: 1 }], limits: { timeMs: 3000 } })],
    );
  } finally {
    await sql.end();
  }
}

/**
 * An operator of a test's own: their pages need a second factor, whose codes work once each, so two tests (or the same
 * one in three browsers) cannot share one.
 */
export async function seedOperator(hashPassword: (password: string) => Promise<string>): Promise<{ email: string; password: string }> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const identity = new IdentityStore(sql);
    const passwordHash = await hashPassword(OWNER_PASSWORD);
    for (const email of OPERATORS) {
      if ((await sql.query(`SELECT 1 FROM staff_users WHERE email = $1`, [email])).length > 0) continue;
      try {
        await identity.createUser({ orgId: orgId(PARIKSHAA_ORG), email, name: "Omkar Joshi", role: "owner", passwordHash });
        return { email, password: OWNER_PASSWORD };
      } catch {
        // Another test took it in the same moment: the next.
      }
    }
    throw new Error("Every operator is taken: start the e2e server anew");
  } finally {
    await sql.end();
  }
}

/** A company as Parikshaa's operator leaves it once checked, for a test that is not about the checking. */
export async function verifyCompany(publicId: string): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const rows = await sql.query(`UPDATE organisations SET verified_at = now(), verified_by = 'e2e' WHERE public_id = $1 RETURNING id`, [publicId]);
    if (rows.length === 0) throw new Error(`No company ${publicId}`);
  } finally {
    await sql.end();
  }
}

/** The day a candidate waits before a rejection is shown and mailed (HIRE-V2 §10 P14, B12), gone by: a test cannot wait it. */
export async function dayAfterRejection(applicationId: string): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.transaction(async (tx) => {
      const rows = await tx.query<{ decided_at: string | Date }>(`UPDATE hire_applications SET decided_at = decided_at - interval '25 hours' WHERE id = $1 AND status = 'rejected' RETURNING decided_at`, [applicationId]);
      if (rows[0] === undefined) throw new Error(`${applicationId} is not rejected`);
      await tx.query(`UPDATE outbox SET send_after = now(), subject = subject || jsonb_build_object('decidedAt', $2::text) WHERE purpose = 'mail_rejected' AND subject ->> 'applicationId' = $1`, [applicationId, new Date(rows[0].decided_at).toISOString()]);
    });
  } finally {
    await sql.end();
  }
}

/**
 * An organisation of its own, not billed, with a fixed id: for the console's
 * visual checks, whose pages must show only what they seeded themselves.
 */
export async function seedOrganisation(hashPassword: (password: string) => Promise<string>, id: string, name: string): Promise<{ email: string; password: string }> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const identity = new IdentityStore(sql);
    await identity.createOrganisation(orgId(id), name);
    const email = `owner@${id}.test`;
    await identity.createUser({ orgId: orgId(id), email, name: "Ravi Kumar", role: "owner", passwordHash: await hashPassword(OWNER_PASSWORD) });
    return { email, password: OWNER_PASSWORD };
  } finally {
    await sql.end();
  }
}

/**
 * A new organisation on prepaid credits with none yet (ROADMAP §12), and its
 * owner. Plans are the operator's to set, so this goes to the database as the
 * operator's tool does; each run gets its own, since the browsers run side by
 * side and one buying credits must not change what another sees.
 */
export async function seedBilledOrganisation(
  hashPassword: (password: string) => Promise<string>,
  name = "E2E Billed Ltd",
): Promise<{ email: string; password: string }> {
  const id = `e2e-billed-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const identity = new IdentityStore(sql);
    await identity.createOrganisation(orgId(id), name);
    const email = `owner@${id}.test`;
    await identity.createUser({ orgId: orgId(id), email, name: "Ravi Kumar", role: "owner", passwordHash: await hashPassword(OWNER_PASSWORD) });
    const billing = new BillingStore(sql);
    await billing.setPlan(staffScope(orgId(id)), "prepaid", 5000);
    await billing.updateBuyer(staffScope(orgId(id)), {
      legalName: name,
      gstin: null,
      stateCode: "27",
      address: "1 FC Road, Pune",
      billingEmail: "accounts@billed.e2e.test",
    });
    return { email, password: OWNER_PASSWORD };
  } finally {
    await sql.end();
  }
}

/**
 * An organisation of its own for one Prep flow (Prep blueprint F1, F3, F12,
 * F13), and its owner: each test opens its own practice site in it, so one
 * turning Plus on locks nothing in another running beside it.
 */
export async function seedPrepOrganisation(hashPassword: (password: string) => Promise<string>): Promise<{ id: string; email: string; password: string }> {
  const id = `e2e-prep-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return { id, ...(await seedOrganisation(hashPassword, id, "E2E Prep College")) };
}

/**
 * Make a learner's account old enough for the coin store (fourteen days)
 * and give them coins, as the operator's tools would: the store's rules are
 * the server's, and a test cannot wait two weeks.
 */
export async function ripenLearner(org: string, email: string, coins: number): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const [learner] = await sql.query<{ id: string }>(`UPDATE learners SET created_at = now() - interval '15 days' WHERE org_id = $1 AND email = $2 RETURNING id`, [org, email]);
    if (learner === undefined) throw new Error(`No learner ${email} in ${org}`);
    await new PrepStore(sql).award(orgId(org), learner.id, { rule: "grant", amount: coins, key: `e2e:${learner.id}` });
  } finally {
    await sql.end();
  }
}

/**
 * Mark a learner's address as confirmed, as the emailed link would: a class
 * shows its student only once their address is theirs (plan row 96), and a
 * screenshot run has no inbox.
 */
export async function verifyLearner(org: string, email: string): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const rows = await sql.query(`UPDATE learners SET email_verified_at = now() WHERE org_id = $1 AND email = $2 RETURNING id`, [org, email]);
    if (rows.length === 0) throw new Error(`No learner ${email} in ${org}`);
  } finally {
    await sql.end();
  }
}

/** The sessions of a learner made as signing in with Google makes them: the address shown to be theirs, not a password alone. */
export async function proveAddress(email: string): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.query(`UPDATE learner_sessions SET address_proved = true WHERE learner_id IN (SELECT id FROM learners WHERE org_id = $1 AND email = $2)`, [PARIKSHAA_ORG, email]);
  } finally {
    await sql.end();
  }
}
/** A learner of Parikshaa's Learn site opens the link that confirms their address. */
export const confirmLearner = (email: string): Promise<void> => verifyLearner(PARIKSHAA_ORG, email);

/** Where problems stand in their module, as publishing their content says it (prep_items.place): from it Learn knows the chapter of a problem whose lesson is not written yet. */
export async function placeProblems(org: string, places: Readonly<Record<string, number>>): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    for (const [slug, place] of Object.entries(places)) {
      const rows = await sql.query(`UPDATE prep_items i SET place = $3 FROM practice_problems p WHERE p.org_id = i.org_id AND p.id = i.problem_id AND i.org_id = $1 AND p.slug = $2 RETURNING i.id`, [org, slug, place]);
      if (rows.length === 0) throw new Error(`No track of ${org} has ${slug}`);
    }
    await sql.query(`UPDATE prep_tracks SET updated_at = now() WHERE org_id = $1`, [org]);
  } finally {
    await sql.end();
  }
}
