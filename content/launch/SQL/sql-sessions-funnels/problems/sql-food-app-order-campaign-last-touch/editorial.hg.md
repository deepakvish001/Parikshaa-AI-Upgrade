## Samasya

**Har user ke sessions number karo, phir har order uske aakhri eligible campaign touch ko do.**

## Samasya samjho

Yahan do alag windows hain. Session chhote gaps wale events ki chain hai, aur woh 30 minute se kaafi lamba chal sakta hai. 24 ghante wali window order se peeche ki taraf napi jaati hai. Touch kisi bhi ek raaste se qualify karta hai.

> **Note:** Untracked touch ka campaign NULL hota hai. Woh pehle ke named touch ko mitaata nahi.

## Hal tak pahuncho

Ek user 09:00 par push tap karta hai aur har 30 minute par kuch dekhta rehta hai, phir 10:30 par order karta hai. **Kyun ye example?** Touch 90 minute purana hai, phir bhi wahi session hai, kyunki koi bhi ek gap 30 minute se zyada nahi. Touch time ko order time se compare karke yeh pata nahi chalta.

Steps:

1. Time ko seconds mein badlo.
2. `LAG` session start flag karta hai, aur flags ka running `SUM` sessions ko number deta hai.
3. Har order ko uske allowed touches se LEFT JOIN karo.
4. Time, phir `event_id` par `ROW_NUMBER` winner rakhta hai.

## Code likho

Touch ki har condition `ON` clause mein rehti hai, taaki bina eligible touch wala order NULLs ke saath bache aur `'none'` bane.

[[code-tabs]]

Doosra approach correlated subquery se winning touch ki id chunta hai aur naam padhne ke liye wapas join karta hai.

## Jaancho aur seekho

Theek 30 minute ka gap, theek 24 ghante purana touch, ek second mein do touches aur bina touch wala user test karo. **Time complexity:** `N` events ke liye sorting `O(N log N)` hai; join mein har order ko us user ke touches jitna kharch hai, isliye `user_id` par index matter karta hai.
