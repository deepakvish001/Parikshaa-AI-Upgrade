**Write security headers in `server.js`, and make `pages.js` fit them, so that only our own scripts run.** An old program delivers a patient's advice as finished HTML, and a `<script>` hidden in it once ran. The headers tell the browser what a page may do.

**Every answer** carries these headers: pages, `clinic.css`, `404` and `500` too.

| Header | Value |
|---|---|
| `Content-Security-Policy` | the six rules below, with `;` between them |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `same-origin` |
| `X-Frame-Options` | `DENY` |

```text
default-src 'self'; script-src 'nonce-…'; object-src 'none';
base-uri 'none'; form-action 'self'; frame-ancestors 'none'
```

**One exception:** the chemist shows `/widget` inside his page. Only there, `frame-ancestors` has the address from `process.env.CHEMIST` in place of `'none'`, and `X-Frame-Options` is missing.

**Our scripts.** For `…` call `newNonce()` once for each answer. A script runs only if its tag brings the same word: `<script nonce="…">`.

- Each script that we wrote gets it.
- The advice goes onto the page unchanged. A script inside it gets nothing.
- The policy also stops `onclick="…"`. Give this work to the page's script, with `addEventListener`.

**Example.** `/visit?ticket=visit-of-ravi`: `200`, two scripts, and only ours has the word.

You may use `express`. The server listens on `process.env.PORT`.
