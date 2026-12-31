import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { labGate, labTables, type LabBuilt } from "@parikshaa/api/content-lab";
import { labFirstCells, orgId, type LabCell } from "@parikshaa/core";
import { execute } from "@parikshaa/runner";
import { connect, LearnLabsStore } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";
import { readItem } from "./web-studio-seed.js";

/** The labs of content/labs, each with what our answers make of its tables, as publishing keeps it. */
export type LabName = "mandi-prices" | "tiffin-orders" | "city-cycles" | "night-photo" | "flat-rents";
type Item = Parameters<typeof labGate>[0] & Record<string, any>;
const LABS = fileURLToPath(new URL("../../../content/labs/", import.meta.url));
const read = (name: string): Item => readItem(join(LABS, name, "item.json")) as Item;
export const MANDI: Item = read("mandi-prices");
export const activity = (id: string) => MANDI.activities.find((a) => a.id === id)! as Item["activities"][number] & Record<string, any>;
export const answerOf = (id: string): string => activity(id)["solution"] as string;
export const wrongOf = (id: string, wrong: string): string => (activity(id)["wrong"] as { id: string; source: string }[]).find((w) => w.id === wrong)!.source;
/** A lab's whole notebook with our answers in it. */
export const answered = (name: LabName): readonly LabCell[] => {
  const item = read(name);
  return labFirstCells(item).map((c) => ({ ...c, source: item.activities.find((a) => a.id === c.id)?.solution ?? c.source }));
};

const built = new Map<LabName, Promise<LabBuilt>>();
/** Made once for the file: it runs our answers on this machine's Python, whose pandas the setup action pins to the judge's. */
async function builtOf(item: Item): Promise<LabBuilt> {
  const workRoot = mkdtempSync(join(tmpdir(), "lab-seed-"));
  try {
    const problems: { gate: string; message: string }[] = [];
    const made = await labGate(item, { all: (request) => execute(request, { workRoot, slot: null }) }, problems, "produce");
    if (made === null) throw new Error(problems.map((p) => p.message).join("\n"));
    return made;
  } finally {
    rmSync(workRoot, { recursive: true, force: true });
  }
}
export async function seedLab(site: string, name: LabName = "mandi-prices"): Promise<void> {
  const item = read(name);
  if (!built.has(name)) built.set(name, builtOf(item));
  await keep(site, [[item, await built.get(name)!]]);
}
/** Every lab of the repo as the catalogue lists it. Our answers are not run, so none of them can be checked. */
export async function seedCatalogue(site: string): Promise<number> {
  const items = readdirSync(LABS, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => read(d.name));
  await keep(site, items.map((item) => [item, {} as LabBuilt]));
  return items.length;
}
async function keep(site: string, labs: readonly (readonly [Item, LabBuilt])[]): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    for (const [item, made] of labs) {
      const hinglish = item["translations"]!["hi-Latn"] as { title: string; skill: string; summary: string; data: Pick<Item["data"][number], "note" | "columns">[] };
      const texts = { "hi-Latn": { title: hinglish.title, skill: hinglish.skill, summary: hinglish.summary, tables: labTables({ data: item.data.map((d, i) => ({ ...d, ...hinglish.data[i]! })) }) } };
      await new LearnLabsStore(sql).save(orgId(site), {
        id: item.slug, version: 1, title: item.title, summary: item.summary, textLanguage: "en", texts, subject: item.subject, level: item.level, minutes: item.minutes,
        activities: item.activities.map((a) => a.id), track: item["track"], skill: item["skill"], tables: labTables(item), item, built: made,
      });
    }
  } finally {
    await sql.end();
  }
}
