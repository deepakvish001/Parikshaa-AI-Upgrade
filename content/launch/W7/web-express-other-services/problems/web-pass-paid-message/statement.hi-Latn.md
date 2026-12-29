**`payments.js` me `POST /payments/events` likho**, jo router wahan hai usi par: ye payment company ka wo message leta hai ki bus pass ka paisa aa gaya. `express` use kar sakte ho. `server.js` taiyaar hai: `process.env.PORT` par sunta hai, `GET /passes/:no` rakhta hai, aur checks `POST /company/send` se company ban sakte hain.

```json
{"id": "evt_501", "type": "pass.paid", "data": {"pass": "HYD-2041", "days": 30}}
```

**Kya ye unhi se aaya?** `X-Timestamp` me time hai, Unix **seconds** me. `X-Signature` me `<timestamp>.<body>` ka HMAC SHA-256 hai, chhote hex letters me, secret `process.env.PAY_SECRET` ke saath. Body ka har byte ginta hai, jaisa bheja gaya, apne space aur line breaks ke saath.

- Koi header nahi hai, signature galat hai ya doosri lambai ka, ya time `now()` (`clock.js` se, milliseconds me) se `300` seconds se zyada door hai: `401` aur `{"error": "Not from the payment company"}`.

**Phir ek hi baar karo.**

- `pass.paid`: `passes.js` ka `await addDays(pass, days)`, phir `200` aur `{"received": true}`.
- Koi aur `type`: wahi jawab, kuch nahi hota.
- Company ek event dobara bhej sakti hai, **usi pal me** bhi. Ek `id` apne din ek hi baar jodta hai; jawab har baar `200` hai.
- `addDays` dheema hai aur kabhi kabhi reject hota hai; tab koi din nahi jude. Jawab `500` do. Company wo event phir bhejti hai, aur tab kaam hona chahiye.

Ids memory me rah sakte hain. Signatures ko `node:crypto` ke `timingSafeEqual` se compare karo.
