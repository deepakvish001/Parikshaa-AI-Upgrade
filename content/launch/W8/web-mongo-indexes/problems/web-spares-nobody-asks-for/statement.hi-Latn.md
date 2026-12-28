Saalon me repair shop ke har aadmi ne ek index joda, aur kisi ne hataya nahi. Har naya job un sab me likhna padta hai. **`spares.js` poora karo**, jo batata hai ki kaun se indexes hatane hain.

```
node tidy.js jobs 2026-03-31T09:00:00+05:30

drop brand_1: unused
drop customer.phone_1: covered
jobs: 9 indexes now, 7 after
```

`tidy.js` taiyaar hai. Wo MongoDB ka jawab padhta hai, `jobs-indexes.json` (`listIndexes` se) aur `jobs-usage.json` (`$indexStats` se, alag order me), aur `spares(indexes, usage, now)` ko bulata hai. `now` aur har `accesses.since` `Date` object hain. `{name, why}` ki list lautao, kisi bhi order me.

1. **Khaas indexes** hain `_id_` aur wo sab jinme `unique`, `sparse`, `partialFilterExpression` ya `expireAfterSeconds` hai, value kuch bhi ho. Ye kabhi hataye nahi jaate, aur kisi doosre ka cover bhi nahi ginte.
2. **`"unused"`**: `accesses.ops` 0 hai, aur `accesses.since` se ginti 30 din ya zyada ki hai. Restart ginti ko wapas 0 kar deta hai, isliye isse kam din se kuch saabit nahi hota.
3. **`"covered"`**: koi doosra index, **jo rahega**, iske saare fields se shuru hota hai, usi order me, aur directions ya to sab same hain ya sab ulti. Isliye `{a: 1, b: -1}` ko `{a: -1, b: 1, c: 1}` cover karta hai, `{a: 1, b: 1, c: 1}` nahi.
4. Agar do indexes ek doosre ko cover karte hain, to sirf wo hatega jo `indexes` me baad me hai.

Jo index unused hai wo `"unused"` hi kehkar hatega, chahe covered bhi ho.
