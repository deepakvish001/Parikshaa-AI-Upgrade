## The idea

In a timetable, one time means nothing alone. `12:27` needs two more words: which trip, and which stop. We see them by looking up and to the left. A screen reader finds them only if those cells are **header cells**, so a table is about naming its rows and columns.

## Step by step

**1. The frame.** A `<table>` holds a `<caption>` first, then `<thead>`, then `<tbody>`. The caption is the table's name. It is read out before the cells, so people know whether they want to go in.

**2. The column headers.** The stops sit in the `<thead>` as `<th scope="col">`. `scope="col"` says: I name everything below me.

**3. The row headers.** The trip's name is also a header, but it looks sideways:

```html
<tr>
  <th scope="row">Noon</th>
  <td>12:15</td>
  <td>12:27</td>
  <td>12:45</td>
</tr>
```

Now the cell in the middle is read as "Noon, Library, 12:27".

**4. The day with no bus.** On Sunday there is one fact for all three stops, so there is one cell. `colspan="3"` makes it as wide as three:

```html
<tr>
  <th scope="row">Sunday</th>
  <td colspan="3">No bus</td>
</tr>
```

Count the columns in every row: 1 + 3 is still 4, so the rows stay equal.

## Common mistakes

- **Bold text in a `<td>`.** `<strong>Noon</strong>` looks like a header, but it is only a loud plain cell.
- **Empty cells to fill the row.** A screen reader stops on each one and says "blank". The reader cannot know whether a time is missing or there is no bus.
- **A wrong `colspan`.** With `2` the last column has a hole. Give cells a border while you work, and such holes show at once.
- **A heading in place of the caption.** It is near the table, but not a part of it.

## The whole solution

[[code-tabs]]
