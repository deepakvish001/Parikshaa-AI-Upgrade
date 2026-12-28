## Problem

**Build a shared cache that gives, checks, renews and throws away stored answers by the rules.**

```text
Input                                              Output
8                                                  miss v1.hi 900
SET 0 /news v1 900 60 30 accept-language           miss v1.en 900
GET 5 /news accept-language=hi                     hit v1.hi 0
GET 20 /news accept-language=en                    stale v1.hi 1000
GET 50 /news user-agent=phone accept-language=hi   hit v2.hi 0
SET 55 /news v2 1000 60 30 accept-language         miss v2.en 1000
GET 70 /news accept-language=hi                    4
GET 71 /news accept-language=hi
GET 110 /news accept-language=en
```

The phone reader at 50 gets the stored Hindi page, since `user-agent` is not named in `vary`. At 70 the reader is served at once, yet 1000 bytes come from the origin for the next one.

## Understand The Problem

- The tag you return is the one the reader gets, not the one just stored.
- A `stale` line may show 0 bytes: the origin answered `304`.
- `sent` with 404 or 500 changed nothing at the origin, so nothing is thrown away.

> **Note:** Look at `Cache-Control`, `ETag`, `Vary` and `Age` in the network tab of the browser tools. The rules come from RFC 9111 (sections 4.1, 4.3 and 4.4) and `stale-while-revalidate` from RFC 5861. A real background answer needs some time to come.

## Coming Up With The Solution

### Example 1: one quiet page

`life` 10, `swr` 5, stored at 0 as `v1`. At 9: `hit`. At 12: `stale v1`, and the origin says 304, so the age is 0 again. At 21 the age is 9: `hit`.

**Why this example?** The answer from second 0 is used at 21 because the question at 12 renewed it.

### Brute force

Keep a list and compare each stored answer with the request. With thousands of URLs every request walks the whole list.

### Optimal

The headers that matter are known only from a stored answer, so look up the URL first and read its `vary`. The values of these headers form the key of an inner map. The age then picks one of three ways, and only one place handles the reply: `304` renews, `200` replaces.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Putting all request headers into the key. Then nearly every reader has an own copy and the shelf is of little use.

**The answer itself says who may share it, for how long, and how to check it.**
