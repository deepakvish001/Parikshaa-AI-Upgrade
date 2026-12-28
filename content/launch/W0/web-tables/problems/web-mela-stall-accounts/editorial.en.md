## The idea

Not every row of a table does the same work. One row names the columns. Some rows hold the facts. One row sums them up. If all are written alike, a reader can take the sum for one more fact, and a stylesheet cannot tell them apart either. HTML has a wrapper for each kind.

## Step by step

**1. The head.** Wrap the first row in `<thead>`. Nothing inside it changes.

**2. The body.** Wrap the four stalls in one `<tbody>`. They are one group, so one wrapper is enough.

**3. The foot.** Cut the total row out of the middle and put it after `</tbody>`, in a part of its own:

```html
<tfoot>
  <tr>
    <th>Total</th>
    <td>1,870</td>
    <td>5,600</td>
  </tr>
</tfoot>
```

`Total` names the numbers beside it, so it is a `<th>`.

**4. What you get.** The CSS can now say `tfoot td` and paint only the total. When a long table is printed, many browsers repeat the head on every page. If more stalls come, they go into the body and the total stays last.

## Common mistakes

- **Only moving the row.** The total then stands last, but it is still a stall by its markup.
- **Writing `<tfoot>` before `<tbody>`.** The browser paints it at the bottom all the same, so the page looks right. But the file, and most screen readers, give the sum before the facts.
- **A `<tbody>` for each row.** Many bodies are allowed, but each one says "a new group starts here".

## The whole solution

[[code-tabs]]
