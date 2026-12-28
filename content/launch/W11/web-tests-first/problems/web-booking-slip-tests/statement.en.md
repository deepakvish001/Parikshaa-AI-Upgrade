The courier office in Bengaluru writes each booking as one line of text: the id, the name, the pin code and the weight.

```text
BK204 | Asha Nair | 560001 | 1250
```

`slip.js` is given and right. It has two functions:

- `readSlip(line)` gives an object with exactly these four fields: `{ id: "BK204", to: "Asha Nair", pin: "560001", grams: 1250 }`.
- `pinsOf(lines)` takes a list of such lines and gives the list of their pin codes, such as `["560001", "682001"]`.

**Its rules**

- `id`, `to` and `pin` are text, without the spaces around them. A pin code is never a number.
- `grams` is a number.
- The pins stand in the order of the lines.
- The order of the fields inside the object is **not** promised.

**Finish `slip-test.js`.** The test in it looks at one field only. Write tests that hold **the whole object** of `readSlip` and **the whole list** of `pinsOf`. `assert` comes from `node:assert/strict`, which has more functions than `equal`.

**How your tests are checked.** They must be green with the right `slip.js`, and also with a `slip.js` that keeps the same rules but is written in another way. With each copy that breaks a rule, for example one that gives the pin as the number `560001`, at least one test must be red.
