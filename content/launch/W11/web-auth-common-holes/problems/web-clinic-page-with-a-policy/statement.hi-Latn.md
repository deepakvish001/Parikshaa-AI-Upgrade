Doctors ka purana program patient ki salah bana-banaya HTML me deta hai. Pichhle mahine ek me `<script>` chhupa tha, aur wo chal gaya. Ab clinic ko doosri deewar chahiye: aise headers jo browser ko batayein ki page kya kar sakta hai. **Unhe `server.js` me likho, aur `pages.js` ko unke hisaab se badlo.**

**Har jawab** me ye headers hain: pages, `clinic.css`, `404` aur `500` me bhi.

| Header | Value |
|---|---|
| `Content-Security-Policy` | neeche ke chhe niyam, beech me `;` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `same-origin` |
| `X-Frame-Options` | `DENY` |

```text
default-src 'self'; script-src 'nonce-…'; object-src 'none';
base-uri 'none'; form-action 'self'; frame-ancestors 'none'
```

**Ek hi chhoot:** chemist `/widget` ko apne page ke andar dikhata hai. Sirf wahan `frame-ancestors` me `'none'` ki jagah `process.env.CHEMIST` ka address hai, aur `X-Frame-Options` nahi hota.

**Hamari scripts.** `…` ke liye har jawab me `newNonce()` ek baar bulao. Script tabhi chalti hai jab uske tag me wahi word ho: `<script nonce="…">`.

- Hamari likhi har script ko ye milta hai.
- Salah page par bina badle jaati hai. Uske andar ki script ko kuch nahi milta.
- Policy `onclick="…"` ko bhi rokti hai. Ye kaam page ki script ko do, `addEventListener` se.

**Example.** `/visit?ticket=visit-of-ravi`: `200`, do scripts, aur word sirf hamari wali me.

Aap `express` use kar sakte hain. Server `process.env.PORT` par sunta hai.
