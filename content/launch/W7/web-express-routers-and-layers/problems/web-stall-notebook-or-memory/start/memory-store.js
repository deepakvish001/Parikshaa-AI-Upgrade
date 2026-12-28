// Keeps the books in memory: quick, and all gone when the program ends.
export function memoryStore() {
  const books = [];
  let lastId = 0;

  return {
    async all() {
      return books.map((book) => ({ ...book }));
    },
    async find(id) {
      const book = books.find((one) => one.id === id);
      return book ? { ...book } : null;
    },
    async add({ title, price }) {
      lastId += 1;
      const book = { id: lastId, title, price };
      books.push(book);
      return { ...book };
    },
    async remove(id) {
      const at = books.findIndex((one) => one.id === id);
      if (at === -1) return false;
      books.splice(at, 1);
      return true;
    },
  };
}
