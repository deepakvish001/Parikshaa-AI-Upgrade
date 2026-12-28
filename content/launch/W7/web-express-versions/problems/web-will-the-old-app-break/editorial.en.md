## The idea

Look at the table again: the two columns are mirror images. That is no accident. In a request the **old app** writes and the **new server** reads. In a response the **new server** writes and the **old app** reads. So there is only one question: *can the reader understand everything that the writer may send?* We write it once and swap the two sides.

## Step by step

**1. `faults` walks along the shape**, not along the answer. For an object it looks at each named field: missing and `required` is a fault, missing and not `required` is fine, there means: go in. For a list it goes into every item. What the shape does not name is never met, so it is never a fault.

**2. The type of a value.** `typeof null` is `"object"`, and so is `typeof []`. Give both a name of their own before you compare:

```js
if (value === null) return "null";
if (Array.isArray(value)) return "array";
```

**3. One comparison for both directions.** `misfits(sent, read, place)` lists where the reader does not understand the writer:

```js
...misfits(before.request, after.request, "request"),
...misfits(after.response, before.response, "response"),
```

Inside it again walks along what is **read**. The reader needs a field that the writer does not promise: a break. The reader knows only some values and the writer may send others: a break.

**4. The two answers.** The office keeps `fare` as text, as many old tables do, and `notice` as `null` when there is none. The file promises an integer, and a field that is either a text or not there. The answer is mended, not the file: apps were written after the file.

## Common mistakes

- **The same rules for both sides.** "A field that is gone breaks the app" is true for an answer. The server that no longer reads a field hurts nobody.
- **`typeof` alone.** A list passes as an object, and `null` leads to a crash one line later.
- **Only the first item of a list.** The fault is in the second bus, on the day of the demo.
- **`enum` seen as a detail.** A new value in an answer is the change that breaks most quietly: the app has no picture and no word for it.

At work such a file is written in OpenAPI, whose shapes look much like ours, and a tool compares the old with the new one before each merge. Now you know what it looks for.

## The whole solution

[[code-tabs]]
