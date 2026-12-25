## Problem

**How do you keep a line of a file in a variable and print it without spoiling it?**

```text
Input                  Output
Sunday mess timing     title: [Sunday mess timing]
Breakfast ends at 10   sign: [- The Warden]
- The Warden           title length: 18
                       lines: 3
```

The heading `Sunday mess timing` is 18 characters long, the last line is the signature, and there are 3 lines.

## Understand The Problem

- `H` and `S` must come out character by character as typed.
- The length does not include the newline.
- A one-line notice has the same heading and signature.

> **Note:** `$( )` removes only the newlines at the end; spaces stay.

## Coming Up With The Solution

### Example 1: a heading with a gap and a star

Take the heading `*  A`, with two spaces. `title=$(head -n 1 notice.txt)` keeps all four characters. `echo "$title"` shows them all. `echo $title` would split it into `*` and `A`, turn `*` into the names of the files here, and leave one space.

**Why this example?** one missing pair of quotes changes both the gap and the star.

### Brute force

Read the file with a loop using `IFS= read -r`, remember the first line and the newest line, and count. It is right but long; forgetting `IFS=` there loses the spaces at the ends.

### Optimal

`head -n 1` and `tail -n 1` pick the two lines, and `$( )` stores each in a variable. Print them inside double quotes. `${#title}` is the number of characters. `wc -l < notice.txt` gives the number of lines and nothing else, because `wc` does not know the file's name.

## Writing The Solution

Read the input, call `frame_notice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: measuring the length with `echo "$title" | wc -c`, which also counts the newline that `echo` adds.

**Quote every variable you print.**
