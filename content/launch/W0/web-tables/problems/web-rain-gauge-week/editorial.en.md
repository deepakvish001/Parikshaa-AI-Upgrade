## The idea

A line of text has one direction: you read it from start to end. The rain record has two. You may ask "what happened on Wednesday?" and go along a row, or "which day had the most rain?" and go down a column. When facts can be asked in both ways, they are a table.

## Step by step

**1. The box.** Write `<table>` and `</table>` under the heading. Everything goes between them.

**2. One line, one row.** Each old line becomes a `<tr>`. Six lines, six rows.

**3. One fact, one cell.** Cut the line at the dashes. The first row names the columns, so its cells are `<th>`:

```html
<tr>
  <th>Day</th>
  <th>Rain (mm)</th>
  <th>Sky</th>
</tr>
```

A day's facts are plain cells:

```html
<tr>
  <td>Monday</td>
  <td>12</td>
  <td>Cloudy</td>
</tr>
```

You never write "column" anywhere. The browser takes the second cell of every row and stands them under each other, so every row needs the same number of cells.

**4. Clear up.** Delete the old lines, or the page tells the week twice.

## Common mistakes

- **Bold text in a plain cell.** `<td><strong>Day</strong></td>` looks like a header, but it is not one. A screen reader cannot use it to name the column.
- **The whole line in one cell.** Then there is only one column and nothing lines up.
- **An empty cell for a dry day.** `0` is a measurement. Empty is a question.

## The whole solution

[[code-tabs]]
