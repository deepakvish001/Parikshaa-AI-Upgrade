**Finish `office/letter.js`**: it prints a hostel letter with the right address on top, from whichever folder it is started.

```
node office/letter.js bhola "Please bring 6 cans on Monday."
```

must print the letterhead, one empty line, then who it is for and the text:

```
Sarayu Hostel
14 River Road, Nashik 422001

To: Bhola, water cans
Please bring 6 cans on Monday.
```

**The rules**

- The right letterhead is the file **beside the program**, `office/letterhead.txt`. The `letterhead.txt` outside `office` holds the old address and stays there for old papers.
- The letter is the same **whichever folder the program is started from**.
- When the address changes again, only `office/letterhead.txt` is changed. It may then have more lines.
- `people.js` turns the short name into the full one. A name that is not on its list is printed as it was typed: `To: Tenzin`.

**Two things from Node**

- `import.meta.dirname` is the folder in which **this file** lies, as text, such as `/home/meera/hostel/office`.
- `join` puts the parts of a path together with the right slashes: `join("/home/meera", "photos", "gate.txt")` gives `/home/meera/photos/gate.txt`. It comes from Node's own module `node:path`, as `readFileSync` comes from `node:fs`. A name with `node:` is a part of Node; a name with `./` is a file of yours.
