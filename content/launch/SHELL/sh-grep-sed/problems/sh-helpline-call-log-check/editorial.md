## Problem

**Keep only the lines that are fully correct calls, print them in a new form, and count all the other lines.**

```text
Input                                  Output
05/03/2025 09:15 +91-9876543210 B-12   2025-03-05 09:15 XXXXXX3210 B-12
5/3/2025 09:20 9876543210 B-12         2024-11-21 23:59 XXXXXX5678 F-3
21/11/2024 23:59 07012345678 F-3       bad 1
```

The first and third lines follow every rule. The second writes `5/3/2025`, which has too few digits, so it is only counted.

## Understand The Problem

- Every part has a fixed shape and fixed limits.
- Nothing may stand before the date or after the ward.
- Only the last four digits of a phone are shown.

> **Note:** `+` has a special meaning with `-E`, so the country code is written `\+91-`.

## Coming Up With The Solution

### Example 1: One call

Take `09/08/2026 18:05 08123456789 D-7`. The day, month and year fit. The hour `18` fits `[01][0-9]`. The leading `0` is the optional prefix, then `8` starts ten digits. The result is `2026-08-09 18:05 XXXXXX6789 D-7`.

**Why this example?** It uses the optional prefix, which is easy to get wrong.

### Brute force

A loop can cut each line into four parts and compare numbers one by one. It is long, and numbers like `08` cause trouble in bash arithmetic.

### Optimal

Build one pattern from small named pieces: day, month, clock. A limit on a number is a choice between digit shapes. Anchor both ends. Give the pattern to `sed -En` with a `p` flag to print only the good lines, rebuilt from groups; `sed` allows nine groups, so bracket only what you need. Give the same pattern to `grep -Evc` to count the rest, so the two can never disagree.

## Writing The Solution

Read the input, call `check_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: Writing classes such as `[0-3][0-9]` or `[0-2][0-9]`, which let in `39` or `29`, or forgetting `$`.

**One exact pattern, used for both printing and counting.**
