## The idea

There is no field that names the shape. But the two shapes have different keys, and `in` asks exactly that: does this object have the key? It does not look at the value behind it. TypeScript follows the question and knows the shape afterwards.

## Step by step

**1. Read the error.** `Property 'phone' does not exist on type 'Family'`. On the page the same line prints `Pillai family, phone undefined`.

**2. Ask for the key, and return early.**

```ts
if ("phone" in entry) {
  // here entry is a Guest
  return entry.phone ? `${entry.name}, phone ${entry.phone}` : `${entry.name}, no phone`;
}
// only a Family can get here
```

The guest is finished inside the `if`. Below it, `entry.village` and `entry.count` are allowed, with no second question and no `else`.

**3. Two questions, in this order.** First: which shape is it? Second: is the value filled? `entry.phone ? … : …` is right for the second one, because `undefined` and `""` give the same text here. It is wrong for the first.

**4. Join and sort.** `[...guests, ...families]` is a new list of both shapes. Both have `name`, so the sort needs no question at all, and the two registers stay as they were.

## Common mistakes

- **`"phone" in entry && entry.phone` to find the guests.** Ravi has the key without a number, so he is no longer seen as a guest. A family without a village goes the same way, and its count is lost.
- **`count` tested as true or false.** `0` is false, so the Das family counts as 1 person.
- **One register below the other.** Every line is there, but the person at the gate has to search twice.
- **`as` with every field optional.** The lines look right. But now the compiler lets you ask a family for its phone again, and that was the bug.

## The whole solution

[[code-tabs]]
