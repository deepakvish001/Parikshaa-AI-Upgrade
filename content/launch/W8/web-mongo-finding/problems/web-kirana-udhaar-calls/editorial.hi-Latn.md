## Idea

Filter ki har line sach honi chahiye, yaani seedha filter ek lamba **aur** hai. **Ya** ke liye `$or` ko chhote filters ki list dete hain. **Nahi** ke liye operator ko `$not` me lapet dete hain. Mushkil hissa wo hai jo hai hi nahi: MongoDB me `null` ek value hai, aur field ka na hona alag baat, par seedha filter `{ paidOn: null }` dono ko dhoondh leta hai.

## Ek-ek kadam

**1. Sirf `null`.** `{ paidOn: { $type: "null" } }` value ka type poochta hai, aur jo field hai hi nahi uska koi type nahi. Purani slips ke liye `{ paidOn: { $exists: false } }`.

**2. Phone hai.** Yahan dono tarah ka "kuch nahi" nahi chahiye, aur `{ phone: { $ne: null } }` dono ko bahar rakhta hai.

**3. Aur ke saath ya.** Jo hamesha sach hona chahiye wo bahar rehta hai, jisme choice hai wo list me jaata hai:

```js
{
  paidOn: { $type: "null" },
  phone: { $ne: null },
  $or: [{ paise: { $gt: 50000 } }, { givenOn: { $lt: before } }],
}
```

**4. Upar nahi.** `$lte` sirf wo documents dhoondhta hai jinme rakam hai. `{ paise: { $not: { $gt: limit } } }` sawaal ko ulta kar deta hai, isliye bina `paise` wali slip bhi mil jaati hai: wo pakka upar nahi hai.

## Aam galtiyan

- **Unpaid ke liye `{ paidOn: null }`.** Jinki slip kisi ne dekhi hi nahi, unhe bhi call chala jaata hai, shayad us paise ke liye jo wo de chuke hain.
- **`{ phone: { $exists: true } }`.** Field hai par usme `null` hai, aur Imran ke paas dial karne ko kuch nahi.
- **Phone ki shart `$or` ke sirf ek hisse me.** Doosra hissa bina number wali slips andar aane deta hai.
- **Ek object me `$or` do baar likhna.** Doosra pehle ki jagah le leta hai, jaise kisi bhi key ke saath.

## Poora solution

[[code-tabs]]
