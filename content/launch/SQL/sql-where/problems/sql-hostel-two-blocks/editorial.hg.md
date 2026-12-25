## Samasya

**Block B ya block D me rehne wale har student ka naam aur block dikhao.**

Sample me Binod (block B) aur Charu (block D) list me hain. Asha aur Dev block A me rehte hain, isliye wo nahi.

## Samasya samjho

`WHERE` ek baar me ek row dekhta hai. Ek row ka theek ek block hota hai, to har row ke liye sawaal hai: kya ye block B hai, **ya** D hai?

> **Note:** Bolchaal me hum "block B aur D" kehte hain, par SQL me ye `OR` hai. `block = 'B' AND block = 'D'` ek value se do cheezein hone ko kehta hai, isliye kuch nahi lautata.

## Hal tak pahuncho

Blocks A, B, C, D aur E ke students socho. Sirf B aur D wale bachne chahiye.

**Kyun ye example?** C, B aur D ke beech me hai. Range ya "A nahi" jaisa rule C ko andar aane deta hai, isliye ye case dono ko pakadta hai.

## Code likho

Do comparisons ko `OR` se jodo. Har taraf poori comparison honi chahiye: `block = 'B' OR 'D'` ka matlab wo nahi jo dikhta hai. `IN ('B', 'D')` yahi baat chhote me kehta hai.

[[code-tabs]]

## Jaancho aur seekho

Ek row haath se check karo: Charu ke liye `'D' = 'B'` galat hai aur `'D' = 'D'` sahi, to `OR` sahi hua aur wo list me rahi.

Agar B ya D me koi nahi rehta, to result khali hai. Ek block me same naam wale do students do alag log hain, isliye `DISTINCT` mat lagao.

**Time complexity:** har row ek baar check hoti hai, `O(n)`.

**Aam galtiyan:** `OR` ki jagah `AND` likhna, `block <> 'A'` likhna, aur aisi range lagana jo block C bhi le aaye.
