## Problem

**Give every form of the server its weight from the header and pick the best acceptable one.**

```text
Input                                Output
3                                    application/json
text/html;q=0.8, application/json    image/png
text/html application/json           406
text/*, text/html;q=0.3, */*;q=0.5
text/html image/png
image/*
text/html text/plain
```

In the second case `text/html` fits all three ranges, but its own range says 0.3, so the picture wins with 0.5 from `*/*`.

## Understand The Problem

- A weight orders the wishes of one client; only larger or smaller matters.
- `*/*;q=0.1` at the end of a header means: anything else if there is no other way.
- The server's list is its own order of liking; it decides only between equals.

> **Note:** Browsers send an `Accept` header with every request; look at it in the network tab and compare a page with a picture. RFC 9110, section 12.5.1, has the rules.

## Coming Up With The Solution

### Example 1: a canteen that has only sheets and sound

The header is `text/*;q=0.6, text/csv;q=0, */*;q=0.2`, the server has `text/csv` and `audio/mpeg`. For `text/csv` the exact range says 0, so it is out. `audio/mpeg` finds only `*/*`: 0.2. It is sent, though 0.2 is a small wish.

**Why this example?** The exact range is the smallest number here, and it still has the last word.

### Brute force

For each form go through all ranges. With 200 by 200 this is only 40,000 steps, and it is right when it compares exactness before weight.

### Optimal

Read the header once: cut at commas, cut each piece at `;`, trim, small letters, and store range and weight in a map. For a form look up its exact name, its family and `*/*` in this order and stop at the first entry that exists. Keep the best weight, starting from 0, and replace it only by a larger one.

## Writing The Solution

Read the input, call `chooseForm`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L + f) and the extra space is O(r).

Common mistake: Testing the found weight for truth, as in `a || b`. The number 0 is an answer, not a missing one; `??` tells them apart.

**First ask who may speak for a form, then what it says.**
