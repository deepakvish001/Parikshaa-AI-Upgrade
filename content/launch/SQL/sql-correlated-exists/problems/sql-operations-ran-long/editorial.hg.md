## Samasya

**Wo done operations dhoondo jo apne type ke average se zyada lambe chale.**

## Samasya samjho

Limit poori table ke liye ek number nahi hai. Wo `op_type` ke saath badalti hai.

> **Note:** Correlated subquery mein andar wali table ko apna alias do. `p.op_type = o.op_type` ka matlab hai: us row jaisi rows jise main dekh raha hoon.

## Hal tak pahuncho

1. Cataract lagbhag 25 minute aur Bypass lagbhag 270. **Kyun ye example?** Ek common average har Bypass ko lamba bata deta hai.
2. 10 minute baad abandoned operation. **Kyun ye example?** Use typical time ko neeche nahi kheenchna chahiye.
3. Ek done operation jiska time likha nahi gaya. **Kyun ye example?** `AVG` NULL ko chhod deta hai, par `COALESCE(minutes, 0)` nahi chhodta.

Bahar wala `WHERE` sirf done operations rakhta hai. Subquery ko wahi status test khud chahiye, kyunki bahar ke filters andar nahi pahunchte.

## Code likho

Pehli query correlated hai. Doosri har type ka ek baar group banakar join karti hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Hernia (60 + 90) / 2 = 75 hai aur Cataract (66 + 84) / 2 = 75. Extra time operation 2 ka 15 aur operation 4 ka 9 hai.

Correlated form ki time complexity bina index ke `n` rows par `O(n²)` tak hai, aur index ke saath lagbhag `O(n·g)`, jahan `g` ek type ka size hai. Grouped form ek scan, group aur sort karta hai: `O(n log n)`.

**Aam galtiyan:** bina correlation wala average; andar status filter na lagana; missing time ko 0 maanna.

**Aage socho:** jo surgeons aksar lambe chalte hain unhe dhoondne ke liye is result ko `surgeon` se group karo aur rows gino.
