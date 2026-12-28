The reading room pins its book list to the wall. Each line of the file is a book: title, author, copies, pages, with `;` between. **Finish `shelf.js`** so that `node shelf.js books.txt` prints this on standard output:

```
Title         Author            Copies  Pages
Godan         Munshi Premchand       3    328
Malgudi Days  R. K. Narayan         12    264
Tamas         Bhisham Sahni          1    312
Raag Darbari  Shrilal Shukla         2    335
```

**The table**

- Headings first, then the books in the file's order.
- A column is as wide as its longest value, its heading included. There are **two spaces** between columns.
- `Title` and `Author` start at the left; `Copies` and `Pages` end at the right.
- No books: only headings.

**The input** is the file named, or standard input for `-` or no name. Line ends may be Windows ones, `\r\n`. Spaces around a field and empty lines do not count.

**A line is skipped** if it has not exactly four fields, one is empty, or copies or pages is not a whole number in digits. It leaves no trace in the table or its widths.

**Standard output is for the table alone:** `node shelf.js books.txt > wall.txt` goes to the printer. Standard error gets each skipped line, with its number in the file (empty lines count here) and its text, and always the total at the end:

```
line 3 skipped: Tamas; Bhisham Sahni
books: 2, skipped: 1
```

**Exit code:** **0**, or **3** if lines were skipped. A file that cannot be read: only `cannot read old.txt` on standard error, and **1**.
