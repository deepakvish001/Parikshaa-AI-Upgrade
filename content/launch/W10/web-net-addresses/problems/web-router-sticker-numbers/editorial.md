## Problem

**Say for each text whether it is four numbers from 0 to 255, joined by dots and written in the plain form.**

```text
Input            Output
4                yes
"192.168.1.20"   no
"10.0.0.999"     no
"172.16.5"       no
"router"
```

Only `192.168.1.20` follows every rule. The others break the limit of 255, the count of four, or have no numbers.

## Understand The Problem

- The rules are about how the text is written, not only about the value of the numbers.
- One broken rule is enough for `no`.

> **Note:** The command `ping 127.1` works on many computers, and a browser turns `http://127.1/` into `http://127.0.0.1/`. They accept older ways to write an address. RFC 3986, section 3.2.2, allows only the plain form.

## Coming Up With The Solution

### Example 1: a sticker with a scratch

Take `10.20..3`. Cut at the dots: `10`, `20`, an empty piece, `3`. There are four pieces, so the count is right. `10` and `20` have only digits, no extra zero, and are small enough. The third piece has no digit at all, so the answer is `no`.

**Why this example?** The count alone looks good, and only the check of the characters finds the mistake.

### Brute force

Compare every piece with the 256 texts from `0` to `255`. It is right, but 20,000 texts can need about 20 million comparisons.

### Optimal

Cut at the dots and ask for four pieces. For each piece, check three things in this order: only digits and at least one; no `0` in front of other digits; a value of at most 255. Every character is looked at only a few times.

## Writing The Solution

Read the input, call `isPlainAddress`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) for a text of L characters and the extra space is O(L).

Common mistake: Turning a piece into a number first. Then `1e2` becomes 100, an empty piece becomes 0, and the strange writing can no longer be seen.

**Check how a text is written before you ask what it is worth.**
