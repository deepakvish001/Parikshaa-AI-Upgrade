// The database of the shop (SQLite, in memory). It is finished.
import { DatabaseSync } from "node:sqlite";
import { BOOKS } from "./books.js";

const file = new DatabaseSync(":memory:");
file.exec("CREATE TABLE books (id INTEGER NOT NULL UNIQUE, title TEXT NOT NULL, writer TEXT NOT NULL, price INTEGER NOT NULL)");
// As in most databases, LIKE tells a capital letter from a small one.
file.exec("PRAGMA case_sensitive_like = ON");

let made = 0;

export const db = {
  /** Runs one query. The rows, each an object. */
  all: (sql, ...values) => file.prepare(sql).all(...values).map((row) => ({ ...row })),

  /** A new book on the shelf. Its id. */
  add(title, writer, price) {
    file.prepare("INSERT INTO books (id, title, writer, price) VALUES (?, ?, ?, ?)").run(++made, title, writer, price);
    return made;
  },

  /** A database may keep its rows as it likes. This one is tidied after every search, and then they lie the other way round. */
  tidy() {
    file.exec("CREATE TEMP TABLE pile AS SELECT * FROM books ORDER BY rowid DESC; DELETE FROM books; INSERT INTO books SELECT * FROM pile ORDER BY rowid; DROP TABLE pile");
  },
};

for (const book of BOOKS) db.add(...book);
