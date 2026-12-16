import { parseArgs } from "node:util";
import { connect, LedgerStore, PracticeStore, PrepCampusStore, PrepPlusStore } from "@parikshaa/store";
import { confirmLearnerEmail } from "./learner-email.js";
import { PrepCampus } from "./prep-campus.js";

/**
 * Confirm a practice-site learner's email address by hand, as following the emailed link does (learner-email.ts). A
 * stop-gap while a server has no SMTP_URL and so sends no link (staging, 15 Dec 2026): a proctored contest refuses
 * registration until the address is confirmed. The learner signs up on the site first; then staff run:
 *
 *   node packages/api/dist/learner-email-cli.js --site demo --email asha@example.com --confirm
 *
 * The address matches as sign-in matches it (trimmed, any case). An address already confirmed is left as it is (exit
 * 0). The audit log records it as practice.learner_email_confirmed against the learner.
 *
 * On the API's machine (staging: the VM, once Deploy API (VM) has shipped this commit), inside the running API's
 * container with its own DATABASE_URL (the runtime role: row-level security applies), as content-import-vm.sh does;
 * or run the Staging admin workflow's confirm-email command:
 *
 *   cd ~/parikshaa && sudo docker compose --env-file /etc/parikshaa.env -f docker-compose.yml -f deploy/vm/external-db.yml \
 *     exec -T api node packages/api/dist/learner-email-cli.js --site demo --email asha@example.com --confirm
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    email: { type: "string" },
    confirm: { type: "boolean", default: false },
  },
});

const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};

const url = process.env["DATABASE_URL"] ?? fail("DATABASE_URL is not set");
const site = values.site ?? fail("--site is required (the practice site's address, such as demo)");
const email = values.email ?? fail("--email is required (the learner's sign-in email)");
if (!values.confirm) fail("Give --confirm: this marks the learner's email as confirmed");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) fail(`--email ${email} is not an email address`);

const sql = connect(url, { max: 1 });
try {
  const campus = new PrepCampus({ store: new PrepCampusStore(sql), plus: new PrepPlusStore(sql) });
  const done = await confirmLearnerEmail(
    { practice: new PracticeStore(sql), ledger: new LedgerStore(sql), onVerified: (orgId, learner) => campus.claim(orgId, learner) },
    { site, email },
  );
  switch (done.kind) {
    case "no_site":
      fail(`No practice site ${site}`);
      break;
    case "no_learner":
      fail(`No learner with email ${email.trim()} on ${site}: they sign up on the site first, then run this again`);
      break;
    case "already":
      process.stdout.write(`already confirmed: ${email.trim()} on ${site} (learner ${done.learnerId}), nothing changed\n`);
      break;
    case "confirmed":
      process.stdout.write(`confirmed: ${email.trim()} on ${site} (learner ${done.learnerId})\n`);
      break;
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
