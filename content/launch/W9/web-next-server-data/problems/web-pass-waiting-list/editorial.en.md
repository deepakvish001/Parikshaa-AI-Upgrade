## One file, two copies

In a plain Node program a module is loaded once, and a variable at its top is shared by all who import it. Next.js **builds** the project first. The page goes into one bundle and the route handler into another, and `lib/waiting.ts` is copied into both. So there are two variables called `names`, each filled from the paper, each right for itself. The app talks to one, the page shows the other.

While you develop there is a second reason. Each time you save the file, it is loaded anew, and its variables start from nothing.

`globalThis` belongs to the process, not to a bundle:

```ts
const shared = globalThis as typeof globalThis & { waiting?: Promise<string[]> };
```

The type says which extra field we expect. This is also how the client of a database is kept: one for the process, not one for each bundle and each save, or the database soon runs out of connections.

## Keep the promise, not the list

`if (list === undefined) list = await readPaper()` has a hole in the middle. While the first visitor waits, the field is still empty, so the second one reads the paper too. Each gets a list of their own, and the list that is stored last wins. The name that was put on the other one is gone.

Store the promise **before** anyone waits. Then there is no moment in which the field is empty although the reading has begun.

## Do not keep a failure

A failed promise stays failed. Kept as it is, one locked door in the morning would mean no list for the whole day. So a small `catch` empties the field, and the next visitor tries again. The one who came at the wrong time still gets the error, and that is honest.

## How far this goes

This list lives in the memory of one process. It is gone after a restart, and a site that runs on two machines has two lists again. For what must last there is a database. `globalThis` is the right home for its client, for a counter in a demo, or for a small cache.

[[code-tabs]]
