Raju's program counts the fines for meals that were booked and not eaten. Two of its files are old. The new `package.json` says `"type": "module"`, so Node now reads every `.js` file as a module, and the old words stop it. **Turn `mess/fines.js` and `mess/rules.js` into modules.** Everything else is ready.

```
node desk.js 2026-11-02 2026-11-03:lunch 2026-11-08
```

```
2026-11-02 dinner: ₹20
2026-11-03 lunch: ₹15
2026-11-08 dinner: no fine
Total: ₹35
Pay Raju before Sunday.
```

| Old word | What it does |
|---|---|
| `require("./rules")` | Brings in what another file gives; the ending may be left out. A `.json` file gives its data |
| `module.exports = x` | `x` is what this file gives. In a module: the default export |
| `module.exports.name = y` | Gives `y` too, under a name |
| `__dirname` | The folder of this file |

In a module, JSON comes in with `import data from "./data.json" with { type: "json" }`, and every variable must be declared.

**What the program does must stay the same:** a day in `free-days.txt` has no fine, a word without a meal means dinner, a meal that is not in `rates.json` costs as much as dinner, and `noteFor` gives the same three notes. Raju changes `rates.json` and `free-days.txt`.

Another way to say which kind a file is: `.mjs` is always a module, `.cjs` always the old kind. Here the names stay.
