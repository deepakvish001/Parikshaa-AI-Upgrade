## Problem

**Write bytes with 64 safe letters, and read them back.**

```text
Input        Output
3            "UHJheWVy"
E "Prayer"   "VGVhIDQ="
E "Tea 4"    "Go"
D "R28="
```

The two last bytes of `Tea 4` are 16 bits. Two zero bits make them 18, so three letters, and `=` fills the fourth place.

## Understand The Problem

- The text is already bytes; its characters do not matter any more.
- A code grows by a third: 4 letters for every 3 bytes.
- `=` stands only at the end and holds no bits.

> **Note:** You meet this in `data:` links for small pictures, in mail attachments and in the `Authorization` header. It is an encoding, not a lock: anyone can read it back. Links often use a second form with `-` and `_`. See RFC 4648.

## Coming Up With The Solution

### Example 1: two bytes

The bytes are 77 and 97: `01001101 01100001`. With two zeros added the pieces are `010011`, `010110`, `000100`, so 19, 22, 4. The letters are `T`, `W`, `E`, and the code is `TWE=`. Back: 18 bits, and only the first 16 count.

**Why this example?** The middle piece holds bits of both bytes, and the last one holds added zeros.

### Brute force

Join all bits in one string of 0 and 1 and cut from its front. The idea is right, but each cut may copy the long rest.

### Optimal

One group fits in one number: `a * 65536 + b * 256 + c`. Shift it right by 18, 12, 6 and 0 and keep 6 bits each time. A missing byte counts as 0. A group with `k` bytes shows `k + 1` letters and then `=`. To read back, build the same number from four letters and take one byte less than there are letters.

## Writing The Solution

Read the input, call `toCode, fromCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Turning the zeros that `=` stands for into bytes. The text then ends with invisible characters.

**Same bits, new cuts: 8 at a time becomes 6 at a time.**
