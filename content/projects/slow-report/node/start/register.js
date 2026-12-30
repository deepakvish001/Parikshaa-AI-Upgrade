// The register of the coaching centre. It is finished. It is slow, and the whole centre asks it, so it counts its reads.
import { setTimeout as moment } from "node:timers/promises";

const BATCHES = new Map([["weekend", [["w1", "Riya"], ["w2", "Aman"], ["w3", "Zoya"]]]]);
const days = new Map(); // "w1 2026-07-05" -> { present, marks }: marks is null on a day without a test

for (const [day, student, present, marks] of [
  ["2026-06-07", "w1", true, 55], ["2026-06-07", "w2", true, 91], ["2026-06-14", "w1", true, 60], ["2026-06-14", "w2", false, null],
  ["2026-07-05", "w1", true, 78], ["2026-07-05", "w2", false, null], ["2026-07-12", "w1", true, null], ["2026-07-12", "w2", true, 40],
  ["2026-07-19", "w1", false, null], ["2026-07-26", "w1", true, 81], ["2026-07-26", "w2", false, null],
]) days.set(`${student} ${day}`, { present, marks });

// Two batches that are open every day in June and July, with a test on each fifth day.
for (const [batch, size] of [["morning", 12], ["evening", 120]]) {
  const students = Array.from({ length: size }, (_, i) => [`${batch[0]}${i + 1}`, `Student ${i + 1}`]);
  BATCHES.set(batch, students);
  for (const [i, [id]] of students.entries())
    for (const [month, length] of [["06", 30], ["07", 31]])
      for (let d = 1; d <= length; d++) {
        const present = ((i + 1) * d) % 7 !== 0;
        days.set(`${id} 2026-${month}-${String(d).padStart(2, "0")}`, { present, marks: present && d % 5 === 0 ? 30 + ((i + 1) * 7 + d * 3) % 70 : null });
      }
}

export class StoreDown extends Error {}

let count = { lists: 0, reads: 0, most: 0 }, now = 0, down = false;

const read = async (find) => {
  count.reads += 1;
  count.most = Math.max(count.most, ++now);
  await moment(10);
  now -= 1;
  if (down) throw new StoreDown();
  return find();
};

export const register = {
  /** One read: the students of a batch, [{ id, name }]. Undefined if there is no such batch. */
  students(batch) {
    count.lists += 1;
    return read(() => BATCHES.get(batch)?.map(([id, name]) => ({ id, name })));
  },

  /** One read: { present, marks } of one student on one day, or undefined. */
  day: (id, day) => read(() => days.get(`${id} ${day}`)),

  /** One read: every day of a month that is written down for these students, [{ student, day, present, marks }]. At most 50 students. */
  month(ids, month) {
    if (ids.length > 50) throw new Error("at most 50 students in one read");
    return read(() => ids.flatMap((id) => [...Array(31).keys()].map((d) => `${month}-${String(d + 1).padStart(2, "0")}`).filter((day) => days.has(`${id} ${day}`)).map((day) => ({ student: id, day, ...days.get(`${id} ${day}`) }))));
  },

  /** Writes down the marks of a test. Whoever reads before it is done gets the old ones. */
  async save(id, day, marks) {
    await moment(100);
    days.set(`${id} ${day}`, { present: true, marks });
  },

  // For the server.
  has: (batch, id) => BATCHES.get(batch)?.some(([one]) => one === id) ?? false,
  counted: () => count,
  countAnew(isDown) {
    [count, down] = [{ lists: 0, reads: 0, most: 0 }, isDown];
  },
};
