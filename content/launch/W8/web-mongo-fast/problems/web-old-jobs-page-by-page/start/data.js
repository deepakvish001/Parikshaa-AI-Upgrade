// Fills the register once, with JOBS closed jobs. On some days one job was closed, on others forty.
const GADGETS = ["Philips mixer", "Redmi Note 11", "Table fan", "Nokia 105", "Wet grinder", "Vivo Y21", "Electric iron"];
const ON_A_DAY = [5, 15, 13, 7, 2, 18, 1, 40, 3, 26, 9, 40, 6];
const DAY = 24 * 60 * 60 * 1000;

export function closedJobs(many) {
  const list = [];
  for (let day = 0; list.length < many; day++) {
    const closedOn = new Date(Date.parse("2026-02-28T00:00:00Z") - day * DAY);
    for (let i = 0; i < ON_A_DAY[day % ON_A_DAY.length] && list.length < many; i++) {
      // The number is given when a gadget comes in. Some wait long for a part, so it says nothing about the day.
      list.push({ _id: 1001 + ((list.length * 37) % many), gadget: GADGETS[list.length % GADGETS.length], closedOn });
    }
  }
  return list;
}

export async function fill(closed, many) {
  await closed.createIndex({ closedOn: -1, _id: -1 });
  if (many > 0 && (await closed.findOne()) === null) await closed.insertMany(closedJobs(many));
}
