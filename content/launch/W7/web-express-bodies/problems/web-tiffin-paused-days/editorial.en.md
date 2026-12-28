## The idea

An id is a name for one thing. People keep it: in an open tab, in a message, on paper. If a new pause gets the id of a deleted one, an old Cancel button takes away the wrong person's pause. So the server must remember the last id it gave, apart from the list, which can shrink.

## Step by step

**1. Count in a variable.** What is imported cannot be given a new value, so copy `lastId` into your own `let last`. Add one before each new pause.

**2. Look before you delete.** `findIndex` answers `-1` when nothing fits. `splice(-1, 1)` counts from the end and takes the **last** pause away. So ask first:

```js
if (index === -1) return res.status(404).json({ error: "No such pause" });
```

**3. Say that it is done.** `204` means: all is well, and there is nothing to read. It never has a body, so end the answer with `end()`.

## Common mistakes

- **`splice` without looking at the index.** Two presses on Cancel, and someone else gets a tiffin on a day they are away.
- **The highest id plus one.** This works until the newest pause is deleted: then its id is given again.
- **`204` for an id nobody has.** Some APIs do this, but here the caller wants to know that nothing was found.
- **`res.status(204)` alone.** It sets the status and sends nothing, so the caller waits.

## The whole solution

[[code-tabs]]

At work, the database usually keeps this counter for you.
