## Problem

**Write one HTTP reply as text, with the right length and only the parts that belong to it.**

```text
Input                      Output
2                          "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: 7\r\n\r\nchai 10"
GET 200 OK                 "HTTP/1.1 201 Created\r\nContent-Length: 10\r\n\r\n₹40 🍛"
1
Content-Type: text/plain
"chai 10"
POST 201 Created
0
"₹40 🍛"
```

The rupee sign is 3 bytes and the plate of curry 4, so the second body is 10 bytes long although it shows 5 characters.

## Understand The Problem

- The empty line is needed even when no body follows: it says that the headers are over.
- The length stands after the given headers in our version; the web does not care about the order of different headers.
- A quote or a line end in the body is one byte; only the printed JSON form shows it as two letters.

> **Note:** Open the network tab of the browser's tools and click a page: `Content-Length` is often among the response headers. RFC 9110, section 8.6, has its rules.

## Coming Up With The Solution

### Example 1: a sweet for a guest

`GET`, `200 OK`, no headers, body `é₹`. The status line comes first. The body has 2 + 3 = 5 bytes, so `Content-Length: 5` follows, then the empty line, then `é₹`. For `HEAD` the same text would stop after the empty line.

**Why this example?** Two characters, five bytes: the difference cannot be missed.

### Brute force

Look at the code point of every character and add its 1 to 4 bytes. This is right and quick enough; it is only more to write.

### Optimal

Ask for the byte count of the whole string. Then answer two questions apart: a length goes out unless the status is 204 or 304; a body goes out when a length does and the method is not `HEAD`.

## Writing The Solution

Read the input, call `writeReply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `body.length`. With plain English text it works for months, and the first `₹` cuts the end off the menu.

**The length counts what travels, and that is bytes.**
