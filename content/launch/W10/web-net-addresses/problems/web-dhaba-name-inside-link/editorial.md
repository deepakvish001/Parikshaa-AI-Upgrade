## Problem

**Write a name so that it can stand as one part of a link: 66 characters stay, all others become their UTF-8 bytes as `%XX`.**

```text
Input           Output
2               Tea%20%26%20Toast
"Tea & Toast"   %E2%82%B950_Thali
"₹50_Thali"
```

Each space becomes `%20` and the `&` becomes `%26`. The rupee sign has the bytes 226, 130, 185, which are `E2`, `82`, `B9`.

## Understand The Problem

- One character can give 1 to 4 groups of `%XX`.
- A `%` of the name is an ordinary sign and becomes `%25`.

> **Note:** Search for a name with `&` on a site and copy the link: you will often see `%26`. In a query some sites write a space as `+`; that is another rule, used by forms. RFC 3986, section 2, describes the one used here.

## Coming Up With The Solution

### Example 1: a small tea stall

Take `é!`. In UTF-8 it is the bytes 195, 169 and 33. 195 is 12 · 16 + 3, so `C3`. 169 is 10 · 16 + 9, so `A9`. 33 is 2 · 16 + 1, so `21`. None of them stays, and the answer is `%C3%A9%21`.

**Why this example?** Two characters give three bytes, so counting characters would go wrong.

### Brute force

Look up each character in the list of the 66 that stay. That is up to 66 comparisons each, about 4 million for 60,000 characters.

### Optimal

Turn the text into bytes once. A byte that belongs to a letter, a digit or `-._~` gives that character, any other gives `%` and two digits. Bytes of longer characters are all 128 or more, so they are never mistaken for a letter.

## Writing The Solution

Read the input, call `encodePart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B) for a name of B bytes and the extra space is O(B).

Common mistake: Trusting `encodeURIComponent` alone. It leaves `!`, `'`, `(`, `)` and `*` as they are.

**A link carries bytes, so think in bytes, not in letters.**
