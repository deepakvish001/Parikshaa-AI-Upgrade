## Problem

**Follow each request from redirect to redirect and say what the last one looked like, or that there were too many.**

```text
Input                                                  Output
3 3                                                    200 GET https://school.test/desk no no
https://ration.test/form 302 /new                      200 PUT https://school.test/desk yes no
https://ration.test/new 308 https://school.test/desk   200 GET https://ration.test/ no no
http://ration.test/ 301 https://ration.test/
POST https://ration.test/form yes yes
PUT https://ration.test/form yes yes
GET http://ration.test/ no yes
```

The first request arrives at the school as a `GET` without body and pass, the second still as a `PUT` with its body.

## Understand The Problem

- A status alone does not make a redirect; it also needs a location.
- `304` means "your copy is still good", so nothing is followed there.
- The pass is tied to an origin: another scheme or port is already another origin.

> **Note:** Turn on "Preserve log" in the network tab and send a form: often you see a `302` or `303` and then a `GET`. The browser's rules are in the Fetch standard under "HTTP-redirect fetch".

## Coming Up With The Solution

### Example 1: a changed ration card

`PATCH` with body and pass goes to `https://a.test/1`, which answers `301` to `/2`. Only `POST` would change, so all stays. `/2` answers `303` to `http://a.test/3`: the method becomes `GET`, the body goes, and `https` to `http` takes the pass too. `/3` is not listed: `200`.

**Why this example?** Both rules, for the method and for the pass, are seen at work in two steps.

### Brute force

Play the rules and search the table line by line. With 5,000 requests, 21 looks each and 8,000 lines that is over 800 million comparisons.

### Optimal

The rules need no trick, only care. Put the table into a map once, then each request takes at most 21 quick looks. Test for a redirect first, then for the limit, then change the method, then the address, then the pass.

## Writing The Solution

Read the input, call `followAll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + q) and the extra space is O(m).

Common mistake: Comparing the new origin with the first one of all. A request that comes home again would get its pass back, though another server could have sent it there.

**On the way you may lose the body and the pass, but you never get them back.**
