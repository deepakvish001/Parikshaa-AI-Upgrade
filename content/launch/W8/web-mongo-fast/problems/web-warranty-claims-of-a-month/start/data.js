// 118 days of warranty claims, from 10 November to 7 March, 13 on each day. Filled in once, if there are none.
const FIRST = Date.parse("2025-11-10T10:00:00+05:30");
const HOUR = 60 * 60 * 1000;
const NAMES = ["Farida Shaikh", "Joseph D'Souza", "Harpreet Kaur", "Tenzin Dolma", "Iyer, Meenakshi", "Bikash Das", 'Ramesh "Appu" Gowda', "Lalrinpuii"];
const brandOf = (i) => (i % 91 === 12 ? "Bajaj" : i % 5 < 3 ? "Vivo" : "Redmi");

export const claimsList = () =>
  Array.from({ length: 118 * 13 }, (_, i) => ({
    _id: `W-${1001 + ((i * 7) % 1534)}`,
    brand: brandOf(i),
    closedOn: new Date(FIRST + Math.floor(i / 13) * 24 * HOUR + Math.floor((i % 13) / 2) * HOUR),
    customer: NAMES[i % NAMES.length],
    part: `P-${10 + (i % 17)}`,
    amount: 150 + (i % 40) * 25,
  }));

export const partsList = () => Array.from({ length: 40 }, (_, i) => ({ _id: `P-${10 + i}`, name: `${["Folder display", "Charging board", "Battery", "Mixer jar"][i % 4]} ${i + 1}` }));

export async function fill(db) {
  await db.collection("claims").createIndex({ brand: 1, closedOn: 1, _id: 1 });
  if ((await db.collection("claims").findOne()) === null) await db.collection("claims").insertMany(claimsList());
  if ((await db.collection("parts").findOne()) === null) await db.collection("parts").insertMany(partsList());
}
