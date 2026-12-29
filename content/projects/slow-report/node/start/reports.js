// The monthly reports. server.js calls this for every request.

const daysOf = (month) => Array.from({ length: 31 }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);

// Whole numbers: what stands after the point is cut off. Nobody had a test: null.
const averageOf = (marks) => (marks.length === 0 ? null : Math.floor(marks.reduce((a, b) => a + b, 0) / marks.length));

export class Reports {
  constructor({ register }) {
    this.register = register; // await students(batch), day(id, day), month(ids, month), save(id, day, marks)
    this.kept = new Map(); // batch -> its report
  }

  // GET /reports/:batch/:month, with a month like "2026-07"
  async report(batch, month) {
    if (this.kept.has(batch)) return this.kept.get(batch);
    const students = await this.register.students(batch);
    if (students === undefined) return { error: "no_such_batch" };
    const rows = await Promise.all(students.map(({ id }) => this.rowsOf(id, month)));
    const report = this.write(batch, month, students.map(({ name }, i) => ({ name, rows: rows[i] })));
    this.kept.set(batch, report);
    return report;
  }

  // Every day of the month that is written down for a student: [{ present, marks }]
  async rowsOf(id, month) {
    const rows = [];
    for (const day of daysOf(month)) {
      const row = await this.register.day(id, day);
      if (row !== undefined) rows.push(row);
    }
    return rows;
  }

  // The numbers. `students` is [{ name, rows }].
  write(batch, month, students) {
    const marksOf = (rows) => rows.map((r) => r.marks).filter((m) => m !== null);
    return {
      batch,
      month,
      average: averageOf(students.flatMap((s) => marksOf(s.rows))),
      students: students.map(({ name, rows }) => {
        const marks = marksOf(rows);
        return { name, present: rows.filter((r) => r.present).length, average: averageOf(marks), best: marks.length === 0 ? null : Math.max(...marks) };
      }),
    };
  }

  // POST /marks/:batch
  async mark(batch, student, day, marks) {
    await this.register.save(student, day, marks);
    return {};
  }
}
