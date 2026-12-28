import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "reporter" | "editor";
}

interface Account extends User {
  salt: Buffer;
  hash: Buffer;
}

function account(user: User, password: string): Account {
  const salt = randomBytes(16);
  return { ...user, salt, hash: scryptSync(password, salt, 32) };
}

// Demo people. Their passwords stand here only so that you can try the site: a real site keeps the hashes alone.
const shared = globalThis as typeof globalThis & { nadipurAccounts?: Account[] };
const accounts = (shared.nadipurAccounts ??= [
  account({ id: "meera", name: "Meera Joshi", email: "meera@nadipur.example", role: "reporter" }, "river-boat-lamp"),
  account({ id: "irfan", name: "Irfan Shaikh", email: "irfan@nadipur.example", role: "reporter" }, "yellow-bus-stop"),
  account({ id: "lata", name: "Lata Pawar", email: "lata@nadipur.example", role: "editor" }, "mango-tree-bell"),
]);

const nobody = account({ id: "", name: "", email: "", role: "reporter" }, "nobody");

const publicPart = ({ id, name, email, role }: Account): User => ({ id, name, email, role });

export async function findUser(id: string): Promise<User | null> {
  const found = accounts.find((one) => one.id === id);
  return found ? publicPart(found) : null;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const found = accounts.find((one) => one.email === email.trim().toLowerCase());
  return found ? publicPart(found) : null;
}

/** The person, or null when the e-mail is unknown or the password is wrong. Both take the same time. */
export async function checkPassword(email: string, password: string): Promise<User | null> {
  const found = accounts.find((one) => one.email === email.trim().toLowerCase());
  const { salt, hash } = found ?? nobody;
  const same = timingSafeEqual(scryptSync(password, salt, 32), hash);
  return found && same ? publicPart(found) : null;
}
