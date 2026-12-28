## Problem

**Read one HTTP request and tell its method, path, query, host and number of header lines.**

```text
Input                           Output
1                               POST /orders table=4 canteen.test 3
6
POST /orders?table=4 HTTP/1.1
Host: canteen.test
Content-Type: text/plain
Content-Length: 11

2 samosa ok
end
```

The first line gives `POST`, `/orders` and `table=4`. Then `Host`, `Content-Type` and `Content-Length` make three header lines. The line `2 samosa ok` stands below the empty line, so it is the body.

## Understand The Problem

- The first line is not a header and is not counted.
- `Host` can stand at any place among the headers.
- A port, like `:8080`, belongs to the value of `Host`.

> **Note:** On the real line each of these lines ends with two invisible characters, called CR and LF. Our program has taken them away. To see a real request, open the network tab of your browser's developer tools and click on any entry. RFC 9112 describes this form.

## Coming Up With The Solution

### Example 1: an order with a remark

Take the lines `PUT /cart?id=3 HTTP/1.1`, `Host: a.test:81`, `Content-Length: 6`, an empty line and `Tea: 2`. The target gives `/cart` and `id=3`. Two headers follow, and the host is `a.test:81`. At the empty line we stop. The answer is `PUT /cart id=3 a.test:81 2`.

**Why this example?** The remark `Tea: 2` looks like a header, yet it is not counted.

### Brute force

Move through the text one character at a time and keep track of the part you are in. The time is the same, but there are many conditions to get right.

### Optimal

Let the lines do the work. Split the first line at its spaces and the target at its first `?`. Then go down from the second line until the first empty one. Count each line, and when it starts with `Host: `, keep the rest of it. A request with 20000 lines needs one short walk.

## Writing The Solution

Read the input, call `readRequest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(k).

Common mistake: Looking for `Host` or a `:` in all lines. The body can hold any text, also a line that looks exactly like a header.

**First find where the headers end, then read only what stands above.**
