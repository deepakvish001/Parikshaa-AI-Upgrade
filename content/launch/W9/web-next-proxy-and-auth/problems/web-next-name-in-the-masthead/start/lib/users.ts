export interface User {
  id: string;
  name: string;
  ward: string;
  saved: string[];
}

const users: User[] = [
  { id: "meera", name: "Meera Joshi", ward: "Ghat", saved: ["Boat race on the first Sunday", "Old Bazaar gets its lamps back"] },
  { id: "irfan", name: "Irfan Shaikh", ward: "Mill Colony", saved: ["Three new books in the reading room"] },
];

export async function findUser(id: string): Promise<User | null> {
  return users.find((user) => user.id === id) ?? null;
}
