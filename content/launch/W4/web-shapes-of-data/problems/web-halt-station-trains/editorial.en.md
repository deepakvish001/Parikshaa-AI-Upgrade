## The idea

When you write an object straight into a place that has a type, TypeScript compares it field by field. A field too many is an error, even if all the needed ones are there. That sounds strict. Here it is what finds a spelling mistake that the board hides.

## Step by step

**1. The field nobody knows.** `'colour' does not exist in type 'Train'`. The type does not name it and no page reads it. Take it out.

**2. The spelling.** `'laate' does not exist in type 'Train'. Did you mean to write 'late'?` This is the dangerous one. `late?` may be left out, so nothing is missing, and the board says `On time` for a train that is 25 minutes late. Repair the name, keep the number:

```ts
{ name: "Rewal Shuttle", leaves: "07:15", platform: 2, late: 25 },
```

**3. The text.** `Type 'string' is not assignable to type 'number'` stands at `"3"`. On the board `Platform 3` looks right. But choose platform 3 and the train is gone, because the text `"3"` is never equal to the number `3`.

**4. The new train.** Type a new object and leave a field out for a moment: `Property 'platform' is missing`. The type is your checklist.

## Common mistakes

- **Deleting `laate: 25`.** The error is gone and the board is still wrong. An error that names a spelling asks for a repair.
- **`late: 0` for a train on time.** For the page the field is there, so it says `0 min late`. Leaving it out says something else than zero.
- **`as Train[]` after the list.** It switches off the check for fields too many. `laate` stays, and nobody tells you.
- **Taking `: Train[]` away.** The same: without the type, the list may hold anything.

## The whole solution

[[code-tabs]]
