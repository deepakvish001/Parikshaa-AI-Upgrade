#!/usr/bin/env node
// Each pack of questions for companies' tests as a page a person can read (docs/hire/questions/), answers and reasons with it.
//
//   npm run build && node scripts/library-pages.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { READ_PACKS, WAITING_PACKS } from "../packages/api/dist/library-packs.js";

const folder = new URL("../docs/hire/questions/", import.meta.url);
mkdirSync(folder, { recursive: true });
for (const pack of [...READ_PACKS, ...WAITING_PACKS]) {
  const waiting = WAITING_PACKS.includes(pack);
  const parts = pack.questions.map((q, i) => {
    const head = `### ${i + 1}. ${q.topic} (${q.level})\n\n${q.ask}\n`;
    const checked = q.proof === undefined ? (q.seen ?? "Checked by reading only.") : `Worked out again by a program (${q.proof.with}).`;
    const key = "options" in q ? q.options.map(([option, why], n) => `${n + 1}. ${n === q.right ? "✅ " : ""}${option}\n   *${why}*`).join("\n") : `Answer: **${q.answer}**\n\n${q.why}`;
    return `${head}\n${key}\n\n<sub>${q.id}. ${checked}</sub>\n`;
  });
  writeFileSync(
    new URL(`${pack.name}.md`, folder),
    `# ${pack.title}: ${pack.questions.length} questions\n\n${waiting ? "**Waiting for the owner's reading: not in the Library.**" : "In the Library."} Made from \`packages/api/src/content/library/\` by \`scripts/library-pages.mjs\`: change them there.\n\n${parts.join("\n")}`,
  );
  console.log(`${pack.name}.md: ${pack.questions.length}${waiting ? ", waiting" : ""}`);
}
