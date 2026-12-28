## The idea

Remember only two things: the branch, which the select holds, and the number of the page, in `page`. Rows, range and buttons all follow from them. So the buttons change `page`, and `render` does the rest.

## Step by step

**1. Filter, then cut.** First the students of the branch, then the ten of this page:

```js
const start = (page - 1) * PAGE_SIZE;
const shown = chosen.slice(start, start + PAGE_SIZE);
```

`slice` stops at the end of the list by itself, so page 5 has 7 students.

**2. Count the pages.** `Math.ceil(chosen.length / PAGE_SIZE)` rounds up: 47 gives 5, 11 gives 2, 10 gives 1.

**3. Write the range.** People count from 1, so it begins at `start + 1`. It ends at `start + shown.length`, which is right for a short page too.

**4. Set the buttons.** `Next` is off when `page >= lastPage`. The `>=` matters for Mining: there `lastPage` is 0 and `page` is 1.

**5. A new branch starts at page 1.** Set `page = 1` before you draw.

## Common mistakes

- **`Math.floor` for the pages.** 47 gives 4. `Next` stops at seat 40, and seven students never find their name.
- **`Math.floor` plus one.** 47 gives 5, which is right, but 10 gives 2, and the second page is empty.
- **The page is kept.** From page 3 to Mechanical, the list is empty and the range says `Showing 21 to 20 of 11`.
- **Always ten more.** The last page then says `Showing 41 to 50 of 47`.

## The whole solution

[[code-tabs]]
