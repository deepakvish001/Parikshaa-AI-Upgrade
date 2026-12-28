## The idea

Node had modules before JavaScript did. The old kind is called **CommonJS**: `require` brings something in, `module.exports` gives it out. The new kind is the one you know, `import` and `export`. Node decides for each file which kind it is, and `"type": "module"` in `package.json` says "new" for every `.js` file under it. So nothing in Raju's files broke; they are only being read in another way.

You will meet the old kind for years, so learn to read it. Most of it changes line by line.

## Line by line

| Old | New |
|---|---|
| `require("fs")` | `import { readFileSync } from "node:fs"` |
| `require("./rules")` | `import { isFree, rateFor } from "./rules.js"` |
| `require("./rates.json")` | `import rates from "./rates.json" with { type: "json" }` |
| `module.exports = fineFor` | `export default` |
| `module.exports.noteFor` | `export function noteFor` |
| `__dirname` | `import.meta.dirname` |

Then read what is left, slowly. Old files were not strict: `half = …` without `const` quietly made a variable for the whole program. A module is always strict, and the same line is an error:

```js
const half = Math.ceil(total / 2);
```

Node sees it only when it runs that line, and that needs a total of ₹100. A program that starts is not yet a program that works.

## Common mistakes

- **Trying one command and stopping.** Give each branch of the code one run: a free day, a big total, an unknown meal.
- **Pasting the JSON into the code**, because the import gave an error. Raju's next change to `rates.json` then does nothing.
- **Tidying on the way.** `rates[meal] || rates.dinner` is shorter, but `||` takes 0 for "missing", and a free breakfast costs ₹20. Move first, tidy later, in two separate steps.

## At work

Old and new live side by side. A module can `import` an old file, and today's Node lets `require` open most modules too, so a big project is moved a few files at a time.

## The whole solution

[[code-tabs]]
