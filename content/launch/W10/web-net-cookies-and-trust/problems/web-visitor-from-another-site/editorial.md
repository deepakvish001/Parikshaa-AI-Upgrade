## Problem

**For each request, which of the bank's cookies does the browser send along?**

```text
Input                                                           Output
2 4 5                                                           lang ad
example co.example                                              ad
sid Strict yes                                                  sid lang ad
lang Lax no                                                     ad
ad none yes                                                     sid lang ad
old None no
GET move https://coupon.test https://bank.co.example
GET part https://coupon.test https://bank.co.example
GET part https://help.bank.co.example https://bank.co.example
GET part https://coupon.co.example https://bank.co.example
POST move - https://bank.co.example
```

The click from the coupon site is a `GET` that moves the bar, so `lang` goes and `sid` does not. As an image, even `lang` stays. From `help.bank.co.example` it is the same site and only `old` is missing.

## Understand The Problem

- A `None` cookie that is not secure does not exist for the browser, not even for its own site.
- `secure` looks at where the request goes; same site looks at both ends.
- A host may be longer than its site name by many parts.

> **Note:** Without this rule a foreign page could send money with your login: this attack is called CSRF. You see the column SameSite in the browser's developer tools under Cookies. The real list of endings is the Public Suffix List.

## Coming Up With The Solution

### Example 1: a homework portal

Endings `test` and `edu.test`. For `m.gita.edu.test` try `m.gita.edu.test`, `gita.edu.test`, `edu.test`: the third is in the list. One part more gives `gita.edu.test`. The host `www.gita.edu.test` gives the same name, so they are one site; `ravi.edu.test` is another.

**Why this example?** The last two parts alone would say `edu.test` for all three.

### Brute force

Compare every host with every ending: 5000 endings times 8000 requests is 40 million text checks, for both ends.

### Optimal

A host has only a few parts. Cut them off from the front and ask the `Set` each time; the first hit is the longest ending. Then decide in a fixed order: not possible at all, same site, and last the word.

## Writing The Solution

Read the input, call `cookiesSent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (d + c)) with d parts in a host and the extra space is O(e).

Common mistake: Taking the last two parts as the site. It works for `bank.example` and joins strangers under `co.example`.

**First ask who is asking, then let the cookie's own word decide.**
