import { setTimeout as wait } from "node:timers/promises";

// A real store keeps a slow hash of each password, never the password.
const USERS = new Map([
  ["asha@mail.example", { name: "Asha", password: "tulsi by the window" }],
  ["bilal@mail.example", { name: "Bilal", password: "two cups of chai" }],
]);
let count = 0;

/** Asha@Mail.example and asha@mail.example are one account. */
export const accountOf = (email) => email.trim().toLowerCase();

/** The person; false for a wrong password, null for an unknown email. All three take the same time. */
export async function checkPassword(account, password) {
  count += 1;
  await wait(20);
  const user = USERS.get(account);
  if (user === undefined) return null;
  return user.password === password && { name: user.name };
}

export const looked = () => count;
