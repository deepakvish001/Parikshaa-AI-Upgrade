## Samasya

**Har plan mein un subscribers ka percentage nikalo jinhone har expiry ke baad 3 din ke andar renew kiya.**

## Samasya samjho

Do levels hain: pehle har expiry ka faisla, phir har subscriber ka. Percentage logon par hai, recharges par nahi.

> **Note:** Jis expiry ka 3 din wala window abhi khula hai, use judge nahi kar sakte. Use lost maanoge to naye customers churn jaise dikhenge.

## Hal tak pahuncho

Ek subscriber ki paanch `basic` expiries lo, chaar renew aur ek miss, aur doosre ki ek renew. **Kyun ye example?** Expiries se jawab 6 mein se 5 hai. Hamesha lautne wale subscribers se 2 mein se 1, yaani 50.0.

1. Wo expiries rakho jinka window band ho chuka hai.
2. Har ek ko `EXISTS` se mark karo: deadline tak koi baad wala recharge hai?
3. Har plan aur subscriber par marks ka `MIN` 1 tabhi hai jab sab 1 hon.
4. Plan wise aggregate karo.

## Code likho

`EXISTS` 0 ya 1 deta hai, isliye `MIN` ka matlab "sab" hai aur `SUM` log ginta hai. Divide se pehle `100.0` se multiply karo.

`LEAD` wala version bhi chalta hai: har recharge ko usi subscriber ki agli purchase date do, saare plans mein se, aur misses gino. `LEAD` khuli expiries hatane se pehle nikalo, warna data date ke paas hua renewal dikhega hi nahi.

[[code-tabs]]

## Jaancho aur seekho

Din 3 aur din 4 wala recharge, early recharge, plan switch aur theek data date par band hota window test karo. **Time complexity:** `(sub_id, recharged_on)` par index ho to `N` recharges par lagbhag `O(N log N)`.
