## A table before any code

A strong candidate asks three questions of each part, aloud: who is it for, how old may it be, how long does it take?

| Part | For whom | Age | Time |
|---|---|---|---|
| Headlines | everybody | until something is published | short, but asked by the whole town |
| Greeting, saved list | one reader | none | short |
| River | everybody | none | long |

Each row has its own answer: keep the first, read the second, let the third come later. Most trouble comes from giving one answer to the whole page.

## What may be kept

`unstable_cache` puts the result of a function into one box for all visitors. The label on the box is made from the code of the function, your key words and the arguments. A value that the function merely sees from outside is not on the label. So a function that reads the headlines and, by the way, `readSaved(reader.id)` gives Meera's list to Irfan. In your own browser you never see this, because you are only one reader. Always test with two.

The way out is not a longer label. A list kept for each reader is safe, but it is old as soon as they save a story. Keep the headlines alone, and read the rest.

## Two doors, two functions

This is where version 16 wants care.

- In the server action, `updateTag("headlines")` ends the old entry at once. The next visitor waits for the new one.
- In a route handler `updateTag` throws. There it is `revalidateTag("headlines", { expire: 0 })`, with the same effect.
- `revalidateTag("headlines", "max")` is what the docs recommend for most cases. It marks the entry as old, gives it once more to the next visitor, and reads the new one behind their back. It is a good choice for a blog, and wrong for this brief. When you try it, your second look is already right, so it is easy to miss.

Publish first, then tell the cache. The other way round, a visitor in between fills the box with the old list.

## The slow part

`await` in the page stops the whole page. Moved into a component of its own inside `Suspense`, the same `await` stops only that component. React sends the page with the waiting text and pushes the answer after it, in the same response. Put the boundary around the river alone: around everything, the first piece is one lonely sentence.

The two short reads do not need each other, so `Promise.all` starts them together.

[[code-tabs]]

## Say this at the end

Where Cache Components are switched on, version 16 recommends `"use cache"` with `cacheTag` in place of `unstable_cache`; the table stays the same. When two visitors come at the same moment to an empty box, both may read the store. Say so, and ask whether that matters. The box also lives on one server: with several, they need a shared cache handler.

With more time: an error boundary around the river, so that a silent office does not take the page along, and a test with two readers that runs at each change.
