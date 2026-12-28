import { readFileSync } from "node:fs";

// The runners, and a box of bibs for each group.
const { runners, boxes } = JSON.parse(readFileSync("counter.json", "utf8"));

// Gives the runner with this id (a number), or undefined.
export function findRunner(id) {
  return runners.find((runner) => runner.id === id);
}

// Takes the next bib out of the group's box, or gives undefined if the box is empty.
export function takeBib(group) {
  const box = boxes[group];
  if (box === "stuck") throw Object.assign(new Error(`The box ${group} is stuck, see /var/drawer`), { code: "EIO" });
  return box.shift();
}

// Puts a bib back into the group's box, behind the others.
export function putBack(group, bib) {
  boxes[group].push(bib);
}
