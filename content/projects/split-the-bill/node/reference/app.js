// This file is yours, and so are the files you add. server.js calls handle() for every request.
import * as groups from "./groups.js";
import { open } from "./tables.js";

const STATUS = {
  no_such_group: 404, no_such_member: 404, no_such_expense: 404,
  bad_amount: 400, bad_split: 400,
  group_exists: 409, not_settled: 409, member_left: 409,
};

const ROUTES = [
  ["POST", /^\/groups$/, 201, (_, body) => groups.addGroup(body)],
  ["GET", /^\/groups\/(\w+)$/, 200, ([group]) => groups.look(group)],
  ["GET", /^\/groups\/(\w+)\/settle$/, 200, ([group]) => groups.payments(group)],
  ["DELETE", /^\/groups\/(\w+)\/members\/(\w+)$/, 200, ([group, member]) => groups.leave(group, member)],
  ["POST", /^\/groups\/(\w+)\/payments$/, 201, ([group], body) => groups.pay(group, body)],
  ["POST", /^\/groups\/(\w+)\/expenses$/, 201, ([group], body) => groups.spend(group, body)],
  ["PUT", /^\/groups\/(\w+)\/expenses\/(\d+)$/, 200, ([group, id], body) => groups.change(group, Number(id), body)],
  ["DELETE", /^\/groups\/(\w+)\/expenses\/(\d+)$/, 200, ([group, id]) => groups.remove(group, Number(id))],
];

await open();

/** `path` is like "/groups/goa/expenses", `body` is the JSON that came, or {}. */
export async function handle({ method, path, body }) {
  for (const [verb, pattern, right, work] of ROUTES) {
    const found = verb === method && pattern.exec(path);
    if (!found) continue;
    try {
      return { status: right, body: await work(found.slice(1), body) };
    } catch (error) {
      if (error.refused === undefined) throw error;
      return { status: STATUS[error.refused], body: { error: error.refused } };
    }
  }
  return { status: 404, body: { error: "no_such_page" } };
}
