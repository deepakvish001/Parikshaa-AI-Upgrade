// Who may see a result, and who may change it. server.js calls this for every request.

export class Results {
  constructor({ data }) {
    this.data = data; // data.all(), data.one(id), data.change(id, fields)
  }

  // GET /results, with ?student= and ?subject= if they were asked for (else undefined).
  // `who` is { id, role, subjects }: role is "student", "teacher" or "office"; subjects are a teacher's.
  list(who, { student, subject }) {
    const all = this.data.all();
    const wanted = student ?? (who.role === "student" ? who.id : undefined);
    const results = all
      .filter((r) => wanted === undefined || r.student === wanted)
      .filter((r) => subject === undefined || r.subject === subject)
      .filter((r) => who.role !== "teacher" || student !== undefined || who.subjects.includes(r.subject));
    return { results, total: all.length };
  }

  // GET /results/:id
  one(who, id) {
    const result = this.data.one(id);
    if (result === undefined) return { error: "no_such_result" };
    return result;
  }

  // PATCH /results/:id. `fields` is the body as it came.
  change(who, id, fields) {
    const result = this.data.one(id);
    if (result === undefined) return { error: "no_such_result" };
    if (who.role === "student") return { error: "not_allowed" };
    return this.data.change(id, fields);
  }
}
