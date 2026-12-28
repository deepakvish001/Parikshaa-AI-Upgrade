export interface User {
  id: string;
  name: string;
}

const users: User[] = [
  { id: "meera", name: "Meera Joshi" },
  { id: "irfan", name: "Irfan Shaikh" },
  { id: "lata", name: "Lata Pawar" },
];

export async function findUser(id: string): Promise<User | null> {
  return users.find((user) => user.id === id) ?? null;
}
