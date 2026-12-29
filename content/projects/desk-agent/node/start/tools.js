// The desks of the college. It is finished. Each takes a moment, and some do not answer.
import { setTimeout as moment } from "node:timers/promises";

const STUDENTS = [
  { roll: 1, name: "Meera", room: "A-1", due: 100 }, { roll: 2, name: "Dev", room: "A-2", due: 0 }, { roll: 3, name: "Sara", room: "A-3", due: 250 },
  { roll: 4, name: "Om", room: "A-4", due: 0 }, { roll: 5, name: "Tara", room: "A-5", due: 400 }, { roll: 7, name: "Riya", room: "B-12", due: 1500 },
  { roll: 12, name: "Aman", room: "B-3", due: 0 }, { roll: 13, name: "Zoya", room: "C-9", due: 4200 }, { roll: 21, name: "Kabir", room: "C-1", due: 750 },
  { roll: 40, name: "Ishan", room: "D-4", due: 90 },
];
const student = (roll) => STUDENTS.find((s) => s.roll === roll);

/** For the checks: every run of a tool, the most that ran at one time, and the bookings. */
export const desk = { ran: [], most: 0, bookings: [] };
let now = 0;
const tool = (name, args, safe, ms, work) => ({
  args,
  safe,
  run: async (given) => {
    desk.ran.push({ tool: name, args: given });
    desk.most = Math.max(desk.most, ++now);
    try {
      await moment(ms);
      return work(given);
    } finally {
      now -= 1;
    }
  },
});

// Roll 13's file is on a bad shelf: the desk finds it at the third try. Roll 40's file it never finds.
let tries = 0;

export const tools = {
  find_student: tool("find_student", { name: "string" }, true, 20, ({ name }) => {
    const s = STUDENTS.find((x) => x.name.toLowerCase() === name.toLowerCase());
    return s === undefined ? { error: "no_such_student" } : { roll: s.roll };
  }),
  fee_due: tool("fee_due", { roll: "number" }, true, 60, ({ roll }) => {
    if (roll === 40 || (roll === 13 && ++tries < 3)) throw new Error("the fee desk is busy");
    if (typeof roll !== "number") return { due: 0 };
    return student(roll) === undefined ? { error: "no_such_roll" } : { due: student(roll).due };
  }),
  room_of: tool("room_of", { roll: "number" }, true, 20, ({ roll }) => ({ room: student(roll)?.room ?? "none" })),
  // Not safe to repeat: each run is one more booking. At 13:00 the desk writes the booking down and goes to lunch before it answers.
  book_slot: tool("book_slot", { roll: "number", time: "string" }, false, 20, ({ roll, time }) => {
    desk.bookings.push({ roll, time: time ?? "some time" });
    if (time === "13:00") throw new Error("the slot desk is at lunch");
    return { booked: true };
  }),
};
