## The idea

A bundle is many small requests in one envelope. One status cannot speak for all of them, so each entry gets a status of its own, and the envelope says **`207 Multi-Status`**: "look inside". The other wish, all or nothing, is a promise about the whole bundle, so there one status is enough again.

Both become easy when two jobs are kept apart: **judging** the bundle, which writes nothing, and **saving**, which asks nothing.

## Step by step

**1. The envelope.** Is `entries` a list of 1 to 50? If not, `400` for the whole, before the register is even read. The limit protects you: without it one caller could keep the desk busy for minutes.

**2. Judge against a picture that grows.** From the register make one `Set` of athletes for each event. Then walk through the bundle:

```js
if (athletes.has(entry.athlete)) return fault(409, …);
if (athletes.size >= seats.get(entry.event)) return fault(409, …);
athletes.add(entry.athlete);
```

The last line does the work. A good entry sits down at once, so a double inside the bundle and the fight for the last seat need no rule of their own.

**3. An entry may be anything.** `null`, a number, a list. `entry?.athlete` survives them all. One odd entry must not turn the whole bundle into a `500`.

**4. Decide, then save once.** With `?all=true` and a fault, answer `422` and never call `addEntries`. Nothing has to be taken back, because nothing was written. Otherwise save all the good ones in one go. `index` was given before the good ones were picked out, so each result still points at the right place.

**5. One bundle at a time.** `load`, judge, `addEntries` takes 40 ms. A second bundle that reads the register in this time sees the same free seat. So the whole of it goes into a line, where each bundle waits for the one before it:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

The `catch` lets the line go on after a failure.

## Common mistakes

- **Counting the seats once, before the loop.** Five entries then share the last seat.
- **Saving in all-or-nothing mode while still judging.** The answer says `422`, the register says otherwise.
- **`index` from the list of the good ones.** The school then corrects the wrong athlete.
- **`200` and "3 entries failed".** Which three?

At work the line would be a database transaction, with a unique index on athlete and event. A line in memory guards only one server. Many APIs answer `200` with such a list; what counts is that the caller is told in advance to look inside.

## The whole solution

[[code-tabs]]
