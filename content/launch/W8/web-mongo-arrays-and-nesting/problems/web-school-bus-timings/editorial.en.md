## The idea

Speak to the fields **inside** `timing`, not to `timing` itself. The same dotted name works in both places: in a filter it says where to look, in `$set` it says where to write.

[[code-tabs]]

## Finding

`{ timing: { leaves, reaches } }` looks right, and it even finds Bus 4. But it compares the **whole object**: the same fields, the same values, nothing more, and in the **same order**. A `note` is enough to lose a bus. So is a timing that was saved with `reaches` first.

`"timing.leaves"` and `"timing.reaches"` are two separate conditions. Both must hold, and nobody asks what else is there or in which order.

## Changing

`$set: { timing: { leaves } }` puts a new object in the place of the old one. The time when the bus reaches is gone, and so is the note. `$set: { "timing.leaves": leaves }` goes one step inside and changes one field.

## Is there such a bus?

The result of `updateOne` has two numbers:

- `matchedCount`: how many documents the filter found.
- `modifiedCount`: how many really became different.

When Bus 4 leaves at `07:10` and somebody saves `07:10` again, the first is 1 and the second is 0. The question is whether the bus is there, so `matchedCount` answers it.

## Common mistakes

- **The whole object in the filter.** It works in a test with neat data, and loses buses on the real page, without an error.
- **`upsert: true`.** A wrong number then makes a new bus that has a leaving time, but no driver.
