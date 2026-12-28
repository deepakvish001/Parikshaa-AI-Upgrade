// Puts the shop's jobs into an empty collection, the same ones each time.
export async function fill(db) {
  const jobs = db.collection("jobs");
  const { JOBS = 900, READY = 60 } = process.env;
  if ((await jobs.countDocuments()) === 0) await jobs.insertMany(makeJobs(Number(JOBS), Number(READY)));
}

function makeJobs(count, ready) {
  const gadgets = ["Oppo A18", "Juicer", "Samsung M15", "Iron box", "Nokia 105"];
  const talk = "Customer says it went off during a power cut. Opened, cleaned and tested for ten minutes. Rang the customer about the price, waiting for a yes. ";
  return Array.from({ length: count }, (_, i) => {
    const n = (i * 7) % count; // they do not lie in any order
    const state = n < ready ? "ready" : n % 9 === 0 ? "waiting" : "given back";
    return {
      _id: `K-${String(count - n).padStart(4, "0")}`,
      token: 100 + ((n * 37) % 101),
      status: state,
      shelf: state === "waiting" ? null : `${"ABCD"[(n * 3) % 4]}-${1 + ((n * 5) % 9)}`,
      gadget: gadgets[n % 5],
      notes: talk.repeat(6 + (n % 4)),
    };
  });
}
