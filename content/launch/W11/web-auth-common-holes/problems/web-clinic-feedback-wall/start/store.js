import { readFileSync } from "node:fs";

// The wall: { name, words, site }, oldest first. Everything is kept just as the patient typed it.
const entries = JSON.parse(readFileSync("entries.json", "utf8"));

export const addEntry = (entry) => entries.push(entry);

/** The entries whose words hold this text; all of them for "". */
export const entriesWith = (text) => entries.filter((e) => e.words.toLowerCase().includes(text.toLowerCase()));
