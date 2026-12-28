import { EventEmitter } from "node:events";

// printer emits "progress" with the print each time some passes of any print are ready.
export const printer = new EventEmitter();
printer.setMaxListeners(0);
const prints = new Map();

// Takes a new print and returns it at once: { id, school, printed, total, done }.
export function startPrint(school, passes) {
  const print = { id: prints.size + 1, school, printed: 0, total: passes, done: false };
  prints.set(print.id, print);
  return { ...print };
}

// The print as it is now. id is a number. Unknown: undefined.
export function findPrint(id) {
  const print = prints.get(id);
  return print && { ...print };
}

// Some more passes come out of the printer.
export function printMore(id, passes) {
  const print = prints.get(id);
  print.printed = Math.min(print.printed + passes, print.total);
  print.done = print.printed === print.total;
  printer.emit("progress", { ...print });
}
