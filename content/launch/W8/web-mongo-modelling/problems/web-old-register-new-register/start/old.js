import { setTimeout as sleep } from "node:timers/promises";

let queue = Promise.resolve();

/**
 * Reads the text of the old program: {customer: {name, phone}, gadget}.
 * gadget is null when the item cannot be read. The old reader is slow: one job at a time, 30 ms each.
 */
export async function readOld({ customer, item }) {
  await (queue = queue.then(() => sleep(30)));
  const cut = customer.lastIndexOf(", ");
  return { customer: { name: customer.slice(0, cut), phone: customer.slice(cut + 2) }, gadget: readItem(item) };
}

function readItem(item) {
  const mixer = item.match(/^mixer (\d+)W$/);
  if (mixer) return { kind: "mixer", watts: Number(mixer[1]) };
  const phone = item.match(/^phone (\d{15})$/);
  if (phone) return { kind: "phone", imei: phone[1] };
  return null;
}
