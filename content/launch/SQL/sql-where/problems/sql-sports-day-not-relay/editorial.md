## Problem

**Show the student and event of every entry that is not for the relay.**

In the sample, Nitin (Long jump) and Omar (100m) are listed. Meera and Priya entered only the relay, so they are not.

## Understand The Problem

It is often easier to say what you do not want. Here the only event to remove is `'Relay'`. Every other name stays, even one you have never seen, and even one that merely looks like it, such as Sack relay.

> **Note:** `<>` means "not equal". `!=` means the same. `NOT` turns a true condition into false, so `NOT event = 'Relay'` also works.

## Coming Up With The Solution

Imagine the events 100m, Relay, Shot put and Rope skipping.

**Why this example?** Shot put comes after Relay in the alphabet, and Rope skipping starts with the same letter. A shortcut that looks fine on the sample loses one of them.

## Writing The Solution

Keep the two columns and add one `WHERE` condition that compares the whole event name with `'Relay'`.

[[code-tabs]]

## Testing / Reflection

For Nitin, `'Long jump' <> 'Relay'` is true, so the row stays. For Meera it is false.

If every entry is for the relay, the result is empty. An entry written twice is two rows, so do not add `DISTINCT`.

**Time complexity:** every row is checked once, `O(n)`.

**Common mistakes:** using `<` when you mean "not equal", excluding by first letter, and listing the events you know instead of removing the one you do not want. A new event added tomorrow would be missed by such a list.
