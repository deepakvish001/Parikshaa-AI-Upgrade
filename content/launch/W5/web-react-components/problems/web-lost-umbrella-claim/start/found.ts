export interface Found {
  id: string;
  name: string;
  /** Where and when it was found. */
  where: string;
}

export const found: readonly Found[] = [
  { id: "umbrella", name: "Black umbrella", where: "Platform 2, Monday" },
  { id: "tiffin", name: "Steel tiffin", where: "Waiting room, Tuesday" },
  { id: "scarf", name: "Red scarf", where: "Ticket window, Tuesday" },
  { id: "book", name: "Physics book", where: "Overbridge, Thursday" },
];
