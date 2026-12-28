## The idea

`map` may give back one element for each stop, but here a stop is two rows. A `div` cannot stand between `tbody` and `tr`. A fragment can: it holds the two rows together and leaves nothing on the page. The key has to go on that fragment, as it is the outer thing that `map` gives back.

## Step by step

**1. Two rows, one key.** The short form `<>` takes no key, so use its long name:

```jsx
import { Fragment } from "react";

{stops.map((stop) => (
  <Fragment key={stop.id}>
    <tr className="stop">…</tr>
    <tr className="parcels">…</tr>
  </Fragment>
))}
```

React now knows each stop by its `id`. When the route turns round, it moves both rows, and the field moves with its text.

**2. The list in the list.** The second row has a `map` of its own, over `stop.parcels`, with the parcel's `id` as key.

**3. The numbers.** One small function adds up any list of parcels. Use it for a stop, and for all stops together:

```jsx
const all = stops.flatMap((stop) => stop.parcels);
```

## Common mistakes

- **`<>` outside and keys on the rows.** The fragments themselves have no key. React compares them by place, finds other rows inside, and builds them again. The typed text is gone.
- **The place as key.** The field stays where it was, so the remark now stands beside another shop.
- **Counting parcels, not boxes.** `all.length` is 6, but there are 13 boxes.
- **An empty `<ul>`** for Das Medical. Check the length first, then write `Only a visit`.

## The whole solution

[[code-tabs]]
