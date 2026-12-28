## The idea

The shelf and the answer are two views of one array. The array is not ours: it came as a prop, and the page keeps using it. So we make a new array for the answer and leave the given one alone. `filter` makes a new array. `sort` does not: it moves the entries of the array you call it on.

## Step by step

**1. Pick, then sort.**

```jsx
const cheap = books
  .filter((book) => book.price <= limit)
  .sort((a, b) => a.price - b.price);
```

After `filter` we hold an array of our own, and sorting that one harms nobody. When there is nothing to filter, copy first: `[...books].sort(…)`.

**2. Equal prices.** For Godan and Gitanjali the difference is 0. Then `sort` leaves them in the order they had, which is the order of the shelf.

**3. The empty answer.** Ask for the length and choose between the text and the list:

```jsx
{cheap.length === 0 ? (
  <p className="none">No book at this price</p>
) : (
  <ul id="cheap">…</ul>
)}
```

## Common mistakes

- **`books.sort(…).filter(…)`.** The shelf is sorted by price as well.
- **The same sort further down, in the JSX.** The shelf is drawn before it, so the first look is right. Press any button, and the shelf comes out in the wrong order.
- **`<` in place of `<=`.** Up to ₹90 includes a book for ₹90.
- **Dearest first, then `reverse()`.** This turns books of the same price round too.

## The whole solution

[[code-tabs]]
