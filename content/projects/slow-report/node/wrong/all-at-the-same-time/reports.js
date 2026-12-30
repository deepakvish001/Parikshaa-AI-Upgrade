// The monthly reports. server.js calls this for every request.

const IN_ONE_READ = 50;

// Whole numbers: what stands after the point is cut off. Nobody had a test: null.
const averageOf = (marks) => (marks.length === 0 ? null : Math.floor(marks.reduce((a, b) => a + b, 0) / marks.length));

const keyOf = (batch, month) => `${batch} ${month}`;

export class Reports {
  constructor({ register }) {
    this.register = register; // await students(batch), day(id, day), month(ids, month), save(id, day, marks)
    // Promises, not reports: whoever comes while one is being made waits for the same one.
    this.kept = new Map(); // batch and month -> the promise of a report
  }

  // GET /reports/:batch/:month, with a month like "2026-07"
  report(batch, month) {
    const key = keyOf(batch, month);
    if (!this.kept.has(key)) {
      const report = this.make(batch, month);
      this.kept.set(key, report);
      // An error is an answer for those who wait now, not for tomorrow. By then the place may hold a newer report.
      const drop = () => this.kept.get(key) === report && this.kept.delete(key);
      report.then((out) => out.error !== undefined && drop(), drop);
    }
    return this.kept.get(key);
  }

  async make(batch, month) {
    const students = await this.register.students(batch);
    if (students === undefined) return { error: "no_such_batch" };
    const rows = new Map(students.map(({ id }) => [id, []]));
    // One read after the other: the register belongs to everybody.
    const parts = [];
    for (let i = 0; i < students.length; i += IN_ONE_READ) parts.push(students.slice(i, i + IN_ONE_READ).map((s) => s.id));
    for (const part of await Promise.all(parts.map((ids) => this.register.month(ids, month)))) for (const row of part) rows.get(row.student).push(row);
    return this.write(batch, month, students.map(({ id, name }) => ({ name, rows: rows.get(id) })));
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
    // After the write, or a report made meanwhile would keep the old marks. `day` is "2026-07-05".
    this.kept.delete(keyOf(batch, day.slice(0, 7)));
    return {};
  }
}
