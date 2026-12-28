## The idea

JSX can show an array of elements. So a list on the page is made in one move: take the array of data and turn each entry into an element. `map` does just that. Four entries give four lines, six give six, and you never count them yourself.

## Step by step

**1. The empty cast comes first.** Nothing else belongs on the poster then, so leave early:

```jsx
if (cast.length === 0) {
  return <p>Cast not decided yet</p>;
}
```

**2. One line for each entry.** The curly brackets hold plain JavaScript, and `map` gives back an array of `li` elements:

```jsx
{cast.map((entry) => (
  <li key={entry.id}>
    <b>{entry.part}</b>: {entry.actor}
  </li>
))}
```

There is a round bracket after the arrow, so the `li` is returned. With a curly bracket there you must write `return` yourself, or the list stays empty.

**3. What is `key`?** It gives each line a name of its own, so that React knows it again later. The entries have an `id` for this. The next problem shows what it is good for.

**4. The number** is `cast.length`. It comes from the same array, so it always fits the list.

## Common mistakes

- **Lines written by place**, `cast[0]` to `cast[3]`. It looks fine for four parts, and Bijli Gul has six.
- **`cast ? … : …` for the empty case.** An empty array still counts as true. Ask for its `length`.
- **`cast.length && …`.** When the length is 0, React draws that `0` on the poster. Write a real yes or no question: `cast.length > 0 && …`.

## The whole solution

[[code-tabs]]
