## Problem

**Read answers out of a text that arrives in torn pieces, and report each one in the piece where it ends.**

```text
Input                                                            Output
3 5                                                              2 200 "2 chai"
GET GET POST                                                     4 200 "milk, 2"
"HTTP/1.1 200 OK\r\nContent-Length: 6\r\n\r\n2 ch"               4 201 ""
"aiHTTP/1.1 200 OK\r\nTransfer-Encoding: chu"                    answers 3
"nked\r\n\r\n4\r\nmilk\r\n3\r\n, 2\r"
"\n0\r\n\r\nHTTP/1.1 201 Created\r\ncontent-length: 0\r\n\r\n"
""
```

The first answer lacks two letters after piece 1. The end mark of the second is spread over pieces 3 and 4, and the third needs no letter after its headers.

## Understand The Problem

- A piece says nothing about the borders of answers; TCP only promises the right order of the bytes.
- The size line `0` is not yet the end: trailer lines and an empty line follow.
- An answer to `HEAD` may name a length and still has no body.

> **Note:** In a terminal, `curl -v --raw` on a page that is made while it is sent often shows the chunk sizes. The rules are in RFC 9112, sections 6.3 and 7.1. A real reader closes the connection when both length headers are there, because that is used for attacks.

## Coming Up With The Solution

### Example 1: a torn size line

The pieces are `1`, `0\r`, `\nabc`. After the first the reader keeps the open line `1`. The second makes it `10\r`. The `\n` closes it: hexadecimal `10` is 16 letters, and `abc` leaves 13 missing.

**Why this example?** A reader that judged each piece alone would have read the sizes 1 and 0.

### Brute force

Glue the piece on and read the answer again from its start. With 140,000 pieces of one letter and 20,000 chunks that is over a billion steps.

### Optimal

The reader is always in one of six states: status line, header, letters of a plain body, chunk size, line end after a chunk, trailer. A line is stored until its `\n` comes; letters are only counted down. Each state says what the next one is, so no letter is read twice.

## Writing The Solution

Make one `ReplyReader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L + p) and the extra space is O(L).

Common mistake: Looking for `0\r\n\r\n` to find the end of a chunked body. The letters of a chunk may hold just that.

**Remember what you are waiting for, not what you have already read.**
