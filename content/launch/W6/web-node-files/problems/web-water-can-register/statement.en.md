Bhola notes how many water cans each block of Sarayu hostel has taken. Now a program keeps the register. **Finish `cans.js`.** Three runs, one after another:

```
node cans.js A 3
node cans.js B 2
node cans.js A 4
```

print `Block A: 3`, `Block B: 2` and `Block A: 7`, the block's total so far. After them two files lie beside `cans.js`. `cans.json`, the totals:

```json
{"A": 7, "B": 2}
```

and `log.txt`, a line for each run, oldest first:

```
A 3
B 2
A 4
```

**The rules**

- The words are always right: a block, then a whole number.
- **On the first day neither file is there.** The register is then empty.
- A block that is not yet in the register has taken 0 so far. The other blocks keep their totals.
- **`cans.json` can be broken**: its text is not whole JSON, such as `{"A": 5, "B"`, or it is empty. Then `cans.json` and `log.txt` stay exactly as they were, standard output stays empty, standard error gets the one line `Cannot read cans.json`, and the exit code is 1.

**From `node:fs/promises`:** `await appendFile(path, text)` adds the text at the end of a file and makes the file if it is not there. When `readFile` finds no file, it throws an error whose `code` is `"ENOENT"` (short for "no such entry"). The `Sync` functions of `node:fs` are just as right here.
