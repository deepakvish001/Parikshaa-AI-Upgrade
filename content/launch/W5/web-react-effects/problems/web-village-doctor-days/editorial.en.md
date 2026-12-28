## The idea

A question to the outside takes time, and answers do not come in the order of the questions. When Rampur answers after Sitapur, its function still runs and still sets the state. The page then shows Rampur's days under Sitapur's name.

You cannot make the old answer come earlier. But you can make it count for nothing. The clean-up of an effect runs just when a call becomes old: before the next run, and when the component goes away.

## Step by step

**1. Each run gets a mark of its own.**

```tsx
let current = true;
askVillage(village).then(
  (answer) => { if (current) setLine({ state: "answered", answer }); },
  () => { if (current) setLine({ state: "broken" }); },
);
return () => { current = false; };
```

`current` is made anew in each run, and the two functions keep the one of their run. Picking another village turns off the old mark only.

**2. Guard both ends.** A broken line is an answer too. Without the second `if`, an old failure covers the new village.

**3. Begin to wait when a village is picked.** This is a click, so it needs no effect: the handler sets the village and puts the line back to `waiting`. The old days are gone in the same draw.

**4. One state for one line.** `waiting`, `broken` and `answered` cannot be true together, and only `answered` has an answer. The type `Line` says just that.

You may also end the old call: hand `askVillage` the signal of an `AbortController` and call `abort()` in the clean-up. The promise then fails with an `AbortError`, and that one must not be shown as a broken line.

## Common mistakes

- **No guard.** Right as long as every village answers in order. The late one wins.
- **Going by the name.** To keep the answers by village, or to compare `answer.village === village`, looks safe. After Rampur, Sitapur, Rampur it lets the first call through, with the old timetable: Thursday in place of Friday.
- **Only the answer guarded.** The page says that the line to Bhanpur broke, but it was Sitapur's.
- **Nothing put back on a pick.** The new village stands above the days of the old one.

## The whole solution

[[code-tabs]]
