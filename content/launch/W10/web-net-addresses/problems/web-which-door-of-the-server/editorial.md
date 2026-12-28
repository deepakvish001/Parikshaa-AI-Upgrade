## Problem

**Find the port each address knocks at, and count the different pairs of host and port.**

```text
Input                            Output
4                                443
https://society.example/notice   8080
http://society.example:8080/     80
http://society.example           443
https://society.example          3
```

`https` without a port means 443, `http` means 80, and 8080 is written. The last address repeats the first door, so there are three.

## Understand The Problem

- A written port always wins over the scheme's own.
- `http` and `ws` can meet at one door, because the door is only host and port.

> **Note:** The browser hides the scheme's own port in its address bar, but the connection still goes there. In the Network tab, "Remote Address" shows a number after a colon: that is usually this port. The table comes from the WHATWG URL standard.

## Coming Up With The Solution

### Example 1: three visitors

`ws://A.test/x:9` has the host `A.test` and no port, so it knocks at 80. `http://a.test:80` has 80 written. `https://a.test` goes to 443. In small letters the doors are `a.test:80`, `a.test:80`, `a.test:443`: two different ones.

**Why this example?** The first two look different in three ways and still share one door.

### Brute force

Compare each door with all doors before it. With 5,000 addresses that is up to about 12.5 million comparisons. It is still quick here, but it grows with the square of `n`.

### Optimal

First cut off everything from the first `/`, `?` or `#` after `://`. What remains is the host, perhaps with `:` and a port. No port: look it up by scheme. Then join the host in small letters and the port to one text and put it into a set. The size of the set is the answer.

## Writing The Solution

Read the input, call `gateRegister`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) set operations and the extra space is O(n).

Common mistake: Searching for `:` in the whole address. A time such as `10:30` in the rest is then read as a port.

**Bring every address to the same plain form first, then comparing is easy.**
