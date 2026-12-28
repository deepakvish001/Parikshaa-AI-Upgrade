## The idea

State is not always better at the top. Whether a form is open, what is half written, what was saved: **only that one row needs it**. So it can live in the row. Then five rows have five of each, and nobody has to say which is whose.

What the page itself needs stays above: which slots there are, and the order of the rows.

## Step by step

**1. Move the three states down.** `open`, `draft` and `note` go into `SlotRow`. The row then needs two props: its place, and a function for Take out.

**2. Give each row a key of its own.**

```jsx
{rows.map((place) => (
  <SlotRow key={place.slot} place={place} onTakeOut={() => takeOut(place.slot)} />
))}
```

React keeps a row's state under its key. In the starter the key was the place in the list, and that did no harm, because the rows remembered nothing. Now they do. With the place as key, the state stays at place 1 while slot 12 moves to place 5.

**3. Sort a copy, while drawing.**

```jsx
const rows = order === "register" ? places
  : [...places].sort((a, b) => a[order] - b[order]);
```

`sort` changes the list it is called on. With the copy, `places` keeps the register's order, and **Register** has something to go back to.

## Common mistakes

- **`key={index}`.** It looks fine until a row above goes away. Then the words stand in the form of the next slot.
- **One `openSlot` in the page.** Better than one `open` for all, but only one form can be open, and the draft is still shared.
- **`places.sort(…)`.** The first order is lost for good.
- **The draft inside the form.** The form goes away when it closes, and its state goes with it. The row stays, so the draft belongs there.

## Another right way

If the page must know all the drafts, for a "Save all" button say, keep them above in one object by slot number. That is more code, and here nobody needs it.

## The whole solution

[[code-tabs]]
