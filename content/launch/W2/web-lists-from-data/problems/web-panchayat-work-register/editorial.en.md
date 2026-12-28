## The idea

The table and the total are both made from two things: the data and the chosen year. So write one function, `render`, that makes them **again from the start**. It never asks what the page showed before.

## Step by step

**1. Pick the works.** The date is text that begins with the year:

```js
const chosen = WORKS.filter((work) => work.date.startsWith(year.value));
```

**2. Write money.** `toLocaleString` knows the Indian commas, if you name the locale:

```js
`₹${amount.toLocaleString("en-IN")}`
```

**3. Write the date.** `new Date("2026-08-05")` is midnight in UTC. Say `timeZone: "UTC"` when you write it out too. Without that, a visitor in New York sees `4 Aug 2026`.

**4. Sum and draw.** `sum` starts at 0 inside `render`. `replaceChildren` takes the old rows away and puts the new ones in. For 2024 the list is empty, so the rows go and the sum stays 0. Only the note needs its own test.

**5. Call it twice.** Once at the start, and once in the `change` listener of the select.

## Common mistakes

- **`"en-US"` for money.** It gives `₹125,000`. With no locale at all, the answer depends on the visitor's machine.
- **`sum` outside the function.** After 2026, the year 2023 shows `₹3,30,350`, because the old `₹2,70,350` is still in it.
- **Two time zones for one date.** Midnight in India is still the evening before in UTC. Read in one and written in the other, 5 August becomes `4 Aug 2026`.
- **`innerHTML` for the name.** The browser takes `<lane 4>` for a tag, and only `Drain covers` is left. `textContent` keeps every character.

## The whole solution

[[code-tabs]]
