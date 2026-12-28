The reading room pins its book list to the wall. The books are typed one per line: title, author, copies and pages, with `;` between them. **Finish `shelf.js`** so that it makes a list people can read. `node shelf.js books.txt` prints this on standard output:

```
Title         Author            Copies  Pages
Godan         Munshi Premchand       3    328
Malgudi Days  R. K. Narayan         12    264
Tamas         Bhisham Sahni          1    312
Raag Darbari  Shrilal Shukla         2    335
```

**The table**

- The headings come first, then the books in the order of the file.
- A column is as wide as its longest value, its heading included. There are **two spaces** between columns.
- `Title` and `Author` start at the left; `Copies` and `Pages` end at the right.
- No books: only the headings.

**The input** is the file named, or standard input for `-` or no name. Line ends may be Windows ones, `\r\n`. Spaces around a field and empty lines do not count.

**A line is skipped** if it has not exactly four fields, if one is empty, or if copies or pages is not a whole number in digits. It leaves no trace in the table, not even in a width.

**Standard output is for the table alone:** `node shelf.js books.txt > wall.txt` goes to the printer. Standard error gets each skipped line, with its number in the file (here empty lines count) and its text, and at the end always the total:

```
line 3 skipped: Tamas; Bhisham Sahni
books: 2, skipped: 1
```

**Exit code:** **0** if nothing was skipped, **3** if the table is there but lines were skipped. A file that cannot be read: `cannot read old.txt` on standard error, nothing else anywhere, and **1**.
