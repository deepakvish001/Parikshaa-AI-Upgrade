// Puts the shop's jobs into an empty collection, the same ones each time.
export async function fill(db) {
  const jobs = db.collection("jobs");
  if ((await jobs.countDocuments()) === 0) await jobs.insertMany(makeJobs(Number(process.env.JOBS ?? 1200)));
}

function makeJobs(count) {
  const names = ["Farida Shaikh", "Gurpreet Singh", "Lakshmi Menon", "Biren Hazarika", "Nasreen Khan", "Chetan Solanki", "Pema Lhamo", "Sudha Reddy", "Arjun Mahato"];
  const gadgets = ["Redmi Note 13", "Philips mixer", "Nokia 105", "Table fan", "Samsung M15", "Hand blender", "Electric kettle"];
  return Array.from({ length: count }, (_, i) => {
    const n = (i * 7) % count; // they do not lie in the order they came
    const customer = (n * n) % 311;
    return {
      _id: `K-${String(n + 1).padStart(4, "0")}`,
      phone: String(9820010000 + customer * 7),
      name: names[customer % names.length],
      gadget: gadgets[n % gadgets.length],
      takenOn: new Date(Date.UTC(2025, 5, 2, 4, 30) + n * 95 * 60 * 1000),
    };
  });
}
