**`app/api/payments/route.ts` theek karo, jo abhi har payment message par bharosa karta hai.** Payment service site ko `/api/payments` par `POST` se batati hai:

```json
{"id": "pay-1", "kind": "paid", "member": "Ritu Bisht", "rupees": 1200}
```

Baaki files taiyaar hain. Service header `x-seal` me ek **seal** (signature) daalti hai. Wo body ke text se nikalti hai, **theek waise jaise bheja gaya**, har space aur line break ke saath. `lib/seal.ts` ka `sealOf(text)` hamari taraf wahi karta hai.

- Seal nahi hai ya match nahi karti: `401`, body kuch bhi ho.
- Seal match hai, par body JSON object nahi, ya `paid` message me text `id`, text `member` ya number `rupees` nahi: `400`.
- `paid` message `notePaid` se likha jaata hai, jawab `200`. Pehla page use dikhata hai.
- Service ko shak ho ki message pahuncha ya nahi to wo phir bhejti hai. Wahi `id` **ek hi baar** likhi jaati hai, jawab har baar `200`.
- Koi aur `kind`, jaise `refunded`, hamare liye khabar nahi: `200`, kuch nahi badalta.

Jawabon ki body tumhari. Try karne ke liye `/desk/seal` par koi text `POST` karo: wo wahi seal deta hai jo service bhejti.
