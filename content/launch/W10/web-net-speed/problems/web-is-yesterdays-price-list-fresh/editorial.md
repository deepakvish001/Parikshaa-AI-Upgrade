## Problem

**May this cache keep the list, and may it use its copy now without asking?**

```text
Input                                  Output
5                                      use
own 10 30 max-age=60                   ask
own 0 90 max-age=60                    use
shared 0 90 max-age=60, s-maxage=300   not stored
shared 0 5 private, max-age=60         not stored
own 0 5 no-store
```

Lines 2 and 3 are both 90 seconds old; only the shared cache has a longer lifetime to look at.

## Understand The Problem

- `not stored` depends only on the directives and the place, never on the age.
- `no-cache` does not mean that nothing is kept. It means: ask before each use.
- The age on arrival is part of the age now.

> **Note:** In the browser tools, tab Network, click a file and read `Cache-Control` and `Age` in its answer. The rules are in RFC 9111, sections 4.2 and 5.2.

## Coming Up With The Solution

### Example 1: a list on the office shelf

The place is shared, `age` is 40, `passed` is 50, the value is `Max-Age=80, public`. Nothing forbids keeping it. There is no `s-maxage`, so the lifetime is 80. The list is 40 + 50 = 90 seconds old, not less than 80: `ask`.

**Why this example?** Neither 40 nor 50 alone would pass the limit, only their sum does.

### Brute force

Searching the text once for each name works too, but it is easy to find `private` inside `mode=private`.

### Optimal

Cut the value at commas, trim, cut at `=` and put the small name with its value into a `Map`. Then write the four rules in the given order, each with a `return`. Start with a lifetime that no age can be under, so a missing one needs no extra case.

## Writing The Solution

Read the input, call `checkCopy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: Writing `s || m` to choose between two lifetimes. The number 0 counts as missing there, but a lifetime of 0 is a real order.

**First read the text into a table, then decide with the table alone.**
