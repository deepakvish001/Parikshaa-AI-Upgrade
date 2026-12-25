## Samasya

**Loading dock ko dobara chalao: arrival order mein truck bharo, agla parcel fit na ho to truck rawana karo.**

## Samasya samjho

Truck 3 kahan shuru hoga, yeh truck 2 ke shuru hone par tika hai. Alag rakhe parcels numbering se pehle hata sakte ho, kyunki woh kuch nahi badalte.

> **Note:** Running total ko capacity ke blocks mein kaatna packing nahi hai. Nikal chuke truck ki khaali jagah gayi.

## Hal tak pahuncho

**Kyun ye example?** 60, 50, 30 aur capacity 100: truck 1 mein 40 kg khaali jaata hai, aur 30 use istemaal nahi kar sakta.

`SUM() OVER` apne hi result ki shart par reset nahi ho sakta. Isliye state row dar row le chalo: recursive CTE jo truck number aur uska load rakhe. Har step ya to parcel jodta hai ya uske weight se naya shuru karta hai.

Doosra raasta har truck par ek baar recurse karta hai: prefix totals se agla start woh pehla parcel hai jahan is start se total capacity paar kare.

## Code likho

`queue` loadable parcels ko bina gap number deta hai, isliye `pos + 1` hamesha agla pakadta hai. `pack` un par chalta hai. Pehla aur aakhri id positions se aate hain, `MIN(parcel_id)` se nahi.

[[code-tabs]]

Recursion khatam hoti hai kyunki `pos` sirf badhta hai.

## Jaancho aur seekho

Exact fill, do halke parcels ke beech bhaari parcel, zero weight, same arrival time aur ulte ids check karo.

**Time complexity:** ek sort, phir har parcel par ek recursive step, `O(n log n)`.

**Jab har faisla pichhle par tika ho, state ko recursive CTE mein le chalo.**
