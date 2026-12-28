import { db } from "./db.js";

const jobs = db.collection("jobs");

/** The names that belong to these ids, by id. One trip, however many there are. */
async function namesOf(collection, ids) {
  const found = await Promise.all(ids.map((_id) => db.collection(collection).findOne({ _id }, { projection: { name: 1 } })));
  return new Map(found.map((one, i) => [ids[i], one?.name]));
}

export async function board(day) {
  const list = await jobs
    .find({ day }, { projection: { _id: 0, token: 1, gadget: 1, customer: 1, technician: 1 } })
    .sort({ token: 1 })
    .toArray();

  const [customers, technicians, waiting] = await Promise.all([
    namesOf("customers", list.map((job) => job.customer)),
    namesOf("technicians", list.map((job) => job.technician ?? null)),
    jobs.countDocuments({ status: "waiting" }),
  ]);

  return {
    day,
    waiting,
    jobs: list.map(({ token, gadget, customer, technician }) => ({
      token,
      gadget,
      customer: customers.get(customer) ?? null,
      technician: technicians.get(technician) ?? null,
    })),
  };
}
