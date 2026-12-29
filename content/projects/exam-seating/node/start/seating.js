// The server calls these for every request. What is behind them is yours: tables, rules, more files.

export class Seating {
  constructor({ db, printer }) {
    this.db = db; // db.run(sql, ...values) and db.all(sql, ...values)
    this.printer = printer; // await printer.print([{ student, room, seat }, ...])
  }

  // Called once, when the server starts.
  open() {}

  // POST /rooms
  addRoom({ room, floor, rows, columns }) {
    return { error: "not_written_yet" };
  }

  // POST /students. Each is { student, subject, ground }.
  addStudents(students) {
    return { error: "not_written_yet" };
  }

  // POST /seating
  async seatAll() {
    return { error: "not_written_yet" };
  }

  // GET /seating
  plan() {
    return { seats: [], without: [] };
  }

  // POST /rooms/:room/close
  async closeRoom(room) {
    return { error: "not_written_yet" };
  }
}
