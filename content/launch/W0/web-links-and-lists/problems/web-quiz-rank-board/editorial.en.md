## The idea

The number before an item is not text. The browser counts it. When the count is wrong, do not type a number: tell the list how to count. Then a new item in the middle moves all the numbers after it by itself.

## The cut list

Each `<ol>` knows only its own items. After the tea break a new one begins, so it says 1 again. `start="4"` is all it needs. The 5 comes by itself.

## Counting down

`reversed` counts down, and it ends at 1. For that the browser begins with the number of items: three items give 3, 2, 1. But here prizes 2 and 1 are not in the list. So we must say where to begin:

```html
<ol reversed start="5">
```

`reversed` changes only the numbers. The items stay in the order you wrote them.

## Two schools, one rank

| What you write in the five `<li>` | What the browser shows |
|---|---|
| no `value` | 1, 2, 3, 4, 5 |
| `value="2"` on the third | 1, 2, 2, 3, 4 |
| and `value="4"` on the fourth | 1, 2, 2, 4, 5 |

The middle line is the trap. The browser does not know about points. After `value` it simply adds one, so Teesta School would get rank 3, though three schools are ahead of it. In a `reversed` list the next item gets one **less** than the `value`.

## Common mistakes

- **`start` with the last number of the first list.** `start="3"` shows the 3 twice. `start` is the number of the *first item* in this list.
- **`reversed` alone.** Fine for a full list, wrong when some items are missing.
- **The items turned round by hand.** With `start="3"` and the items upside down, the numbers go 3, 4, 5, and the biggest prize is called first.
- **Typed numbers inside `<li>`.** Then the page shows two numbers, `2. 2. Nilgiri School`.

## The whole solution

[[code-tabs]]
