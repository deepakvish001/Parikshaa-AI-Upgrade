// This is the file you change. server.js calls it for every request.

export class Locker {
  constructor({ disk, quota }) {
    this.disk = disk; // await disk.write(key, bytes), await disk.remove(key), and disk.read(key) at once
    this.quota = quota; // how many bytes one student may have
  }

  // PUT /files/:student/:name. `bytes` is the body as it came (a Buffer). Gives { made: true }, made: false for a name that was there, or { error }.
  async put(student, name, bytes) {
    await this.disk.write(`${student}/${name}`, bytes);
    return { made: true };
  }

  // GET /files/:student/:name. Gives { bytes } or { error }.
  async get(student, name) {
    const bytes = this.disk.read(`${student}/${name}`);
    return bytes === null ? { error: "no_such_file" } : { bytes };
  }

  // DELETE /files/:student/:name. Gives {} or { error }.
  async remove(student, name) {
    return { error: "no_such_file" };
  }

  // GET /students/:student. Gives { student, used, quota, files: [{ name, size }] }.
  page(student) {
    return { student, used: 0, quota: this.quota, files: [] };
  }
}
