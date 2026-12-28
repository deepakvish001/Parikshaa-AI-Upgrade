## Problem

**Turn a link and the address of the page it stands on into one full address.**

```text
Input                                                 Output
1                                                     https://school.example/issue3/poems/sun
https://school.example/issue3/poems/rain?page=2#end   https://school.example/issue3/cover
4                                                     https://school.example/contact
<sun>                                                 https://board.example/dates?year=2
<../cover>
</contact>
<https://board.example/dates?year=2>
```

The page's path is `/issue3/poems/rain`, so its folder is `/issue3/poems/`. `sun` is added to it, `..` takes `poems` away again, and `/contact` ignores the folder.

## Understand The Problem

- Only the beginning of a link decides its case.
- The page's own name after the last `/` is not part of the folder.
- The page's fragment is never used.

> **Note:** This is section 5 of RFC 3986. A browser does it for every link, picture and script of a page. In JavaScript, `new URL(link, page).href` gives the same answers for the inputs here.

## Coming Up With The Solution

### Example 1: a link two folders up

Page `/x/y/z`, link `../../w/.`. Joined: `/x/y/../../w/.`. The pieces: `x`, `y` stay, `..` takes `y`, `..` takes `x`, `w` stays, the last `.` goes and leaves a `/`. The answer is `/w/`.

**Why this example?** Every kind of piece comes once, and the end shows the slash rule.

### Brute force

Cut out the first dot piece and begin again from the front. A path of 5,000 characters can need thousands of such rounds.

### Optimal

Cut link and page into parts, pick the case, join. Then walk over the pieces once with a stack: a name is pushed, `..` pops, `.` does nothing. The stack always holds the way from the top to where we stand, so one pass is enough. Popping an empty stack changes nothing, which is the rule at the top.

## Writing The Solution

Read the input, call `resolveLink`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: Tidying before the query is cut off. A `..` in `?next=../e` is only text.

**Cut first, join by the link's beginning, tidy only the path.**
