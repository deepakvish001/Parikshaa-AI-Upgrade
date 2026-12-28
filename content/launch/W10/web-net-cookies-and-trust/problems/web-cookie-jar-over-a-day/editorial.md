## Problem

**Which cookies are in the browser's jar at each moment of the day, and in which order?**

```text
Input                                       Output
7                                           token=A7 (/lunch) | menu=veg (/)
100 set token=A7; Max-Age=60; Path=/lunch   token=B2 (/lunch) | menu=veg (/)
110 set menu=veg                            token=B2 (/lunch)
120 show
130 set token=B2; Max-Age=60; Path=/lunch
160 show
170 close
170 show
```

The second `token` line has the same name and path as the first, so it changes that cookie: value `B2`, end 190. It still stands before `menu`. At 170 the browser closes and only `token`, which has an end, survives.

## Understand The Problem

- A jar entry is known by name and path together.
- A line with `Max-Age=0` is how a site deletes a cookie.
- An unreadable number changes nothing, but a good one written earlier in the line still counts.

> **Note:** Open the browser's developer tools, Application or Storage, Cookies: name, value, path and end stand in a table. Real browsers look at the host too and allow at most some months. The rules are in RFC 6265, section 5.

## Coming Up With The Solution

### Example 1: a lunch offer

At 0 come `a=1; Max-Age=10` and then `b=1`. At 5 comes `a=2; Max-Age=10`: `a` now ends at 15 and stands first. At 15 it is gone. At 20 `a=3` comes: the jar shows `b`, then `a`.

**Why this example?** The same line changes a cookie at 5 and makes a new one at 20.

### Brute force

An array with a full search at every `set` is right too, and quick enough for a small jar.

### Optimal

Turn the line into name, value, path and one end; a session cookie gets the end `Infinity`. Store it in a `Map` under name and path. A JavaScript `Map` walks its keys in the order they came, and a new value for an old key keeps the place. Before that, delete the key if its cookie has already run out.

## Writing The Solution

Make one `CookieJar`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a set, O(c) for a show with c cookies and the extra space is O(c).

Common mistake: Hiding old cookies only in `show`. The dead entry stays in the `Map`, and a new cookie with its name gets a place it should not have.

**One end per cookie, one key per name and path, and the row takes care of itself.**
