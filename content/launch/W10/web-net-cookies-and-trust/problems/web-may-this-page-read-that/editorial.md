## Problem

**May the page's script read the answer, and did the browser have to ask first?**

```text
Input                                                Output
4                                                    same origin
https://school.example/result                        allowed
GET https://school.example:443/marks yes             blocked: answer
0                                                    allowed after preflight
404 0
0
https://school.example/result
GET https://data.board.example/marks no
1
Accept: application/json
404 0
1
Access-Control-Allow-Origin: *
https://school.example/result
GET https://data.board.example/marks yes
0
404 0
1
Access-Control-Allow-Origin: *
http://school.example
DELETE https://data.board.example/marks/7 no
0
204 2
Access-Control-Allow-Origin: http://school.example
Access-Control-Allow-Methods: PUT, DELETE
1
Access-Control-Allow-Origin: http://school.example
```

Case 1 is one origin. Cases 2 and 3 are simple requests with the same reply `*`; only the one without credentials may read it. Case 4 asks first and finds `DELETE` in the list.

## Understand The Problem

- A refused preflight means the real request never leaves.
- `blocked: answer` is different: the server has done its work, only the script cannot read the result.
- `GET`, `HEAD` and `POST` need no place in the list of methods.

> **Note:** This is CORS. The browser console names the missing header when it blocks an answer, and the `OPTIONS` line in the network panel is the preflight. The rules are in the Fetch standard. A program outside a browser does not follow them.

## Coming Up With The Solution

### Example 1: a hostel form

Page `http://hostel.test:3000` sends `POST` with `application/json` to `http://mess.test`, no credentials. The type is not simple, so a preflight goes out. Reply: status 200, origin `*`, headers `Content-Type`. All fine. The real answer has no allow-origin at all: `blocked: answer`.

**Why this example?** The same check is needed on both replies.

### Brute force

Following the statement line by line is already quick; a case has only a few headers. The work is in getting every comparison right.

### Optimal

Give each rule its own function. `originOf` makes one text for an origin, so comparing is `===`. `passes` checks one reply and is called for both. The names of the headers that are not harmless form a list; empty list and simple method mean no preflight. One variable says whether `*` has power.

## Writing The Solution

Read the input, call `mayRead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a case of s characters and the extra space is O(s).

Common mistake: Letting `*` cover `Authorization`, or giving it power when cookies go along.

**Ask three things: same origin, must I ask first, and does this very answer name me?**
