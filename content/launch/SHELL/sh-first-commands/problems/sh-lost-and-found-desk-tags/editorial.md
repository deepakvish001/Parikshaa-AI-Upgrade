## Problem

**How do you read a line into a class, a section and a description that may have many words?**

```text
Input                   Output
2                       blue water bottle -> 7-B
7 B blue water bottle   maths   box -> 10-A
10 A maths   box
```

`read` gives `7` to the first name, `B` to the second and `blue water bottle` to the third. The tag puts the description first.

## Understand The Problem

- Only the first two words have their own place; everything after them belongs to the description.
- A backslash is a normal letter here, and runs of spaces inside the description must survive.

> **Note:** the shell has rules about backslashes and spaces, and you must switch them off where they would change the text.

## Coming Up With The Solution

### Example 1: a description with a gap and a backslash

Take the line `6 C ink  pot\1`, with two spaces before `pot`. `read -r class section item` stores `6`, `C` and `ink  pot\1`. The print command then writes `ink  pot\1 -> 6-C`. Without `-r` the backslash would disappear; without quotes the two spaces would become one.

**Why this example?** each of the two usual slips changes this one line in a different way.

### Brute force

Read the whole line into one variable and cut pieces off with text operations until only the description is left. It works, but it is longer and easy to get wrong by one space.

### Optimal

`read` cuts a line at spaces and fills the names you give, one word each. The last name is special: it receives the rest of the line, inner spaces included, with the spaces at the two ends removed. The flag `-r` means raw: backslashes are kept as letters. When printing, put `"$item"` in double quotes, so bash passes it as one argument. `printf` with `%s` prints it unchanged.

## Writing The Solution

Read the input, call `tag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(length of one line).

Common mistake: writing `echo $item` without quotes. Bash splits the value into words and `echo` joins them with one space, so the gaps are lost.

**Use `read -r`, let the last variable take the rest, and quote when you print.**
