## Samasya

**Har film ke liye uski pehli log entry ka price aur sabse nayi entry ka price dikhao.**

## Samasya samjho

"Pehla" aur "nayi" ka faisla `set_on` se hota hai, price ke size se nahi. Paused entry (NULL) bhi ek entry hai: agar woh sabse nayi hai to `current_price` NULL hoga.

> **Note:** Poochho ki NULL ka matlab "pata nahi, peeche dekho" hai ya woh sach mein ek state hai. Yahan woh ek asli state hai.

## Hal tak pahuncho

1. Ek film ka price 150, phir 130, phir 180. **Kyun ye example?** Launch price minimum nahi hai.
2. Ek film ka price 250, 400, phir 90. **Kyun ye example?** Current price maximum nahi hai.

`film` par partition aur `set_on` par order wali window mein `FIRST_VALUE(price)` launch price deta hai. `LAST_VALUE` uska ulta lagta hai, par hai nahi. **`ORDER BY` ke saath default frame partition ke shuru se sirf current row tak jaata hai**, isliye "last" ka matlab ban jaata hai "jis row par main hoon". Isliye frame ko poore partition tak chauda karte hain. Phir film ki har row par wahi do jawab hote hain, aur `DISTINCT` ek hi chhodta hai.

## Code likho

Ek named window dono ke kaam aati hai. Doosra tab do end dates nikal kar wapas join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Monsoon Mail ki 4 rows hain; har row ko pehla 150 aur aakhri 180 dikhta hai, isliye 1 row bachti hai. Paper Boats ki ek hi entry hai, to dono jagah 200.

**Time complexity:** window har partition ko sort karti hai, `O(N log N)` (primary key yeh order de sakti hai), aur `DISTINCT` zyada se zyada ek aur sort jodta hai. Join wala tareeka ek grouping aur indexed lookups hai.

**Aam galtiyan:** default frame; price ka `MIN`/`MAX`; NULL prices hata dena.
