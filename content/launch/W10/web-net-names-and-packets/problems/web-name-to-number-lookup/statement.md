The shops of a market have names on the internet. A computer needs an **address** such as `192.0.2.10`, so it looks the name up in the **DNS**, the internet's name book. Two kinds of records matter here:

- `A name address`: the name has this address.
- `CNAME name othername`: the name is only another name for `othername`; the answer is whatever `othername` leads to. A shop that got a new name keeps its old one this way.

**Write the function `answerNames(records, names)`.** `records` is an array of `[type, name, value]` in the order of the book, all strings. `names` is an array of the names people ask for. Return an array with one string for each asked name:

- As long as the name has a `CNAME` record, go on to its other name. When you reach a name with `A` records, the answer is **all** its addresses, in the order of the records, with one space between them.
- If you reach a name that has no record at all, the answer is `not found`.
- If the way comes back to a name it has already passed, it would never end: the answer is `loop`.

Names are compared **without looking at capital or small letters**, and one dot at the end of a name changes nothing here: `Tea.example.` and `tea.example` are the same name. This holds for every name, in the records and in the questions. Records may come in any order. A name has either one `CNAME` record or any number of `A` records, never both, and never the same address twice.

The program around your function reads the input and prints your strings, one a line.
