## Idea

`deleteOne` aur `deleteMany` wahi filter lete hain jo `find` leta hai. Fark ye hai ki `find` me galat filter ho to galat list dikhti hai, aur `deleteMany` me galat filter ho to data chala jaata hai. Wapas laane ka koi button nahi.

Sabse khatarnak filter khaali wala hai. `{}` ka matlab hai "har document", isliye `deleteMany({})` poora collection saaf kar deta hai. Wahan pahunchna aasaan hai: filter us cheez se bana jo caller ne bheji, aur caller ne kuch bheja hi nahi.

## Ek-ek kadam

**1. Ek slip.** `deleteOne` ek report lautata hai jisme `deletedCount` hai, 0 ya 1. `true` ya `false` ke liye bas yahi chahiye; pehle `findOne` ki zaroorat nahi.

**2. Pehle din, phir database.** Aadhi raat ki date banao aur dekho ki wo date hai bhi ya nahi. Din na mile to text `undefinedT00:00:00+05:30` banta hai, aur wo bhi date nahi hai, isliye ek hi test har case pakad leta hai:

```js
const midnight = new Date(`${day}T00:00:00+05:30`);
if (Number.isNaN(midnight.getTime())) return null;
```

**3. Kai slips.** `{ paidOn: { $lt: midnight } }` date ko sirf date se compare karta hai. Jis slip me `null` hai, ya field hi nahi, wo kisi date se "chhoti" nahi hai, isliye wo bina kisi aur condition ke bach jaati hai.

## Aam galtiyan

- **Condition sirf `if (day)` par jodna.** Din na ho to filter `{}` hi rehta hai aur saari slips chali jaati hain, unpaid wali bhi.
- **`$not` ke saath `$gte`.** Sunne me wahi baat lagti hai, par ye har us cheez ko dhoondhta hai jo us din ya uske baad ki nahi hai, aur usme `null` aur gayab field bhi aate hain.
- **`new Date("2026-10-01")`.** Ye UTC ki aadhi raat hai, yaani India me subah 5:30. Raat 1 baje paid hui slip ek din pehle hi chali jaayegi.
- **Hamesha 204 dena.** Error nahi aaya, par ho sakta hai kuch delete hi na hua ho.

Ek achhi aadat: pehle usi filter ko `find` ya `countDocuments` ke saath chalao aur dekho ki kya jaane wala hai.

## Poora solution

[[code-tabs]]
