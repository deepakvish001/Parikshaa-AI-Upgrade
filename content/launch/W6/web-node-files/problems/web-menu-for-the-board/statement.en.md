Every evening Raju writes the mess menu of Sarayu hostel into a text file, one dish a line: the name, a comma, a space, the price. The board at the door wants it in another form. **Finish `board.js`**, so that

```
node board.js menu.txt board.txt
```

reads `menu.txt`:

```
Jeera rice, 40
Dal tadka, 35
Tandoori roti, 6
```

and writes `board.txt`:

```
Tonight at the mess
Jeera rice: ₹40
Dal tadka: ₹35
Tandoori roti: ₹6
```

On the screen it prints one line:

```
Dishes on the board: 3
```

**The rules**

- The first word after `board.js` is the file to read, the second the file to write. Both can have other names.
- An empty line in the menu, in the middle or at the end, is no dish.
- Some names are written in Devanagari, as in `sunday.txt`. They reach the board unchanged.
- After a run the board holds this menu and nothing older. The menu file stays as it was.

**Two things from Node**, both from `node:fs/promises`:

- `await readFile(path, "utf8")` gives the whole text of a file. The disk keeps only bytes, which are numbers; `"utf8"` is the rule that turns them into letters. Run the starter to see a file without that rule.
- `await writeFile(path, text, "utf8")` makes the file if it is not there, and puts the text in place of all that was in it. `"utf8"` may be left out here.

`readFileSync` and `writeFileSync` from `node:fs` do the same without `await`. Here both ways are right.
