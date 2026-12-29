// Who may see a result, and who may change it. server.js calls this for every request.

/** What each role may change in a result it can see. */
const MAY_CHANGE = { student: [], teacher: ["marks", "note"], office: ["published"] };

export class Results {
  constructor({ data }) {
    this.data = data;
  }

  // The one place that says who sees what. Every way to a result goes through it.
  sees(who, result) {
    if (who.role === "office") return true;
    if (who.role === "teacher") return who.subjects.includes(result.subject);
    return result.student === who.id && result.published;
  }

  // What a person is shown of a result they may see: named fields, so that a new one is hidden until somebody adds it here.
  shown(who, { id, student, subject, marks, published, note }) {
    return who.role === "student" ? { id, student, subject, marks } : { id, student, subject, marks, published, note };
  }

  // A result this person may see. One they may not is as if it were not there.
  find(who, id) {
    const result = this.data.one(id);
    return result !== undefined && this.sees(who, result) ? result : undefined;
  }

  // GET /results, with ?student= and ?subject= if they were asked for (else undefined).
  list(who, { student, subject }) {
    const results = this.data
      .all()
      .filter((r) => this.sees(who, r))
      .filter((r) => student === undefined || r.student === student)
      .filter((r) => subject === undefined || r.subject === subject)
      .map((r) => this.shown(who, r));
    return { results, total: results.length };
  }

  // GET /results/:id
  one(who, id) {
    const result = this.find(who, id);
    if (result === undefined) return { error: this.data.one(id) === undefined ? "no_such_result" : "not_allowed" };
    return this.shown(who, result);
  }

  // PATCH /results/:id. `fields` is the body as it came.
  change(who, id, fields) {
    if (this.find(who, id) === undefined) return { error: this.data.one(id) === undefined ? "no_such_result" : "not_allowed" };
    const names = Object.keys(fields);
    if (names.length === 0 || !names.every((name) => MAY_CHANGE[who.role].includes(name))) return { error: "not_allowed" };
    return this.shown(who, this.data.change(id, fields));
  }
}
