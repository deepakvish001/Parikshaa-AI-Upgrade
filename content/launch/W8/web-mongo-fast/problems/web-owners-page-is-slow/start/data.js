// The shop on 14 March 2026: OLD jobs that were paid before this week, and the work of today. Filled in once.
const HOUR = 60 * 60 * 1000;
const NOON = Date.parse("2026-03-14T12:00:00+05:30");
const FIRST = ["Farida", "Joseph", "Harpreet", "Tenzin", "Meenakshi", "Bikash", "Lalrinpuii", "Ramesh", "Zoya", "Kiran", "Anjali", "Suresh"];
const LAST = ["Shaikh", "D'Souza", "Kaur", "Dolma", "Iyer", "Das", "Gowda", "Mir", "Patel", "Nair", "Rawat"];
const GADGETS = ["Philips mixer", "Redmi Note 13", "Table fan", "Vivo Y28", "Wet grinder", "Nokia 105", "Hand blender"];

export function shop(old) {
  const customers = Array.from({ length: 132 }, (_, i) => ({ _id: `C-${101 + i}`, name: `${FIRST[i % 12]} ${LAST[i % 11]}` }));
  const technicians = ["Imran Qureshi", "Deepa Rawat", "Sanjib Boro", "Suresh Pillai", "Rina Tudu", "Arjun Meena"].map((name, i) => ({ _id: `T-${i + 1}`, name }));
  const jobs = [];
  const calls = [];
  const add = (status, hoursAgo, more) => {
    const i = jobs.length;
    jobs.push({ _id: `K-${1001 + i}`, status, customer: `C-${101 + ((i * i) % 132)}`, technician: `T-${1 + (i % 7) % 6}`, gadget: GADGETS[i % 7], takenOn: new Date(NOON - hoursAgo * HOUR), ...more });
  };

  // Paid: 7 a day in this week, and before it 7 a day for as long as OLD says. Everyone was phoned when the job was ready.
  for (let i = 0; i < 49 + old; i++) {
    const paid = Math.floor(i / 7) * 24 + (i % 7) - 3;
    add("done", paid + 60, { price: 200 + ((i * 37) % 90) * 10, paidOn: new Date(NOON - paid * HOUR) });
    calls.push({ job: jobs.at(-1)._id });
  }
  for (let i = 0; i < 120; i++) add("waiting", 5 + ((i * 47) % 120) * 3, {});
  for (let i = 0; i < 30; i++) add("in work", 30 + i * 2, {});
  for (let i = 0; i < 24; i++) {
    add("ready", 70 + i * 2, {});
    if (i % 3) calls.push({ job: jobs.at(-1)._id });
  }
  return { jobs, calls, customers, technicians };
}

export async function fill(db) {
  if ((await db.collection("jobs").findOne()) !== null) return;
  for (const [name, documents] of Object.entries(shop(Number(process.env.OLD)))) await db.collection(name).insertMany(documents);
}
