## The idea

Both shelves search and choose in the same way, but a book looks nothing like a cycle. So the work stays in `Shelf`, and the look comes from the page as a function. `children` can be a function like any other value. React does not call it, you do.

## Step by step

**1. The search is worked out at every draw.**

```jsx
const wanted = search.trim().toLowerCase();
const found = items.filter((item) => textOf(item).toLowerCase().includes(wanted));
```

`Shelf` never asks for `title` or `model`. It asks `textOf`, so it can hold things it has never heard of.

**2. Call the function for each thing.**

```jsx
<li key={item.id}>
  {children(item, { chosen, choose: () => setChosenId(chosen ? null : item.id) })}
</li>
```

The page gets the facts it needs to draw: is it chosen, and how do I choose it. `choose` already knows its item. So `onClick={choose}` works too, though React then hands it the click event.

**3. The key goes on the `li`.** That is the outermost element of each round, and it is yours. The seller button in the drawing has its own state. With `item.id` as the key, React keeps that state with the book when the books above it are gone.

**4. Remember the `id`, not the place.** The third cycle is the second one after a search. Its `id` stays `c3`.

## Common mistakes

- **`key={i}`.** Open the seller of Malgudi Days and search for `narayan`: now The Guide shows an open seller.
- **`choose: setChosenId`.** The page would have to know that an `id` is wanted. It calls with nothing, and nothing is chosen.
- **One search for all.** State made outside the component is the same for both shelves. With `useState` inside, each shelf has its own.

## The whole solution

[[code-tabs]]
