import { readText, writeText } from "./disk.js";

// Reads the file once, then answers from memory and writes the file after each change.
export function fileStore(path) {
  const ready = readText(path).then(JSON.parse).catch(() => ({ lastId: 0, books: [] }));

  let last = Promise.resolve();
  function save(notebook) {
    const text = JSON.stringify(notebook);
    last = last.then(() => writeText(path, text));
    return last;
  }

  return {
    async all() {
      return (await ready).books;
    },
    async find(id) {
      return (await ready).books.find((book) => book.id === id) ?? null;
    },
    async add({ title, price }) {
      const notebook = await ready;
      notebook.lastId += 1;
      const book = { id: notebook.lastId, title, price };
      notebook.books.push(book);
      await save(notebook);
      return book;
    },
    async remove(id) {
      const notebook = await ready;
      const at = notebook.books.findIndex((book) => book.id === id);
      if (at === -1) return false;
      notebook.books.splice(at, 1);
      await save(notebook);
      return true;
    },
  };
}
