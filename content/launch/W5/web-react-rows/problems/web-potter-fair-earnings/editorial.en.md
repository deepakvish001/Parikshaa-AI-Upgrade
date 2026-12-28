## The idea

A table has three parts, and each comes from the list in its own way. The head is always the same. The body is one row for each sale. The foot is one answer made from the whole list. Nothing has to be stored: the component works it all out each time it gets a list.

## Step by step

**1. The empty day first.** Leave early, and the rest can trust that there are rows:

```jsx
if (sales.length === 0) return <p className="empty">Nothing sold on {day}</p>;
```

**2. A row for each sale.** The key is the sale's own `id`, on the outer element that `map` gives back:

```jsx
{sales.map((sale) => (
  <tr key={sale.id}>
    <th scope="row">{sale.item}</th>
    <td>₹{sale.price * sale.sold}</td>
  </tr>
))}
```

With `scope="row"` a screen reader says "Water pot" before it reads `₹600`.

**3. The totals.** Start at 0 and add, sale by sale:

```jsx
const earned = sales.reduce((sum, sale) => sum + sale.price * sale.sold, 0);
```

A `for` loop inside the component is just as good. Put the result in `tfoot`, after the body.

## Common mistakes

- **A `th` without `scope`.** It looks the same, but nobody is told whether it heads the row or the column.
- **Adding all prices and all pieces, then multiplying.** Each price belongs to its own pieces. Multiply in the row, then add.
- **A total kept outside the component.** It is never 0 again, so Sunday also holds the money of Saturday.
- **`reduce` without the first value.** On an empty list it throws an error, and the whole page goes blank on Monday.

## The whole solution

[[code-tabs]]
