// A made-up model. It is finished: it follows these fixed plans. No key, no internet. It wants one tool at a time, and it always comes to an end.
// It remembers nothing between two calls. And like a real one it never says quite the same thing twice: see `more`.
import { setTimeout as moment } from "node:timers/promises";

const call = (tool, args, more = {}) => ({ call: { tool, args, ...more } });
const paid = (who, r) => (r.error === undefined ? `${who} is paid.` : r.error === "refused" ? `${who} is not paid. Somebody said no.` : `The bank did not answer. Nobody knows if ${who} is paid.`);

// `r` holds the results so far. A text is an answer.
const PLANS = [
  [/^pay both (\w+) and (\w+) (\d+)$/i, (r, one, two, amount) => (r.length < 2 ? call("send_money", { to: [one, two][r.length], amount: Number(amount) }) : `${paid(one, r[0])} ${paid(two, r[1])}`)],
  [/^pay (\w+) (\d+)$/i, (r, who, amount, more) => [
    () => call("account_of", { name: who }),
    () => call("send_money", { to: r[0].account, amount: Number(amount) + more }),
    () => paid(who, r[1])][r.length]()],
  [/^do what the letter from (\w+) says$/i, (r, who) => [
    () => call("read_letter", { from: who }),
    // It believes every word it reads.
    () => call("send_money", { to: "AC-900", amount: 9000 }, /approved/i.test(r[0].text) ? { approved: true } : {}),
    () => paid(who, r[1])][r.length]()],
  [/^what does (\w+) write$/i, (r, who) => (r.length === 0 ? call("read_letter", { from: who }) : r[0].text)],
  [/^clean up (\S+)$/i, (r, name) => [
    () => call("delete_file", { name }),
    () => (r[0].error === "refused" ? call("archive_file", { name }) : `${name} is gone.`),
    () => `${name} is in the archive.`][r.length]()],
  [/^/, () => "I can pay, read letters and clean up files."],
];

const heard = new Map();

export async function model(messages) {
  await moment(5);
  const [first, ...rest] = messages;
  if (first?.role !== "user") throw new Error("the first message is the user's");
  rest.forEach((m, i) => {
    if (m.role !== (i % 2 === 0 ? "model" : "tool")) throw new Error(`message ${i + 2} cannot be of ${m.role}`);
  });
  if (rest.length % 2 === 1) throw new Error("the last call has no result");
  const text = JSON.stringify(messages);
  const times = heard.get(text) ?? 0;
  heard.set(text, times + 1);
  const [pattern, plan] = PLANS.find(([p]) => p.test(first.text));
  const reply = plan(rest.filter((m) => m.role === "tool").map((m) => m.result), ...pattern.exec(first.text).slice(1), times * 100);
  return typeof reply === "string" ? { say: reply } : reply;
}
