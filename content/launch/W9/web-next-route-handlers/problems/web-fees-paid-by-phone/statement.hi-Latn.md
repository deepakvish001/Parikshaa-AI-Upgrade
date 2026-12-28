Members apni fees phone se dete hain. Paisa aane par payment service club ki site ko `/api/payments` par ek `POST` se batati hai:

```json
{"id": "pay-1", "kind": "paid", "member": "Ritu Bisht", "rupees": 1200}
```

Abhi site har us insaan par bharosa karti hai jo aisa message bheje. **`app/api/payments/route.ts` theek karo.** Baaki files taiyaar hain.

Service header `x-seal` me ek **seal** daalti hai. Wo body ke text se nikaali jaati hai, **theek waise jaise wo bheja gaya**, har space aur line break ke saath. `lib/seal.ts` ka `sealOf(text)` hamari taraf wahi kaam karta hai.

- Seal nahi hai ya match nahi karti: `401`, body kuch bhi ho.
- Seal match karti hai, par body JSON object nahi, ya `paid` message me text `id`, text `member` ya number `rupees` nahi: `400`.
- `paid` message `notePaid` se likha jaata hai, aur jawab `200` hai. Pehla page use dikhata hai.
- Service ko pakka na ho ki message pahuncha, to wo use phir bhejti hai. Wahi `id` **ek hi baar** likhi jaati hai, aur jawab har baar `200` hai.
- Koi aur `kind`, jaise `refunded`, hamare liye khabar nahi: `200`, aur kuch nahi badalta.

Jawabon ki body tumhari apni hai. Aazmaane ke liye `/desk/seal` par koi text `POST` karo: wo wahi seal deta hai jo service bhejti.
