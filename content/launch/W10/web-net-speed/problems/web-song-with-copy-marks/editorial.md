## Problem

**What is the whole song, and how much shorter was the packed one?**

```text
Input            Output
2                o_mehndi_mehndi 3
o_mehndi_(7,6)   abcb -2
abc(2,1)
```

The mark `(7,6)` repeats the word but not the last `_`, because it takes only 6 characters.

## Understand The Problem

- `back` counts from the end of the text at that moment, not from the front.
- A song is broken only by a `back` that is too large, never by a large `length`.
- A mark costs 3, so very short copies save nothing.

> **Note:** In the browser tools, tab Network, a page often shows `Content-Encoding: gzip`. Its copies are described in RFC 1951, section 3.2.3; there a length goes from 3 to 258 and a distance up to 32768.

## Coming Up With The Solution

### Example 1: a drum beat

Take `dum(3,5)`. The text is `dum`. Three back from the end stands `d`, then `u`, then `m`: `dumdum`. Three back is `d` again and then `u`: `dumdumdu`. That is 8 characters for a cost of 6, so 2 are saved.

**Why this example?** The mark is longer than what stood there before, so the last two characters come from the copy itself.

### Brute force

Joining one character to a long text may copy all of it. With 200000 characters that can be billions of steps.

### Optimal

Push single characters into an array. For a mark, first check `back` against the array's length, then push `text[text.length - back]` exactly `length` times. Join once at the end.

## Writing The Solution

Read the input, call `unpack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Taking the copy with one `slice`. It ends where the old text ends, so a mark with a large `length` adds too few characters.

**Copy one character at a time, and a short piece can fill a long song.**
