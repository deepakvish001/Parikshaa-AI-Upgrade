// The server calls these for every request. This file keeps the tables; rule.js says who sits where.
import { seatFor } from "./rule.js";

export class Seating {
  constructor({ db, printer }) {
    this.db = db;
    this.printer = printer;
  }

  // Called once, when the server starts.
  open() {
    this.db.run("DROP TABLE IF EXISTS rooms");
    this.db.run("DROP TABLE IF EXISTS students");
    this.db.run("CREATE TABLE IF NOT EXISTS rooms (room TEXT PRIMARY KEY, floor INTEGER NOT NULL, rows INTEGER NOT NULL, columns INTEGER NOT NULL, closed INTEGER NOT NULL DEFAULT 0)");
    // A seat belongs to one student, whatever the code above it does.
    this.db.run("CREATE TABLE IF NOT EXISTS students (student TEXT PRIMARY KEY, subject TEXT NOT NULL, ground INTEGER NOT NULL, room TEXT, seat TEXT, reason TEXT, UNIQUE (room, seat))");
  }

  // All of it or nothing. Nothing in `work` waits, so no other request comes between.
  together(work) {
    this.db.run("BEGIN");
    try {
      const out = work();
      this.db.run("COMMIT");
      return out;
    } catch (error) {
      this.db.run("ROLLBACK");
      throw error;
    }
  }

  // POST /rooms
  addRoom({ room, floor, rows, columns }) {
    const added = this.db.run("INSERT OR IGNORE INTO rooms (room, floor, rows, columns) VALUES (?, ?, ?, ?)", room, floor, rows, columns);
    return added === 0 ? { error: "room_exists" } : { room, floor, rows, columns };
  }

  // POST /students
  addStudents(students) {
    const names = new Set(students.map((s) => s.student));
    const known = this.db.all("SELECT student FROM students").some((s) => names.has(s.student));
    if (known || names.size < students.length) return { error: "student_exists" };
    this.together(() => {
      for (const { student, subject, ground = false } of students) {
        this.db.run("INSERT INTO students (student, subject, ground, reason) VALUES (?, ?, ?, 'not_seated_yet')", student, subject, ground ? 1 : 0);
      }
    });
    return { added: students.length };
  }

  // Gives a seat to everybody who has none and leaves all others where they are. Returns the new seats.
  fill() {
    const rooms = this.db.all("SELECT room, floor, rows, columns FROM rooms WHERE closed = 0");
    const students = this.db.all("SELECT * FROM students ORDER BY ground DESC, student");
    const subjectAt = new Map(students.filter((s) => s.room !== null).map((s) => [`${s.room} ${s.seat}`, s.subject]));
    const given = [];
    for (const one of students.filter((s) => s.room === null)) {
      const { room = null, seat = null, reason = null } = seatFor(one, rooms, subjectAt);
      this.db.run("UPDATE students SET room = ?, seat = ?, reason = ? WHERE student = ?", room, seat, reason, one.student);
      if (reason !== null) continue;
      subjectAt.set(`${room} ${seat}`, one.subject);
      given.push({ student: one.student, room, seat });
    }
    return given;
  }

  // The seats are in the file before the slow printer starts, so whoever asks meanwhile finds nothing left to print.
  async printed(given) {
    if (given.length > 0) await this.printer.print(given);
    return this.plan();
  }

  // POST /seating
  async seatAll() {
    return this.printed(this.together(() => this.fill()));
  }

  // GET /seating
  plan() {
    const students = this.db.all("SELECT student, room, seat, reason FROM students ORDER BY student");
    return {
      seats: students.filter((s) => s.room !== null).map(({ student, room, seat }) => ({ student, room, seat })),
      without: students.filter((s) => s.room === null).map(({ student, reason }) => ({ student, reason })),
    };
  }

  // POST /rooms/:room/close
  async closeRoom(room) {
    const [found] = this.db.all("SELECT closed FROM rooms WHERE room = ?", room);
    if (found === undefined) return { error: "no_such_room" };
    if (found.closed === 1) return { error: "already_closed" };
    return this.printed(this.together(() => {
      this.db.run("UPDATE rooms SET closed = 1 WHERE room = ?", room);
      this.db.run("UPDATE students SET room = NULL, seat = NULL WHERE room = ?", room);
      return this.fill();
    }));
  }
}
