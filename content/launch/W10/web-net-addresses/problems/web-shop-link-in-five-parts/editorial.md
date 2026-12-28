## Problem

**Cut a web address into scheme, host, path, query and fragment, and write `-` for what is not there.**

```text
Input                                             Output
2                                                 https sarees.example /silk/red size=free price
https://sarees.example/silk/red?size=free#price   http loom.example - - -
http://loom.example
```

`https` stands before `://`, the host runs up to the first `/`, the query `size=free` stands between `?` and `#`, and `price` follows the `#`. The second link has nothing after its host.

## Understand The Problem

- `?` and `#` are not printed, but the first `/` of the path is.
- A mark with nothing after it gives an empty part, and that is `-` too.

> **Note:** Open the browser's console on any page and type `location.pathname`, `location.search` and `location.hash`. There the last two keep their mark. The form of an address is described in RFC 3986, section 3.

## Coming Up With The Solution

### Example 1: a link with a long ending

Take `http://a.test/m?x=1/2#z?`. The first `#` gives the fragment `z?`. The rest is `http://a.test/m?x=1/2`; its first `?` gives the query `x=1/2`. In `http://a.test/m` the first `/` after `://` gives the path `/m` and the host `a.test`.

**Why this example?** The query holds a `/` and the fragment holds a `?`, and neither cuts anything.

### Brute force

Walk letter by letter and remember the part you are in. It is just as fast, but each mark needs its own rule for each part, and one is easily forgotten.

### Optimal

Cut from the back. A `#` ends everything before it, so the fragment goes first. In the rest, the first `?` starts the query. What is left has only host and path, and the first `/` divides them. Each cut is one search, so a link of 300 letters needs a few hundred steps.

## Writing The Solution

Read the input, call `fiveParts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) for a link of L letters and the extra space is O(L).

Common mistake: Searching the whole link for `?` first. A `?` after the `#` is only a letter of the fragment.

**Cut off the last part first, and the marks inside it can no longer mislead you.**
