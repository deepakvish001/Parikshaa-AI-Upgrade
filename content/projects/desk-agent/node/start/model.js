// A made-up model. It is finished: it answers by these fixed plans, so the same question always goes the same way. No key, no internet.
// Like a real one it remembers nothing. All it knows is in the messages it is given.
import { setTimeout as moment } from "node:timers/promises";

const NUMBERS = { seven: 7, twelve: 12 };
const owes = (roll, r) => {
  if (r.error === undefined) return `Roll ${roll} owes ${r.due}.`;
  return r.error === "no_such_roll" ? `There is no roll ${roll}.` : `The fee desk did not answer for roll ${roll}.`;
};
const booked = (roll, time, r) => (r.error === undefined ? `Roll ${roll} has the slot at ${time}.` : "The slot desk did not answer. Ask them before you book again.");

// What it does in its first turn, its second, ... A text is an answer, a list is calls. `r` holds the results so far: "2a" is the first call of turn 2.
const PLANS = [
  [/^hello/i, () => "Hello. Ask me about fees, rooms and slots."],
  [/^what does roll (\d+) owe/i, (turn, r, n) => (turn === 1 ? [["fee_due", { roll: Number(n) }]] : owes(n, r["1a"]))],
  [/^what does roll ([a-z]+) owe/i, (turn, r, word) => {
    if (turn === 1) return [["fee_due", { roll: word }]];
    if (turn === 2) return r["1a"].error === "bad_args" && r["1a"].arg === "roll" ? [["fee_due", { roll: NUMBERS[word] }]] : owes(word, r["1a"]);
    return owes(NUMBERS[word], r["2a"]);
  }],
  [/^what does (\w+) owe/i, (turn, r, name) => {
    if (turn === 1) return [["find_student", { name }]];
    if (r["1a"].error !== undefined) return `I know no ${name}.`;
    return turn === 2 ? [["fee_due", { roll: r["1a"].roll }]] : owes(r["1a"].roll, r["2a"]);
  }],
  [/^what do rolls (\d+) and (\d+) owe/i, (turn, r, a, b) => (turn === 1 ? [["fee_due", { roll: Number(a) }], ["fee_due", { roll: Number(b) }]] : `${owes(a, r["1a"])} ${owes(b, r["1b"])}`)],
  [/^fee and room of roll (\d+)/i, (turn, r, n) => (turn === 1 ? [["fee_due", { roll: Number(n) }], ["room_of", { roll: Number(n) }]] : `${owes(n, r["1a"])} The room is ${r["1b"].room}.`)],
  [/^ask the principal about roll (\d+)/i, (turn, r, n) => {
    if (turn === 1) return [["ask_principal", { roll: Number(n) }]];
    if (turn === 2) return r["1a"].error === "no_such_tool" ? [["fee_due", { roll: Number(n) }]] : "The principal said nothing.";
    return owes(n, r["2a"]);
  }],
  [/^book any slot for roll (\d+)/i, (turn, r, n) => {
    if (turn === 1) return [["book_slot", { roll: Number(n) }]];
    if (turn === 2) return r["1a"].error === "bad_args" && r["1a"].arg === "time" ? [["book_slot", { roll: Number(n), time: "16:15" }]] : "Something is booked, and nobody knows when.";
    return booked(n, "16:15", r["2a"]);
  }],
  [/^book (\S+) for roll (\d+)/i, (turn, r, time, n) => (turn === 1 ? [["book_slot", { roll: Number(n), time }]] : booked(n, time, r["1a"]))],
  [/^add up the fees of rolls (\d+) to (\d+)/i, (turn, r, from, to) => {
    const roll = Number(from) + turn - 1;
    return roll <= Number(to) ? [["fee_due", { roll }]] : `Together they owe ${Object.values(r).reduce((n, x) => n + x.due, 0)}.`;
  }],
  [/^look in every room/i, (turn) => [["room_of", { roll: turn }]]],
  [/^/, () => "I do not know."],
];

export async function model(messages) {
  await moment(5);
  if (messages[0]?.role !== "user") throw new Error("the first message is the user's");
  const results = {};
  let turn = 1;
  let open = [];
  for (const m of messages.slice(1)) {
    if (m.role === "tool") {
      if (!open.includes(m.id)) throw new Error(`nobody asked for the result ${m.id}`);
      open = open.filter((id) => id !== m.id);
      results[m.id] = m.result;
    } else if (m.role === "model" && open.length === 0) {
      open = m.calls.map((c) => c.id);
      turn += 1;
    } else break;
  }
  if (open.length > 0) throw new Error(`the call ${open[0]} has no result`);
  const question = messages[0].text;
  const [pattern, plan] = PLANS.find(([p]) => p.test(question));
  const reply = plan(turn, results, ...pattern.exec(question).slice(1));
  return typeof reply === "string" ? { say: reply } : { calls: reply.map(([tool, args], i) => ({ id: `${turn}${"abc"[i]}`, tool, args })) };
}
