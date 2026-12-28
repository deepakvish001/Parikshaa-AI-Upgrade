// Rent in rupees for one month.
const rooms = [
  { name: "Neem Tree Room", kind: "Room for two", rent: 4500 },
  { name: "Terrace Corner", kind: "Single room", rent: 7500 },
  { name: "Shanti PG", kind: "Bed in a room of three", rent: 3500 },
  { name: "Library Lane", kind: "Single room, own bath", rent: 9000 },
  { name: "Old Well House", kind: "Room for two", rent: 6000 },
  { name: "Green Gate", kind: "Single room", rent: 8200 },
  { name: "Postbox Corner", kind: "Bed in a room of two", rent: 5000 },
  { name: "Banyan Studio", kind: "Room with a kitchen", rent: 12500 },
  { name: "Sunrise Floor", kind: "Whole floor for three", rent: 14000 },
  { name: "Tailor's Loft", kind: "Single room", rent: 6800 },
];

/** The <li> of one room, ready to go into the list. */
function roomCard(room) {
  const card = document.createElement("li");
  const name = document.createElement("strong");
  name.textContent = room.name;
  const kind = document.createElement("span");
  kind.className = "kind";
  kind.textContent = room.kind;
  const rent = document.createElement("span");
  rent.className = "price";
  rent.textContent = `₹${room.rent.toLocaleString("en-IN")}`;
  card.append(name, kind, rent);
  return card;
}
