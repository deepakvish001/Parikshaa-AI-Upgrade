Every `<ol>` begins at 1 and counts up. On this quiz page that is wrong. Three attributes change it:

- `start="8"` on the `<ol>`: the first item is number 8.
- `reversed` on the `<ol>`, with no value: the numbers go **down**. Without `start`, a list of three goes 3, 2, 1.
- `value="20"` on an `<li>`: this item is 20, the next ones count on from there.

```html
<ol start="8">
  <li>Shown as 8</li>
  <li>Shown as 9</li>
  <li value="20">Shown as 20</li>
  <li>Shown as 21</li>
</ol>
```

**In `index.html`:**

1. **`Five rounds`:** the tea break cuts the list in two. Give the second `<ol>` a `start`, so it goes on with 4 and 5.
2. **`Prizes, from the last to the first`:** the three items must show 5, 4, 3. Give this `<ol>` `reversed` and `start`. The items keep their order.
3. **`Rank board`:** turn the five typed lines into one `<ol>` that shows 1, 2, 2, 4, 5. Two schools with 85 points are both 2, and nobody is 3. Put a `value` on each `<li>` where the browser would count wrong.

Rules:

- No number is typed before a name: `<li>Kaveri School <b>90</b></li>`. The points stay in their `<b>`.
- Use `value` only in the rank board. An extra, right one there is fine.
- The first list stays as it is.

Example: `Buzzer round` now has a 4 before it, but no 4 in its text.
