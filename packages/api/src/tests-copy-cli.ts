import { copyPlaceFromEnv, copyTests, verifyTests } from "./tests-copy.js";
import { testsStorageFromEnv } from "./storage.js";

/**
 * The second copy of the hidden tests (tests-copy.ts; docs/OPERATIONS.md, "The hidden tests' copy"):
 *
 *   tests-copy                 copy what the copy does not have yet
 *   tests-copy --dry-run       count it, copy nothing
 *   tests-copy --verify        fetch the whole copy and hold every set to its name
 *   tests-copy --restore       bring back to the bucket what it no longer has
 *   … --folder DIR             the copy is a folder, not the storage TESTS_COPY_S3_* names
 *
 * SUPABASE_URL, SUPABASE_SECRET_KEY and LEARN_TESTS_BUCKET as the API has them. No database. Exits 1 when any set is
 * not what its name says. The server copies once a day by itself (DailyTestsCopy); this is for the first copy, the
 * check and the way back.
 */

const USAGE = "usage: SUPABASE_URL=… SUPABASE_SECRET_KEY=… TESTS_COPY_S3_…=… tests-copy [--dry-run | --verify | --restore] [--folder DIR]\n";
const args = process.argv.slice(2);
const at = args.indexOf("--folder");
const folder = at >= 0 ? args[at + 1] : undefined;
const modes = args.filter((_, i) => at < 0 || (i !== at && i !== at + 1));
if (modes.length > 1 || modes.some((m) => !["--dry-run", "--verify", "--restore"].includes(m)) || (at >= 0 && (folder ?? "") === "")) {
  process.stderr.write(USAGE);
  process.exit(2);
}
const mode = modes[0] ?? "--copy";
const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
const log = (line: string) => process.stderr.write(`${line}\n`);

try {
  const copy = copyPlaceFromEnv(process.env, folder);
  if (copy === null) throw new Error("Nowhere to copy to: set TESTS_COPY_S3_ENDPOINT, _REGION, _BUCKET, _ACCESS_KEY and _SECRET, or give --folder DIR");
  let bad: readonly string[];
  if (mode === "--verify") {
    const report = await verifyTests(copy, { log });
    bad = report.bad;
    process.stdout.write(`The copy holds ${report.sets} sets; ${report.sets - bad.length} are whole\n`);
    if (report.sets === 0) throw new Error("The copy is empty");
  } else {
    const bucket = testsStorageFromEnv(process.env);
    if (bucket === null) throw new Error("Set SUPABASE_URL and SUPABASE_SECRET_KEY: the bucket the tests are in");
    const restore = mode === "--restore";
    if (restore) await bucket.ensureBucket();
    const report = await copyTests(restore ? copy : bucket, restore ? bucket : copy, { dryRun: mode === "--dry-run", log });
    bad = report.bad;
    process.stdout.write(
      `${restore ? "The copy" : "The bucket"} holds ${report.sets} sets (${mb(report.bytes)}). ${report.there} were there already; ${mode === "--dry-run" ? "would copy" : restore ? "brought back" : "copied"} ${report.copied} (${mb(report.copiedBytes)})\n`,
    );
  }
  if (bad.length > 0) {
    process.stderr.write(`${bad.length} are not what their name says, and were left alone:\n${bad.slice(0, 50).map((k) => `  ${k}\n`).join("")}`);
    process.exitCode = 1;
  }
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
}
