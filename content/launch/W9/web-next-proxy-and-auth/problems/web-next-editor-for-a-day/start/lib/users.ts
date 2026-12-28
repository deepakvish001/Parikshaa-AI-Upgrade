export type Role = "reporter" | "editor";

export interface User {
  id: string;
  name: string;
  role: Role;
}

// Kept on globalThis: Next builds pages and routes apart, and each would have a list of its own.
const shared = globalThis as typeof globalThis & { nadipurUsers?: User[] };
const users = (shared.nadipurUsers ??= [
  { id: "lata", name: "Lata Pawar", role: "editor" },
  { id: "meera", name: "Meera Joshi", role: "editor" },
  { id: "irfan", name: "Irfan Shaikh", role: "reporter" },
]);

/** The person as the office knows them at this moment. */
export async function findUser(id: string): Promise<User | null> {
  const user = users.find((one) => one.id === id);
  return user ? { ...user } : null;
}

export async function setRole(id: string, role: Role): Promise<boolean> {
  const user = users.find((one) => one.id === id);
  if (user) user.role = role;
  return user !== undefined;
}
