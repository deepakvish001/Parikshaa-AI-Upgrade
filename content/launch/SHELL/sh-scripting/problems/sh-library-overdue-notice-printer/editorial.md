## Problem

**How do you print a many-line notice with some parts filled in and one dollar sign kept?**

```text
Input                      Output
1 5 2 100                  == NOTICE 1 ==
Asha|Blue River|3|renew?   Dear Asha,
                           "Blue River" is 3 day(s) late.
                           Fine: Rs 0
                           Note: renew?
                           == END ==
                           Total: Rs 0 from 0 readers
```

Asha is 3 days late and 5 days are free, so the fine is 0. The pay line is left out, and the note is printed as given.

## Understand The Problem

- The free days are subtracted first, and the result is never below 0.
- The cap limits one notice, not the total.

> **Note:** text that comes out of a variable is not expanded again, so a book named `$HOME` is printed as `$HOME`.

## Coming Up With The Solution

### Example 1: a capped fine

Take grace 3, rate 4 and cap 10, and a book 8 days late with no note. Five days are charged, 20 rupees, which is cut to 10. The top of the notice comes from a here document with plain `<<EOF`, so the number, reader, book and fine are filled in. The fine is positive, so the pay line is printed from a quoted here document and `$DESK` stays. The note line uses `${5:--}`, which gives `-` for an empty note.

**Why this example?** it uses both kinds of here document and the cap.

### Brute force

Print every line with its own `echo`. It works, but each line needs its own quoting, and a double quote or a dollar sign in the wrong kind of quotes changes the text.

### Optimal

A here document feeds the lines after it to a command, here `cat`, up to the closing word. With an unquoted word the shell fills in variables, and quotes inside need no care. With a quoted word, `'EOF'`, nothing is filled in. Compute the fine first, clamp it between 0 and `cap`, and print the three parts.

## Writing The Solution

Read the input, call `notice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: leaving `$DESK` in an unquoted here document, which prints an empty gap.

**Quote the closing word when the text must stay as typed.**
