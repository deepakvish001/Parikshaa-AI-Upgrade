import { db } from "./db.js";

const branches = ["Kurla", "Sion", "Vashi"];
const states = ["given back", "waiting", "ready", "in work", "given back"];
const technicians = ["Suresh Pillai", "Imran Qureshi", "Deepa Rawat", "Sanjib Boro", "Lhamo Bhutia", "Mahesh Gowda"];
const brands = ["Bajaj", "Philips", "Prestige", "Realme", "Redmi", "Samsung", "Vivo"];
const day = 24 * 3600000;

/** 1500 jobs, a new one every three hours. The same first number gives the same jobs. */
export function makeJobs(first) {
  return Array.from({ length: 1500 }, (_, k) => {
    const i = first + k;
    const takenOn = new Date(Date.UTC(2025, 9, 1) + i * 3 * 3600000);
    return {
      _id: "K-" + (10000 + i),
      branch: branches[(i * 7 + (i >> 4)) % 3],
      status: states[(i * 3 + (i >> 3)) % 5],
      technician: technicians[(i * 5 + (i >> 2)) % 6],
      brand: brands[(i * 11 + (i >> 5)) % 7],
      bill: 150 + ((i * 617) % 1500) * 10,
      takenOn,
      promised: new Date(takenOn.getTime() + (1 + ((i * 13) % 6)) * day + i * 1000),
    };
  });
}

/** Puts them into an empty collection. */
export async function fill() {
  const jobs = db.collection("jobs");
  if ((await jobs.countDocuments()) === 0) await jobs.insertMany(makeJobs(Number(process.env.FIRST_JOB)));
}
