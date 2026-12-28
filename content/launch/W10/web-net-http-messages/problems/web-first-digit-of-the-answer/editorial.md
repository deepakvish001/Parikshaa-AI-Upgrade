## Problem

**For every status code of the log, say which code an old program acts on, and count the answers of each class.**

```text
Input                 Output
4                     200
200 301 404 500       404
5                     400
200 404 429 201 503   200
                      500
                      0 2 0 2 1
```

`200` and `404` are known and stay. `429`, `201` and `503` are not, so `400`, `200` and `500` take their places. By first digit there are two answers in class 2, two in class 4 and one in class 5.

## Understand The Problem

- The answers must be in the order of the log.
- Unknown codes are counted too: their class is clear from the first digit.
- The list of known codes may be empty.

> **Note:** This rule lets new codes be added without breaking old programs. It is in RFC 9110, section 15. In your browser's network tab the column "Status" shows the code of every answer; look for `304` and `404`.

## Coming Up With The Solution

### Example 1: a short evening

Known are `204` and `404`; the log is `204 451 404 502`. `204` stays. `451` is unknown and begins with 4: `400`. `404` stays. `502` becomes `500`. The counts are `0 1 0 2 1`.

**Why this example?** Two answers of class 4 are treated differently, because only one of them is known.

### Brute force

Search the whole list for every answer. With 100000 answers and 500 codes that can be 50 million looks. It still passes here, but the work is not needed.

### Optimal

Put the known codes into a `Set`; then one question is one step. Divide the code by 100 and drop the rest to get the first digit. The digit times 100 is the code for an unknown one, and the digit minus 1 is the place in the array of counts.

## Writing The Solution

Read the input, call `readLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: Rounding with `Math.round`. It turns `451` into 5, and a mistake of the client becomes a failure of the server. `Math.floor` is right.

**If you do not know the number, trust its first digit.**
