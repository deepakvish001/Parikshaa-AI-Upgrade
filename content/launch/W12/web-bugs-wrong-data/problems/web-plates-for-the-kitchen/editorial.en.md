## What we saw

Salim adds 5 to 10 and gets 105. Imran adds 5 to 250 and gets 255. We put the two requests side by side:

```
POST /api/functions/1/more   {"plates":"5"}   200   … "plates":"105"
POST /api/functions/5/more   {"plates":5}     200   … "plates":255
```

There is one small difference: the quote marks. The page sends `"5"`, which is text. The phone sends `5`, which is a number. Even the answer shows it: `"105"` has quote marks too.

## What to ask next

Who makes text out of a number? Nobody. A form field **always** gives text, whatever the person types. The page sends it as it is.

And what was there before? `data/functions.json` tells us:

```json
{ "id": 1, … "plates": "10" },
{ "id": 5, … "plates": 250 }
```

So both kinds are in the file, and one line in `routes/functions.js` meets them all:

```js
found.plates += plates;
```

With two numbers `+` adds. If one side is text, it joins: `"10" + "5"` is `"105"`.

The strange order on the board has the same root. `lib/board.js` asks `a.plates > b.plates`. Two texts are compared letter by letter, as in a dictionary: `"100"` comes before `"20"` because `1` comes before `2`, and `"9"` is the last of them. No error, no `500`: only wrong plates.

## The repair

Let only numbers in, at each door. There are three. The file, in `readAll`:

```js
return list.map((one) => ({ ...one, plates: Number(one.plates) }));
```

And the two routes that take a count, after `isCount` has said yes:

```js
found.plates += Number(plates);
```

The new function gets `plates: Number(plates)` in the same way. Now `+` adds, `>` compares numbers, two equal counts are really equal, and every answer holds a number. `lib/board.js` needs no change.

## Repairs that only look right

- **`Number(plates)` on one side only.** The old 10 is still text: `"10" + 5` is `"105"` again.
- **`parseInt` in the answer.** The answer looks clean, `105` without quote marks, and it is as wrong as before. The mistake was made when it was saved.
- **Refusing text with `400`.** The phones work, and the page in three kitchens stops.
- **Sorting with `a.plates - b.plates` and nothing more.** Minus makes numbers by itself, so the order looks right. But two functions with 20 plates now stand as they were saved, and not by name.

## How to see it sooner

- Read the JSON with its quote marks. `"5"` and `5` look the same on a page, and not in the network panel.
- What comes from a form, an address or an old file is text until you change it. Check it **and** change it in the same place. Here `isCount` said "this is a count", and everybody believed that it was a number.
- Test with 9, 10 and 100. With 10, 20 and 30 a dictionary gives the right order too.
- Old rows stay old. When you repair the way in, ask what is already in the file.

[[code-tabs]]
