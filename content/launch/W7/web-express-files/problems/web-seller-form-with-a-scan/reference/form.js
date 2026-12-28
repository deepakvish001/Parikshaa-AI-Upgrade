import { randomUUID } from "node:crypto";
import { remove, save } from "./disk.js";
import { kindOf } from "./kinds.js";
import { add } from "./listings.js";
import { LIMIT } from "./settings.js";

/** An error that knows its answer. */
class Refused extends Error {
  constructor(status, error, field) {
    super(error);
    this.status = status;
    this.body = { error, field }; // An undefined field is left out of the JSON.
  }
}

async function readForm(req) {
  try {
    return await new Response(req.body, { headers: { "Content-Type": req.get("content-type") ?? "" } }).formData();
  } catch {
    throw new Refused(400, "Not a form");
  }
}

function textOf(form, field, shape) {
  const value = form.get(field);
  if (typeof value !== "string" || !shape.test(value)) throw new Refused(400, "Bad field", field);
  return value;
}

/** The scan in this field, checked but not yet saved, or null when none was sent. */
async function scanOf(form, field) {
  const file = form.get(field);
  if (file === null) return null;
  if (typeof file === "string") throw new Refused(400, "Bad field", field);
  if (file.name === "" && file.size === 0) return null; // The browser's way to say "not filled in".

  if (file.size > LIMIT) throw new Refused(413, "Too big", field);
  const content = Buffer.from(await file.arrayBuffer());
  const kind = kindOf(content);
  if (!kind) throw new Refused(415, "Not a scan", field);
  return { content, about: { file: `${randomUUID()}.${kind.ending}`, label: file.name, type: kind.type, bytes: file.size } };
}

/** Saves the scans and the listing: all of it, or nothing. */
async function keep(listing, scans) {
  try {
    const saved = await Promise.allSettled(scans.map((scan) => save(scan.about.file, scan.content)));
    const failed = saved.find((result) => result.status === "rejected");
    if (failed) throw failed.reason;
    return await add(listing);
  } catch (err) {
    await Promise.allSettled(scans.map((scan) => remove(scan.about.file)));
    throw err;
  }
}

export default async function takeForm(req, res) {
  try {
    // First look at everything. Nothing is on the disk yet.
    const form = await readForm(req);
    const title = textOf(form, "title", /\S/);
    const price = Number(textOf(form, "price", /^\d+$/));
    const cover = await scanOf(form, "cover");
    if (!cover) throw new Refused(400, "Bad field", "cover");
    const back = await scanOf(form, "back");

    const scans = back ? [cover, back] : [cover];
    const listing = { title, price, cover: cover.about, back: back?.about ?? null };
    res.status(201).json(await keep(listing, scans));
  } catch (err) {
    if (err instanceof Refused) return res.status(err.status).json(err.body);
    if (err.code === "STALL_FULL") return res.status(409).json({ error: "The stall is full" });
    console.error(err);
    res.status(500).json({ error: "Not saved" });
  }
}
