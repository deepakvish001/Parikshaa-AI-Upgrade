## What we saw

Two reports, and both times a list that does not belong there. That sounds like one bug. The network panel says that they are two. First Kabir:

```
PUT /api/students/3/batch           {"roll":3,"name":"Kabir Khanna","batch":"evening"}
GET /api/batches/morning/students   [ … {"roll":3,"name":"Kabir Khanna"} … ]
GET /api/students/3                 {"roll":3,"name":"Kabir Khanna","batch":"evening"}
```

The page draws what it gets, so it is not to blame here. The server gives two answers about one student.

## What to ask next

**Where does each answer come from?** `/api/students/3` reads the register. The list comes from `lib/lists.js`, where a list is read once and kept in a `Map`. That is a cache, and a good one: the register is slow. But whoever keeps a copy must also say when it is out of date. A new student does say so, with `forget(...)`. A move never does. A restart empties the memory, and that is why Kabir was right the next day.

**Now the quick clicks.** For Mrs. Rao every single answer is right. What matters is the time, in milliseconds after the page was ready:

```
 13   asks for morning
 43   asks for evening
 62   evening is here: Deven, Gauri
111   morning is here: Asha, Bilal, Kabir, Mary
```

The answers do not come in the order of the questions. Morning was asked first and came last, and the page draws whatever comes. The heading had been changed at once, on the click, so the two no longer agree. Later the morning list is in memory and comes quickly: that is why only the first one in the morning sees it.

## The repair

After a move, two lists are untrue, the old one and the new one. In `routes/students.js`:

```js
const moved = await moveStudent(student.roll, batch);
forget(student.batch);
forget(batch);
```

This stands after the `await`. Before it, somebody could ask in between, and the old list would be kept once more.

On the page, `showStudents` remembers for whom it asked, and looks again when the answer is here:

```js
const batch = chosen;
const students = await ask(`/api/batches/${batch.id}/students`);
if (batch !== chosen) return;
```

Stopping the old request with an `AbortController` is just as good.

## Repairs that only look right

- **Forgetting only the batch he left.** Leena's list is right. But when the evening list had been opened before, Kabir is now in no list at all.
- **Keeping nothing.** Every list is right, and every look goes to the slow register again. `reads` in `/api/health` shows it.
- **Waiting 150 ms before asking.** Two very quick clicks become one question. With a second click a moment later, the late answer wins again. Time is a guess, not an order.
- **Taking no click while something is loading.** Mrs. Rao presses Evening batch and nothing happens.

## How to see it sooner

For each cache, write down the list of all actions that make it untrue, and search the code for each of them. In a test: ask, change, ask again.

For the page, make one answer slow on purpose. Behind every `await` in a click stands the question: is this still what the person wants to see?

[[code-tabs]]
