import { readFileSync } from "node:fs";
import { join } from "node:path";

// Takes the big register out of the cupboard: { beds, students }.
export function openRegister() {
  console.log("Register opened");
  return JSON.parse(readFileSync(join(import.meta.dirname, "pages.json"), "utf8"));
}
