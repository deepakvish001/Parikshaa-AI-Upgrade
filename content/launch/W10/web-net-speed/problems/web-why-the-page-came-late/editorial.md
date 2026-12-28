## Problem

**Follow the page load and give the start and end of every file and the number of connections opened.**

```text
Input                   Output
5 50                    0 150
shop.example 100 1 -    150 280
shop.example 80 2 1     150 260
img.example 60 1 1      150 190
shop.example 40 1 1     280 310
shop.example 30 1 2,3   310 3
```

At 150 three files are found at once. The idle connection goes to file 4 because of its priority, so file 2 must pay the set-up of 50 and holds up file 5.

## Understand The Problem

- The start is the moment a file gets its connection, before the set-up.
- Two hosts never share a connection.
- An idle connection is always used before a new one is opened.

> **Note:** The network tab of the browser tools draws exactly this waterfall, with parts for waiting, connecting and receiving. Six is the usual number for HTTP/1.1; with HTTP/2 many files share one connection.

## Coming Up With The Solution

### Example 1: seven pictures

Set-up 10, seven files of 20 ms at one host, no needs. Six start at 0 and end at 30. The seventh starts at 30 on an idle connection and ends at 50. Opened: 6.

**Why this example?** It shows both limits at once: the seventh waits, but it does not pay for a set-up.

### Brute force

Search all files for the next end and all waiting files for the best start. With 40,000 files waiting at one host that is hundreds of millions of steps, and sorting them again each time is worse.

### Optimal

Only end times matter, so a heap of running files gives the next one. Empty it of all files with this time first: free the connections and lower the count of open needs of the files behind them. Then each host that changed starts files from its own heap, ordered by priority and number. Each file enters and leaves two heaps once.

## Writing The Solution

Read the input, call `loadPage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Starting a file right after the first of several ends in one millisecond. A better file may be found by the next of them.

**First let everything end that ends now, then decide who goes next.**
