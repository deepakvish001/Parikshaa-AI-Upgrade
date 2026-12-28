## The idea

The rows on the page hold what people typed. So never draw them again: put in **one** row or take out **one**, and leave the rest alone. After that, one function brings the numbers and buttons up to date.

## Step by step

**1. Copy the template.** Its `content` is not on the page, so make a copy and give it ids of its own:

```js
made += 1;
for (const label of copy.querySelectorAll("label")) {
  const field = copy.querySelector(`#${label.htmlFor}`);
  field.id = `${field.id}-${made}`;
  label.htmlFor = field.id;
}
```

`made` counts the rows that were **ever** made. It never goes down, so `name-3` cannot come a second time.

**2. Tidy up.** `tidy()` walks over the rows that are there now. The index gives the legend, the length decides which buttons are disabled.

**3. Then move the focus.** The pressed `Remove` button is gone, and the focus with it. So it goes to `Add passenger`. Call `tidy()` first: at 6 rows that button is still disabled, and a disabled button takes no focus.

**4. Read the rows.** `data.getAll("name")` gives all names in page order. Ages and berths stand at the same index, because every row has exactly one of each.

## Common mistakes

- **Drawing all rows again.** Asha is typed, a second row is added, and her name is gone.
- **The id from the number of rows.** Three rows, the first is removed, one is added: again row number 3, so `name-3` is there twice. A click on the new label `Name` now goes to the other row.
- **A number given only once.** Ravi leaves, and the page says `Passenger 1`, `Passenger 3`.
- **Only switching off.** After the sixth row `Add passenger` stays disabled, even with 5 rows.

## The whole solution

[[code-tabs]]
