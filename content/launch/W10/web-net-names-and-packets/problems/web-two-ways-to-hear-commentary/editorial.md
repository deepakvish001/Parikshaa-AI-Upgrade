## Problem

**What does each app get at every arrival, one over UDP and one over TCP?**

```text
Input      Output
5          udp batter | tcp batter
1 batter   udp the | tcp -
3 the      udp ball | tcp -
4 ball     udp hits | tcp hits the ball
2 hits     udp hard | tcp hard
5 hard
```

Pieces 3 and 4 come before piece 2. The radio plays them at once. The text app gets nothing until piece 2 is there, and then three words together.

## Understand The Problem

- One arrival can give the text app no word, one word or many.
- If a piece never comes, the text app gets nothing after it, however much arrives.
- The number decides whether a piece is a copy, not the word.

> **Note:** Web pages usually need every byte in order: HTTP/1.1 and HTTP/2 run over TCP (RFC 9293). Live calls often use UDP (RFC 768), where a late word is worth nothing.

## Coming Up With The Solution

### Example 1: one over of a match

Arrivals 2, 1, 2, 3. Piece 2 is held, the next wanted is 1. Piece 1 comes: hand over 1 and 2, now 3 is wanted. The copy of 2 is smaller than 3, so it is dropped. Piece 3 is handed over at once.

**Why this example?** it has an early piece, a filled gap and a copy.

### Brute force

Keep the held pieces in an array and sort it after each arrival. When 40000 pieces wait behind the first one, that is hundreds of millions of comparisons.

### Optimal

UDP just returns the word. For TCP keep `next`, the number the app waits for, and a `Map` of held pieces. Drop a piece below `next`. Otherwise store it, and as long as the map has `next`, hand it over and go on. Each piece enters and leaves the map once.

## Writing The Solution

Make one `Listener`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `if` in place of `while`: when a gap is filled, only one piece goes out and the others stay behind.

**UDP passes on what comes; TCP passes on what is next.**
