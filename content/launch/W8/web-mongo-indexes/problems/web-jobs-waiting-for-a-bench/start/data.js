// Puts the shop's open jobs into an empty collection, the same ones each time.
export async function fill(db) {
  const jobs = db.collection("jobs");
  if ((await jobs.countDocuments()) === 0) await jobs.insertMany(makeJobs(Number(process.env.JOBS ?? 1200)));
}

function makeJobs(count) {
  const benches = ["B-1", "B-1", "B-2", "B-1", "B-3", "B-1", "B-2", "B-1", "B-4", "B-1", "B-3", "B-1", "B-2"];
  const states = ["waiting", "in work", "waiting", "waiting", "ready", "waiting", "waiting"];
  const lengths = [20, 90, 30, 45, 120, 40, 60, 25, 75, 45, 15];
  const gadgets = ["Vivo Y28", "Bajaj mixer", "Realme C67", "Wet grinder", "Moto G54"];
  return Array.from({ length: count }, (_, i) => {
    const n = (i * 7) % count; // they do not lie in the order they came
    return {
      _id: `K-${String(n + 1).padStart(4, "0")}`,
      bench: benches[n % 13],
      status: states[(n * n + n) % 7],
      minutes: lengths[(n * 3) % 11],
      gadget: gadgets[n % 5],
      takenOn: new Date(Date.UTC(2026, 1, 2, 4, 30) + n * 13 * 60 * 1000),
    };
  });
}
