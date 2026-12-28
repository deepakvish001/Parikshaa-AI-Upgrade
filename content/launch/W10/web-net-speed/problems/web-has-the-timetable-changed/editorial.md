## Problem

**Which status does each request get, and how many bytes of the timetable go out?**

```text
Input                       Output
1                           200 1200
"v7" 500 1200 5             304 0
GET 0                       200 1200
GET 1                       412 0
If-None-Match: "v5", "v7"   200 0
GET 1
If-None-Match: "v6"
PUT 1
If-Match: "v6"
HEAD 1
If-Modified-Since: 499
```

The tag saves 1200 bytes for the second request, because the copy at home is still the same version.

## Understand The Problem

- `If-None-Match` asks "send it only if I do not have it". `If-Match` asks "do it only if it is still this version".
- `304` belongs to reading. A refused change gets `412`.
- A list holds tags, not words: its commas may also be inside quotes.

> **Note:** In the browser tools, tab Network, load a page twice and look for status 304 and the header `ETag`. The order of the rules is in RFC 9110, section 13.2.2.

## Coming Up With The Solution

### Example 1: two people with one timetable

The tag is `"k,2"`, changed at 30. `PUT` with `If-Match: W/"k,2"` gets 412, since a weak tag is never strictly equal. `GET` with `If-None-Match: "k"` and `If-Modified-Since: 90` gets 200: the list decides, and the time is not read.

**Why this example?** It has a comma in a tag, a weak tag and two headers that disagree.

### Brute force

Testing every part of the list against the pattern of a tag takes many steps and still needs a rule for where a tag starts.

### Optimal

Read the list from left to right: maybe `W/`, a quote, then everything up to the next quote. Keep "weak" and the quoted part apart. Then write the rules in their order, each with a `return`.

## Writing The Solution

Read the input, call `answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: Looking at `If-Modified-Since` after a list that did not match. The tag has already told that there is a new version.

**Read tags from quote to quote, and let the first rule that speaks decide.**
