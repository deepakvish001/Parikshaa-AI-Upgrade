import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { labGate, type LabBuilt } from "@parikshaa/api/content-lab";
import { orgId } from "@parikshaa/core";
import { execute } from "@parikshaa/runner";
import { connect, LearnLabsStore } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";
import { readItem } from "./web-studio-seed.js";

/** The lab Mandi prices (content/labs), with what our answers make of its tables, as publishing keeps it. */
const HOME = new URL("../../../content/labs/mandi-prices/", import.meta.url);
type Item = Parameters<typeof labGate>[0];
export const MANDI = readItem(fileURLToPath(new URL("item.json", HOME))) as Item & Record<string, any>;
export const activity = (id: string) => MANDI.activities.find((a) => a.id === id)! as Item["activities"][number] & Record<string, any>;
export const answerOf = (id: string): string => activity(id)["solution"] as string;
export const wrongOf = (id: string, wrong: string): string => (activity(id)["wrong"] as { id: string; source: string }[]).find((w) => w.id === wrong)!.source;

let built: Promise<LabBuilt> | null = null;
/** Made once for the file: it runs our answers on this machine's Python, whose pandas the setup action pins to the judge's. */
async function builtOf(): Promise<LabBuilt> {
  const workRoot = mkdtempSync(join(tmpdir(), "lab-seed-"));
  try {
    const problems: { gate: string; message: string }[] = [];
    const made = await labGate(MANDI, { all: (request) => execute(request, { workRoot, slot: null }) }, problems, "produce");
    if (made === null) throw new Error(problems.map((p) => p.message).join("\n"));
    return made;
  } finally {
    rmSync(workRoot, { recursive: true, force: true });
  }
}
export async function seedLab(site: string): Promise<void> {
  const made = await (built ??= builtOf());
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const hinglish = MANDI["translations"]!["hi-Latn"] as { title: string; summary: string };
    await new LearnLabsStore(sql).save(orgId(site), {
      id: MANDI.slug, version: 1, title: MANDI.title, summary: MANDI.summary, textLanguage: "en", texts: { "hi-Latn": { title: hinglish.title, summary: hinglish.summary } },
      subject: MANDI.subject, level: MANDI.level, minutes: MANDI.minutes, activities: MANDI.activities.map((a) => a.id), item: MANDI, built: made,
    });
  } finally {
    await sql.end();
  }
}
