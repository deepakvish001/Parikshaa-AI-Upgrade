## Problem

**Read the header lines of a message and give the value or values of every asked name.**

```text
Input                      Output
1                          [hi, en]
6                          [seat=4]
Content-Type: text/html    [day=Mon, Tue]
Accept-Language: hi        [10:30]
Set-Cookie: seat=4         none
accept-language:   en      [text/html]
set-cookie: day=Mon, Tue
Pickup:10:30
5
Accept-Language
SET-COOKIE
pickup
Weight
content-type
```

`Accept-Language` and `accept-language` are one name, so the answer is `hi, en`. The two cookies stay apart, and the second one holds a comma of its own. `Pickup` has the value `10:30`, because only the first `:` ends the name.

## Understand The Problem

- An empty value is still a value: `[]` and `none` are different answers.
- The same name can be asked again, in other letters.
- Values keep their capital and small letters.

> **Note:** In the browser's console, `Headers` does the same work: `append` joins values, and `getSetCookie()` gives the cookies apart. Its `get("set-cookie")` joins them, which is not what we want here. The rules stand in RFC 9110, sections 5.1 to 5.5.

## Coming Up With The Solution

### Example 1: a parcel to the hills

The lines are `Care: glass`, `care:  dry`, `Set-Cookie: a` and `SET-COOKIE: b`. The box `care` gets `glass`, then `dry`. The box `set-cookie` gets `a`, then `b`. Asked for `CARE` we print `[glass, dry]`; asked for `Set-Cookie` we print `[a]` and `[b]`.

**Why this example?** Every name comes twice, and the two boxes are read in different ways.

### Brute force

Walk over all lines for each asked name. With 20000 lines and 20000 names that would be 400 million cuts.

### Optimal

Read every line once. Cut it at the first `:`, bring the name to small letters, trim the value and push it into the list of that name in a `Map`. A question is then one look-up. Join the list for an ordinary name and return it as it is for `set-cookie`.

## Writing The Solution

Read the input, call `askLabels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L + q) and the extra space is O(L).

Common mistake: Using a plain object `{}` for the boxes. It already knows names such as `constructor`, so a header with that name goes wrong. A `Map` starts really empty.

**Bring names to one form, file every value once, and decide about joining at the end.**
