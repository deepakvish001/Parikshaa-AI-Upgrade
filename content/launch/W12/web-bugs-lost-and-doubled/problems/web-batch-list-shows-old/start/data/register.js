// The register of the classes. It is kept on an old computer in the office: the long morning list takes its time.
import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

const FILE = "data/students.json";
const MORNING_MS = Number(process.env.MORNING_MS ?? 90);
let reads = 0;

export const BATCHES = [
  { id: "morning", title: "Morning batch", time: "7:00 to 9:00" },
  { id: "evening", title: "Evening batch", time: "17:00 to 19:00" },
  { id: "weekend", title: "Weekend batch", time: "Sunday, 9:00 to 13:00" },
];

const load = async () => JSON.parse(await readFile(FILE, "utf8"));
const save = (students) => writeFile(FILE, JSON.stringify(students, null, 2));

export const readings = () => reads;

export async function readBatch(batch) {
  reads += 1;
  await wait(batch === "morning" ? MORNING_MS : 10);
  const students = await load();
  return students.filter((student) => student.batch === batch).sort((a, b) => a.roll - b.roll);
}

export async function findStudent(roll) {
  const students = await load();
  return students.find((student) => student.roll === roll);
}

export async function addStudent(name, batch) {
  const students = await load();
  const student = { roll: Math.max(0, ...students.map(({ roll }) => roll)) + 1, name, batch };
  await save([...students, student]);
  return student;
}

export async function moveStudent(roll, batch) {
  const students = await load();
  const student = students.find((one) => one.roll === roll);
  student.batch = batch;
  await save(students);
  return student;
}
