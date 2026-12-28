import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Hangs the newest things on the wall. People name their files as they like.
const fair = join(import.meta.dirname, "wall", "book fair 2026");
mkdirSync(fair, { recursive: true });
writeFileSync(join(fair, "मेला.txt"), "Book fair: 214 visitors, ₹8,640 for new books\n");
writeFileSync(join(fair, "stalls.csv"), "stall,village\n1,Devgaon\n2,Rampur\n");
