// Every route of the office. server.js puts guard(action) before each of them.
const bookings = [];
const dues = new Map([["B-310", 1800], ["C-118", 0], ["E-501", 2400]]);
const visitors = ["09:10 the gas agency", "09:25 a guest for B-310"];

export const doors = [
  { method: "get", path: "/hall", action: "hall:see", run: (req, res) => res.json(bookings) },
  { method: "post", path: "/hall", action: "hall:book", run: bookHall },
  { method: "get", path: "/dues", action: "dues:see", run: (req, res) => res.json(Object.fromEntries(dues)) },
  { method: "delete", path: "/dues/:flat", action: "dues:cancel", run: cancelDues },
  { method: "put", path: "/pump", action: "pump:switch", run: (req, res) => res.json({ pump: req.body?.pump }) },
  { method: "get", path: "/visitors", run: (req, res) => res.json(visitors) },
];

function bookHall(req, res) {
  const day = req.body?.day;
  if (typeof day !== "string" || day === "") return res.status(400).json({ error: "Send a day" });
  const booking = { day, flat: req.person.flat };
  bookings.push(booking);
  res.status(201).json(booking);
}

function cancelDues(req, res) {
  dues.set(req.params.flat, 0);
  res.sendStatus(204);
}
