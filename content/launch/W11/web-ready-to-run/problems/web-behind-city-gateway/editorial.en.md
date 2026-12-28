## The idea

Before you believe a line, ask **who wrote it**. With a gateway in front, our server never meets the customer. At the other end of its connection is always the gateway, so every customer has the same address, and the third one is refused.

The gateway tells us in headers who called. But a header is only text, and the customer can write the same text. So there are two questions: is there a gateway at all, and which part of the header is from its hand?

## Step by step

**1. Which entry is true?** Take this list:

```
X-Forwarded-For: 198.51.100.1, 203.0.113.55
```

The gateway writes at the end. So the last entry is what the gateway **saw**, and everything before it is what somebody **said**. We count one hop back, no further:

```js
if (behindGateway) app.set("trust proxy", 1);
```

Now `req.ip` is the last entry. `req.protocol` and `req.host` follow the other two headers, so the link needs no `if` of its own. Without this line Express believes no such header, and all three speak of the connection.

**2. The gateway has its own setting.** Whether something stands before the server is a fact about the network. `NODE_ENV` does not know it. Production without a gateway would then believe every caller.

**3. What production changes.** The cookie becomes `Secure`, so the browser sends it by `https` alone. Do not take that from `req.secure`: one wrong header, and the cookie goes out bare. And the customer no longer reads our paths in an error:

```js
if (status >= 500) console.error(error);
```

This line stands beside the answer, not in place of it. What we hide from the customer we need ourselves.

## Common mistakes

- **`app.set("trust proxy", true)`.** It believes the whole list and takes the first entry. Write a new address each time, and the limit of two is gone. Write a neighbour's address, and you use up theirs.
- **`if (process.env.BEHIND_GATEWAY)`.** The text `"false"` is true.
- **One flag for everything.** Then nobody can rehearse with the gateway.

With two gateways in a row the number is 2. It is the count of your own machines, never a guess. And `NODE_ENV=production` also changes Express itself: its built-in error page no longer shows the stack.

## The whole solution

[[code-tabs]]
