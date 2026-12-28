In Cuttack, customers book a pickup on a web page. One address may have two pickups waiting. Since Monday a city gateway stands before our server. It speaks `https` with the customer and plain `http` with us. Now the third customer each morning hears "Two pickups from you are waiting already", and the links in the answers do not open. **Mend `server.js`.**

**Two settings.** Neither says anything about the other.

| Setting | Meaning |
|---|---|
| `BEHIND_GATEWAY` is `true` | Every request comes through the gateway. With any other value, or none, callers reach our server directly |
| `NODE_ENV` is `production` | Real customers. With any other value, or none, it is a laptop or a rehearsal |

**What the gateway does.** It writes the address of whoever called it at the **end** of `X-Forwarded-For`, after what stands there already: `10.0.0.9, 203.0.113.20`. It sets `X-Forwarded-Proto` and `X-Forwarded-Host` afresh, to what the customer used. But anyone can send such headers, to it and to us.

`POST /pickups` with `{"street": "Buxi Bazaar"}` answers `201`:

```
{"id": "…", "address": "203.0.113.20", "link": "https://pickup.example/pickups/…"}
```

- `address` is the customer's real address, which nobody can choose for themselves. `book.js` counts by it. Without a gateway it is the address of the connection.
- `link` begins as the customer's own request did. Without a gateway that is `http` and the `Host` header.
- The cookie `pickup` is `HttpOnly` and `SameSite=Lax`. In production it is also `Secure`, elsewhere never.
- An answer of `500` says `{"error": "Something went wrong"}` in production, and the error's message elsewhere. In both it goes to our log. Other errors stay as they are.

You may use `express`.
