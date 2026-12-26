// The icons of Learn's screens, in the side bar's tiles and on a phone's More sheet: Phosphor Icons (MIT), the filled ones, as the
// approved mock has them (docs/learn/mock-v6/icons2.js). One file of symbols, so they are cached once and are not in the code.
//   npm pack @phosphor-icons/core && tar xzf phosphor-icons-core-*.tgz
//   node scripts/learn-screen-icons.mjs package/assets
import { readFileSync, writeFileSync } from "node:fs";

/** Each screen's id (packages/web/src/learn/screens.ts), and its Phosphor icon. */
const ICONS = {
  aaj: "house", plan: "calendar-check", practice: "code", "study-plans": "graduation-cap", courses: "books", build: "stack", interview: "timer", contests: "trophy", revision: "arrow-counter-clockwise",
  roadmap: "map-trifold", blog: "article", potd: "flame", achievements: "ranking",
  daily: "lightning", "core-cs": "cpu", sheet: "list-checks", sql: "database", aptitude: "brain", companies: "buildings", experiences: "chats-circle", "ai-track": "robot", "ai-drill": "bug", pramaan: "seal-check", jobs: "briefcase",
  profile: "user", lists: "bookmark-simple", notes: "notebook", "saved-code": "folder-star", reports: "flag", posts: "chat-text", community: "users-three", "hall-of-fame": "medal", pricing: "tag", referral: "gift",
  ide: "terminal-window", account: "gear-six", help: "lifebuoy",
};
const from = process.argv[2];
const symbols = Object.entries(ICONS).map(([id, name]) => {
  const svg = readFileSync(`${from}/fill/${name}-fill.svg`, "utf8");
  return `<symbol id="${id}" viewBox="0 0 256 256">${svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>[\s\S]*/, "")}</symbol>`;
});
const file = new URL("../packages/web/public/art/screens.svg", import.meta.url);
writeFileSync(file, `<!-- Phosphor Icons, https://phosphoricons.com, MIT License, Copyright (c) 2023 Phosphor Icons. Made by scripts/learn-screen-icons.mjs. -->\n<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor">\n${symbols.join("\n")}\n</svg>\n`);
console.log(`${symbols.length} icons`);
