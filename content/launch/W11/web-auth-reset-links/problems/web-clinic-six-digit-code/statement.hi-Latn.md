Clinic ke waiting room me ek tablet rakha hai. Patient phone number likhta hai, SMS se chhe digit paata hai, aur sign in ho jaata hai. Chhote code ko sakht niyam chahiye, aaj ek bhi nahi. **`codes.js` theek karo**; baaki har file di hui hai.

| Request | Body | Jawab |
|---|---|---|
| `POST /codes` | `{"phone"}` | `202` aur neeche wala JSON, har phone ke liye |
| `POST /sign-in` | `{"phone", "code"}` | `200` aur `{"name": "Kavita Rao"}`, session cookie ke saath; warna `401` |

```json
{"message": "If this phone is with us, a code is on its way."}
```

- Anjaan phone ko wahi jawab milta hai, par SMS nahi.
- Code `dice.js` ka `randomBelow(1000000)` hai, hamesha chhe digit me likha hua: 42 yaani `"000042"`, aur `"42"` galat hai.
- Wo 10 minute (9 min 59 s baad haan, 10 min 0 s baad nahi) aur ek hi baar chalta hai.
- **5 galat tries** ke baad wo khatam: phir sahi code bhi `401`. Ek hi pal ki tries bhi ginti hain, har ek.
- Naya code purane ko khatam karta hai, tries zero se.
- Code usi phone ke saath chalta hai jise bheja gaya.
- `phone` ya `code` gayab, ya text nahi: `400`. Har `400` aur `401` ki body `{"error": "…"}` hai.

Aap `express` aur `zod` use kar sakte hain, aur `Date.now()` ki jagah `bench.js` ka `now()`. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage badhata hai aur outbox dikhata hai. Asli server me aisa kuch nahi hota.
