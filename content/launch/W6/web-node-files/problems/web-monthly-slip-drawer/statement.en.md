All fee slips of Sarayu hostel land in one drawer. Every evening Meera Nair wants them put away by month. **Write `putAway(folder)` in `tidy.js`.** The read-only `drawer.js` fills the folder `drawer` from `slips.json` on its first run, awaits your function, and prints each file that is there, with its text:

```
node drawer.js
Put away: 3
kept/2026-11/03-a12.txt: Rent ₹4500
kept/2026-11/17-a12.txt: Mess ₹1800
kept/2026-12/01-b07.txt: Rent ₹4500
rules.txt: Keep every slip
```

**The rules**

- A slip's name is a date, a room and `.txt`: `2026-11-03-a12.txt`. It **moves** to `kept/2026-11/03-a12.txt` inside the drawer, its text unchanged.
- A name that ends in `.tmp` is a scan that broke off. It is **removed**.
- Everything else stays, such as `rules.txt` or `2026-menu.txt`. So does all that lies in folders of the drawer.
- `putAway` gives back how many slips it moved, and prints nothing.
- **It runs every evening.** Slips kept before stay. New ones, the words after `drawer.js`, can be of any month, or there are none.

**From `node:fs/promises`**

| Call | Does |
|---|---|
| `readdir(folder)` | gives the names in a folder, files and folders |
| `mkdir(path)` | makes a folder; with `{ recursive: true }` after the path, also those missing on the way |
| `rename(from, to)` | moves a file; the folder it goes to must be there |
| `rm(path)` | removes a file |

The `Sync` functions of `node:fs` are just as right.
