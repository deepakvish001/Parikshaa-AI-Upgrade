import { readText, writeText } from "./disk.js";

// Keeps the books in the file at `path`, as {"lastId": 2, "books": [...]}.
export function fileStore(path) {
  async function load() {
    try {
      return JSON.parse(await readText(path));
    } catch (error) {
      if (error.code === "ENOENT") return { lastId: 0, books: [] };
      throw error;
    }
  }

  // One change at a time: read, change and write, and only then the next one.
  let last = Promise.resolve();
  function change(work) {
    const mine = last.then(async () => {
      const notebook = await load();
      const result = work(notebook);
      await writeText(path, JSON.stringify(notebook));
      return result;
    });
    last = mine.catch(() => {});
    return mine;
  }

  return {
    async all() {
      await last;
      return (await load()).books;
    },
    async find(id) {
      const books = await this.all();
      return books.find((book) => book.id === id) ?? null;
    },
    async add({ title, price }) {
      return change((notebook) => {
        notebook.lastId += 1;
        const book = { id: notebook.lastId, title, price };
        notebook.books.push(book);
        return book;
      });
    },
    async remove(id) {
      return change((notebook) => {
        const at = notebook.books.findIndex((book) => book.id === id);
        if (at === -1) return false;
        notebook.books.splice(at, 1);
        return true;
      });
    },
  };
}
