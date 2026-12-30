// This is the file you change. server.js calls it for every request.

export class Notes {
  constructor({ model }) {
    this.model = model; // await model(messages) is { answer, sources }
    this.notes = new Map(); // name -> its pieces, each { id, text }
  }

  // PUT /notes/:name
  put(name, text) {
    const pieces = [{ id: `${name}#1`, text }];
    this.notes.set(name, pieces);
    return { note: name, pieces };
  }

  // GET /notes/:name
  get(name) {
    if (!this.notes.has(name)) return { error: "no_such_note" };
    return { note: name, pieces: this.notes.get(name) };
  }

  // POST /ask
  async ask(question) {
    const all = [...this.notes.values()].flat().map((piece) => piece.text);
    const { answer } = await this.model([{ role: "user", text: `${question}\n${all.join("\n")}` }]);
    return { answer, sources: [] };
  }
}
