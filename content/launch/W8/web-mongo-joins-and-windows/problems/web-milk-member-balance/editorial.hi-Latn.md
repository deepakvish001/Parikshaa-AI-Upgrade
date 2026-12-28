## Idea

Us collection se shuru karo jo tay karta hai ki **lines kaunsi hongi**. Har member ki line chahiye, isliye `members` se shuru karo. Phir do lists lao, pours aur payments, aur **har list ko alag se jodo**.

## Ek-ek kadam

**1. Do lookups, ek ke baad ek.**

```js
{ $lookup: { from: "pours", localField: "_id", foreignField: "member", as: "pours" } },
{ $lookup: { from: "payments", localField: "_id", foreignField: "member", as: "payments" } },
```

Savita Patil ke document me ab do lists hain: `pours` me 28600 aur 22000, `payments` me 20000 aur 5000.

**2. Document ke andar hi jodo.**

```js
earned: { $sum: "$pours.paise" },
paid: { $sum: "$payments.paise" },
```

`$pours.paise` saari rakmon ki list hai. `$project` me `$sum` aisi list ko jod deta hai. Khaali list par wo 0 deta hai, aur yahi maanga gaya hai.

**3. Balance.** `$subtract` apne alag stage me, kyunki `earned` aur `paid` `$project` ke baad hi bante hain.

## Jaal: do lists ek saath unwind

Man karta hai ki dono lists par `$unwind` lagao aur phir `$group`. Dekho Savita Patil ke liye pehla `$unwind` kya deta hai: 2 documents, har pour ka ek. Har ek me ab bhi dono payments hain, isliye doosra 2 × 2 = 4 deta hai. Ab har pour do baar hai, aur har payment bhi:

| | sahi | dono `$unwind` ke baad |
|---|---|---|
| `earned` | 50600 | 101200 |
| `paid` | 25000 | 50000 |

Ek pour aur ek payment ho to 1 × 1 = 1 aur sab sahi. Isiliye ye galti chhote test se nikal jaati hai aur mahine ke aakhir me dikhti hai.

`$addToSet` se dohraav hatana bhi ise nahi bachaata: barabar rakam ke do asli pours ek ban jaate hain.

## Lists lambi hon to

Lookup wahin par jod bhi sakta hai: use `pipeline: [{ $group: { _id: null, paise: { $sum: "$paise" } } }]` do. Tab hazaar documents ki jagah ek number aata hai. Dono collections me `member` par index har haal me madad karta hai.

## Aam galtiyan

- **`pours` se shuru karna**: bina pour wale members aate hi nahi, wo bhi nahi jin par paisa baaki hai.
- **Khaali result ka `$first`**: field missing hoti hai aur balance `null`. `$ifNull` ya `$sum` lo.

## Poora solution

[[code-tabs]]
