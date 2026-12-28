## Problem

**Read a packed form text and give all values of each asked name, in order.**

```text
Input                                              Output
1                                                  ["bangles","toys and kites"]
?stall=12&item=bangles&item=toys+and+kites&note=   [""]
3                                                  []
"item"
"note"
"phone"
```

`item` stands in two pieces, so it has two values, and the `+` signs in the second one are spaces. `note` was sent empty, while `phone` was not sent at all.

## Understand The Problem

- An empty value and a missing name are different answers: `[""]` and `[]`.
- A name can come many times; ticked boxes in a form do exactly this.
- `%26` and `%3D` are how an answer can hold `&` and `=` itself.

> **Note:** This form is called `application/x-www-form-urlencoded`. Open a browser's network tools, send a search, and you will see it after the `?`. In JavaScript `URLSearchParams` reads it by the same rules.

## Coming Up With The Solution

### Example 1: a tea stall's answers

`tea=2&&tea=R%26D` gives the pieces `tea=2`, an empty one and `tea=R%26D`. The empty one goes. The name `tea` gets `2`, then `R%26D` becomes `R&D`. The answer for `tea` is two values.

**Why this example?** It has a repeated name, an empty piece and an encoded separator in one short line.

### Brute force

Read the whole text again for every asked name. It is right, but it repeats all the decoding up to 10 times.

### Optimal

Cut first, decode later. Once the text is cut, a decoded `&` can do no harm. While decoding, collect byte numbers and turn them into text only at the end, because one character may need three or four bytes. Keep a `Map` from name to a list of values.

## Writing The Solution

Read the input, call `valuesOf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L + q) and the extra space is O(L).

Common mistake: Using `decodeURIComponent` directly. It leaves `+` alone and throws an error on a text like `5%`.

**Cut while the text is still packed, then decode each part once.**
