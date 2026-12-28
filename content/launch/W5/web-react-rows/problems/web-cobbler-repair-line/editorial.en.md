## The idea

When the list changes, React compares the new rows with the old ones. Without a `key` it can only go by place: the first row stays the first row. It writes the new name into it, but the text that Ramdin typed belongs to the field, and the field stays where it was. A `key` gives each row a name. Then React finds row 42 again, wherever it stands now, and its field comes along.

## Step by step

**1. Find a name that belongs to the pair.** It must not change, and no other pair may have it. That is `pair.id`.

**2. Put it on the outermost element** that `map` returns. Here that is the `li`:

```jsx
{pairs.map((pair) => (
  <li key={pair.id}>
    <PairCard pair={pair} />
  </li>
))}
```

React compares the children of the `ol`, and those are the `li` elements. So they need the names.

**3. The empty line.** Return early when nobody waits:

```jsx
if (pairs.length === 0) {
  return <p className="empty">No pair is waiting</p>;
}
```

## Common mistakes

- **The key on `PairCard`.** The `li` elements still go by place. The first `li` finds a card with another name inside, throws the old card away and makes a new one. Now the note is not wrong, it is gone.
- **`key={index}`.** This is the place again, only written down. After the first pair leaves, the Brown sandals have the key 0 and get the field of the Red heels.
- **No text for the empty line.** `map` on an empty array gives nothing, so the page looks broken.

## The whole solution

[[code-tabs]]
