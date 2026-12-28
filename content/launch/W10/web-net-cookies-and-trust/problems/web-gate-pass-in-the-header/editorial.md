## Problem

**Find out who sent the request, then whether that person may see the path.**

```text
Input                              Output
2 1 6                              200 asha
asha /gate,/store lamp 7           403
ravi /gate moon                    401
k-81 asha 100                      200 asha
10 /store Basic YXNoYTpsYW1wIDc=   401
20 /store Basic cmF2aTptb29u       401
30 /gate Basic cmF2aTpzdW4=
40 /gate Bearer k-81
120 /gate Bearer k-81
50 /gate -
```

Ravi gets `403` with the right password and `401` with a wrong one. At 120 the token has ended, so the server no longer knows the sender.

## Understand The Problem

- `401` and `403` answer two different questions.
- The scheme may be written `basic`, `Basic` or `BASIC`.
- A token is a key: whoever holds it is taken for its owner.

> **Note:** Open the network tab of your browser and look at the request headers. A real `401` answer also carries a header `WWW-Authenticate` that names the scheme the server wants. Some servers answer `404` in place of `403`, to hide that the page is there. Real servers do not keep passwords as plain text; they keep a slow hash.

## Coming Up With The Solution

### Example 1: a password like a clock

The user `mini` has the password `6:15`, and her list holds `/lift`. The code reads `mini:6:15`. The first colon stands at place 4, so the name is `mini` and the password `6:15`. It fits. The path `/roof` is not in her list, so the answer is `403`.

**Why this example?** The pair has two colons, and only the first one is the border.

### Brute force

Search the list of users or tokens from the start for every request. With 10,000 requests and 3,000 users that is 30 million comparisons.

### Optimal

Cut off the scheme, put it in small letters. For `Basic`, read the code, cut at the first colon and look up the name. For `Bearer`, look up the token and compare the times. If no name comes out, answer `401`. Only then look for the path in the person's set.

## Writing The Solution

Read the input, call `gateAnswer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(u + k + q) and the extra space is O(u + k).

Common mistake: Checking the path first. A stranger would then learn which names exist and what they may open.

**First who, then whether.**
