Torn books wait in a box until somebody mends them. **Finish `repairs.js`**, the tool that keeps count, **and `package.json`**. The usage text and a first `list` are there.

| Call | What it does and prints |
|---|---|
| `add "Godan" --by Meera` | Notes one book: `Added 1: Godan`. With `--urgent` it is urgent |
| `list` | The books not done, one on each line in the file's order: `1 Godan (Meera)`, or `2 Tamas (Ravi) URGENT` |
| `list --all` | The done ones too, with ` done` at the end: `2 Tamas (Ravi) URGENT done` |
| `done 2` | Marks it: `Done 2: Tamas` |
| `--help` | Prints `USAGE` |

An empty list prints nothing. After `--` a title may begin with a dash: `add --by Ravi -- "-2 Degrees"`.

| Exit code | When |
|---|---|
| **0** | All went well |
| **1** | It could not be done: no book has this id, it was done before, or `repairs.json` is not JSON |
| **2** | Wrongly called: no command or an unknown one; an option that **this** command does not have; no `--by`; not exactly one title or id; an id that is not a whole number |

With 1 and 2, standard error gets one line in your own words, standard output nothing, and `repairs.json` stays **exactly** as it was.

**Between runs** all is kept in `repairs.json`. No file yet is an empty list. Its form:

```json
{"nextId": 2, "repairs": [{"id": 1, "title": "Godan", "by": "Meera", "urgent": false, "done": false}]}
```

A new book gets `nextId`, which then grows by 1. Old books are sometimes cut out of the file, and an id is never used again.

**As a command:** in `package.json`, `bin` gives `repairs.js` the name `repairs`, and the file's first line is `#!/usr/bin/env node`.
