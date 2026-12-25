## Samasya

**Har doctor ke likhe hue prescriptions aur wo prescriptions gino jo pharmacy ne kabhi diye hi nahi.**

## Samasya samjho

Data ek chain hai: doctor, prescription, dispensing. Har kadam par koi row na ho, ye ho sakta hai, aur aakhri kadam par kai rows ho sakti hain.

> **Note:** Join ke baad ginne se pehle bolo ki joined result ki ek row ka matlab kya hai. Yahan wo ek prescription ka ek part ho sakta hai.

## Hal tak pahuncho

1. Ek doctor bina prescription ke. **Kyun ye example?** Doctor 0 aur 0 ke saath rehna chahiye.
2. Ek prescription jo 3 parts mein diya gaya. **Kyun ye example?** Wo 3 rows banata hai par hai 1 prescription.
3. Ek prescription jiska eklauta pack wapas aa gaya. **Kyun ye example?** Aakhir mein wo diya hi nahi gaya.

Wapas aaya pack match nahi hona chahiye, isliye `returned = 0` `ON` mein jaata hai. Tab bina match wale prescription ka `dispense_id` NULL hota hai: chain ke andar ek anti join. Dono numbers distinct `rx_id` values ginte hain, ek saari rows par aur ek sirf NULL rows par.

## Code likho

Doosri query pehle har prescription ki ek row banati hai, isliye `DISTINCT` ki zarurat nahi padti.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Rao ki 3 rows hain. Sirf ORS wali row mein dispensing hai, to `written` 3 aur `not_given` 2 hai. Usha ki ek row hai jisme sab NULL hai: `rx_id` NULL hai, aur `COUNT(DISTINCT ...)` NULL ko chhod deta hai.

Samay chain ke saath index lookups, phir grouping aur distinct counts ke liye sorting hai, `n` joined rows ke liye lagbhag `O(n log n)`.

**Aam galtiyan:** bina `DISTINCT` ke `COUNT`; `returned` bhool jaana; `returned` ko `WHERE` mein test karna.
