// This is the file you change. server.js calls it for every request.
import { createHash } from "node:crypto";

export class Locker {
  constructor({ disk, quota }) {
    this.disk = disk;
    this.quota = quota;
    this.students = new Map(); // student -> Map of name -> { key, size }
    this.uses = new Map(); // key -> how many names point at this content
    this.coming = new Map(); // key -> the bytes of an upload that is not on the disk yet
    this.onDisk = new Set(); // the keys the disk has
    this.busy = new Map(); // key -> the last work on it, a promise
  }

  names(student) {
    if (!this.students.has(student)) this.students.set(student, new Map());
    return this.students.get(student);
  }

  used(student) {
    return [...this.names(student).values()].reduce((n, file) => n + file.size, 0);
  }

  count(key, change) {
    this.uses.set(key, (this.uses.get(key) ?? 0) + change);
  }

  // Makes the disk agree with the count. Works on one content stand in line, so a slow clearing never meets a new writing.
  settle(key) {
    const work = async () => {
      const wanted = this.uses.get(key) > 0;
      if (wanted && !this.onDisk.has(key)) {
        await this.disk.write(key, this.coming.get(key));
        this.onDisk.add(key);
      }
      if (!wanted && this.onDisk.has(key)) {
        await this.disk.remove(key);
        this.onDisk.delete(key);
      }
      // Asked again: while the disk was clearing, a new upload may have come.
      if (this.onDisk.has(key) || this.uses.get(key) === 0) this.coming.delete(key);
    };
    const mine = (this.busy.get(key) ?? Promise.resolve()).then(work);
    this.busy.set(key, mine);
    return mine;
  }

  // PUT /files/:student/:name
  async put(student, name, bytes) {
    const names = this.names(student);
    const old = names.get(name);
    const there = this.uses.get(createHash("sha256").update(bytes).digest("hex")) > 0;
    if (!there && this.used(student) - (old?.size ?? 0) + bytes.length > this.quota) return { error: "over_quota" };
    const key = createHash("sha256").update(bytes).digest("hex");
    // The names and the counts change together, before anything waits. The disk follows.
    names.set(name, { key, size: bytes.length });
    this.coming.set(key, bytes);
    this.count(key, 1);
    if (old !== undefined) this.count(old.key, -1);
    await this.settle(key);
    if (old !== undefined) await this.settle(old.key);
    return { made: old === undefined };
  }

  // GET /files/:student/:name
  get(student, name) {
    const file = this.names(student).get(name);
    if (file === undefined) return { error: "no_such_file" };
    return { bytes: this.coming.get(file.key) ?? this.disk.read(file.key) };
  }

  // DELETE /files/:student/:name
  async remove(student, name) {
    const names = this.names(student);
    const file = names.get(name);
    if (file === undefined) return { error: "no_such_file" };
    names.delete(name);
    this.count(file.key, -1);
    await this.settle(file.key);
    return {};
  }

  // GET /students/:student
  page(student) {
    const files = [...this.names(student)].map(([name, { size }]) => ({ name, size }));
    files.sort((a, b) => (a.name < b.name ? -1 : 1));
    return { student, used: this.used(student), quota: this.quota, files };
  }
}
