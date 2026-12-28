## The idea

There are two questions, and each has its own place in `find`:

1. **Which students?** The filter. All conditions must be true of **one row**: `$elemMatch`.
2. **Which part of each?** The projection. `"tests.$": 1` means: from the list, only the element that the filter matched.

[[code-tabs]]

## Why the conditions must stay together

`{ "tests.subject": "Maths", "tests.marks": { $gte: 30 } }` asks two separate things: is there a row in Maths, and is there a row with 30 or more? Yusuf Merchant has both, 18 in Maths and 44 in Science, and is found by mistake. `$elemMatch` wants one single row that is in Maths **and** has the marks.

The same holds for `came`. Outside of `$elemMatch` it only says that the student came to some test.

## Only the row you need

Without a projection the whole list travels, and the page has to throw most of it away. There are two good ways:

- `"tests.$": 1` returns the first element that the filter matched. It needs a filter that is right, with the conditions on the list in one `$elemMatch`.
- `tests: { $elemMatch: { subject } }` in the projection picks the element with a condition of its own. It works here because each subject is there once.

Both return at most **one** element. For several, an aggregation with `$filter` is the tool.

## Common mistakes

- **A projection that asks only for the marks**, such as `tests: { $elemMatch: { marks: { $gte: n } } }`. It takes the first row with such marks, and that may be Chemistry on the Physics page.
- **`name` forgotten.** Once a projection names what it wants, everything else but `_id` stays away.
