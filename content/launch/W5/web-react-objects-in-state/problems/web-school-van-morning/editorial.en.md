## The idea

About each child there is one question: in the van or not? A `Set` of ids answers it. It holds each id once, and it remembers the order in which they came. That is the order the seats need. Everything else on the page can be worked out from it.

One rule goes with it. React looks whether you gave it another `Set`. If you add to the old one and hand it back, it is the same `Set`, and nothing is drawn.

## Step by step

**1. The state is the set.**

```jsx
const [inVan, setInVan] = useState(new Set());
```

**2. Copy, change the copy, set the copy.**

```jsx
const next = new Set(inVan);
if (next.has(child.id)) next.delete(child.id);
else next.add(child.id);
setInVan(next);
```

An id that is taken out and added again stands at the end, as the page wants it.

**3. All of a stop in one go.**

```jsx
setInVan(new Set([...inVan, ...stop.children.map((child) => child.id)]));
```

Those who are in come first, so they keep their places. An id that comes twice is held once.

**4. Work out the two lists.** The seats follow the set, the missing ones follow the page:

```jsx
const seated = [...inVan].map((id) => children.find((child) => child.id === id));
const missing = children.filter((child) => !inVan.has(child.id));
```

## Common mistakes

- **`inVan.add(child.id)` and then `setInVan(inVan)`.** Same set, no new page. The tap seems lost.
- **`setInVan` in a loop.** Each round starts from the `inVan` of this draw, not from the round before. Only the last child of the stop gets in.
- **All of a stop turns each child round.** With an empty van it looks right. With Meher in already, it puts her out.
- **Seats made with `children.filter`.** The names are right, but in the order of the page and not in the order they got in.

## The whole solution

[[code-tabs]]
