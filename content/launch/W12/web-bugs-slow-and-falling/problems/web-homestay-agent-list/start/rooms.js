// Our old room program. It is asked with a function, and calls it a moment later with the room, or with undefined.
const rooms = [
  { name: "Deodar", price: 3200 },
  { name: "Burans", price: 2600 },
  { name: "Attic", price: 1800 },
];

export function findRoom(name, answer) {
  setTimeout(() => answer(rooms.find((room) => room.name === name)), 20);
}
