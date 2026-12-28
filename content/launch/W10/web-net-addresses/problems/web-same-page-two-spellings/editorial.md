## Problem

**For each saved link, find the first entry of the list that is the same address.**

```text
Input                           Output
1                               1 1 3 1
4                               2
HTTP://Gram.Example:80/patra
http://gram.example/patra#top
http://gram.example/suchi
http://gram.example/%70atra
```

Entries 1, 2 and 4 all become `http://gram.example/patra`; only `suchi` is another page.

## Understand The Problem

- The steps never claim too much: entries that differ afterwards may still show the same page, but the address alone cannot tell.
- `%2F` stays coded because a plain `/` cuts a path into pieces and a coded one does not.
- `+` and `%2B` are different texts too.

> **Note:** RFC 3986, sections 6.2.2 and 6.2.3, describes these steps. Browser caches, search engines and link checkers need them. Type `new URL("HTTP://K.test:80").href` in a browser's console to see some of them.

## Coming Up With The Solution

### Example 1: two spellings of one page

`HTTPS://Zila.test:443/x/%2E%2E/%7Er` becomes `https://zila.test/x/%2E%2E/%7Er`, then `/x/../~r`, then `/~r`. The entry `https://zila.test/~r` is the same.

**Why this example?** The coded dots show why decoding comes before tidying.

### Brute force

Compare each finished text with all entries before it. With 40,000 different entries that is 800 million comparisons.

### Optimal

Give each address one fixed form. Being the same address then means being the same text, and a `Map` answers "seen before?" in one step. Store the place only when the text is new, so the first entry stays.

## Writing The Solution

Read the input, call `samePages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * L) and the extra space is O(n * L).

Common mistake: Calling `toLowerCase` or `decodeURIComponent` on the whole address. The first joins `/Ab` with `/ab`, the second turns `%2F` into a slash.

**Do not compare spellings; compare one fixed form.**
