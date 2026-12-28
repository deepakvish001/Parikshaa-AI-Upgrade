## Problem

**Keep a board of numbered notices and answer each request as a web server would.**

```text
Input                            Output
7                                201 | Location: /notices/1
POST /notices Water comes at 6   200 | Content-Length: 16 | Water comes at 6
GET /notices/1                   200 | Content-Length: 16
HEAD /notices/1                  405 | Allow: GET, HEAD, PUT, DELETE
PATCH /notices/1                 204
DELETE /notices/1                404
GET /notices/1                   404
GET /news
```

The text `Water comes at 6` has 16 letters, so `GET` and `HEAD` both say `Content-Length: 16`. `PATCH` is refused with the list of allowed methods. After `DELETE` the same `GET` gives 404.

## Understand The Problem

- The path is checked first, then the method, then whether the notice is there.
- A used number never comes back after `DELETE`.
- `GET` and `HEAD` never change the board.

> **Note:** RFC 9110 calls `GET` and `HEAD` safe, because they only read. `PUT` and `DELETE` are idempotent: sent twice, they leave the board as if sent once. A second `POST` makes a second notice, which is why a browser asks before it sends a form again.

## Coming Up With The Solution

### Example 1: a morning at the board

`PUT /notices/3 a` gives 201 and the largest number is 3. `DELETE /notices/3` gives 204. `POST /notices b` gives 201 with `Location: /notices/4`. `GET /notices` gives the body `1`.

**Why this example?** The board was empty before the `POST`, and still the new number is 4.

### Brute force

Search a list of all notices for each request. With 20000 requests that can be some hundred million steps, and it brings nothing.

### Optimal

First decide the kind of path: the board, one notice, or unknown. Then go through the methods of that kind. A `Map` holds the texts, and one more number, the largest ever used, is raised by `POST` and `PUT`. `HEAD` runs the same code as `GET` and only leaves out the body.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Writing `if (notices.get(n))` to ask whether a notice is there. An empty text counts as false, so the notice seems to be missing. Use `has`.

**Path first, method second, notice third, and the answer is always clear.**
