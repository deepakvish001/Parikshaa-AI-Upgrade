## The idea

An order is made of answers to one question: **of these two books, which comes first?** Give a full answer, for equal books too, and the order is the same every time. The rest is care: who may name the field, and whose list is being moved.

## Step by step

**1. Which field?** Take off one minus, then look the name up in a short list of allowed names. An order is information. Whoever sorts by `cost` sees which books the stall got cheaply, though no `cost` stands in the answer.

```js
const ALLOWED = ["price", "title", "year"];
if (!ALLOWED.includes(field)) { /* 400 */ }
```

`includes` compares whole values, so `constructor`, an empty text and the list you get from a `sort` sent twice all fail by themselves.

**2. Equal first.** When both values are the same, the `id` decides, and the minus has no say:

```js
if (x === y) return a.id - b.id;
const up = x < y ? -1 : 1;
return down ? -up : up;
```

Why bother? As soon as this list is cut into pages, books of equal price in a loose order can stand on two pages or on none.

**3. Titles in small letters.** For `<`, every capital comes before every small letter, so `atlas` would land behind `Zoology`.

**4. Sort a copy.** `sort` moves the list it is called on, and `books` lives as long as the server. `[...list].sort(…)` or `toSorted` leaves the footpath alone.

## Common mistakes

- **`reverse()` for the minus.** It turns the equal books around as well.
- **`field in book`.** This allows whatever a book happens to have, today `cost`, tomorrow a phone number. It even says yes to `constructor`.
- **Sorting in place.** You see nothing on the first request; the next buyer does.

In a database the same rule reads "order by price descending, id ascending", and there too the field name must come from your list, never straight from the caller.

## The whole solution

[[code-tabs]]
