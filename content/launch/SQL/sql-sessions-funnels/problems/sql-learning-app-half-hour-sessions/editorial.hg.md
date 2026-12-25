## Samasya

**Har user ke events ko wahan todo jahan khamoshi 30 minutes se lambi ho, phir tukde gino aur sabse lamba nikalo.**

## Samasya samjho

Session time ka fixed block nahi hai. Jab tak user 30 minute ke andar wapas aata rahe, session chalta hai, isliye woh ghanton tak ja sakta hai.

> **Note:** Theek 1800 seconds par split nahi hota. "Same session" ka test `<= 1800` hai.

## Hal tak pahuncho

Maano events 23:50, 00:05 aur 00:20 par hain. **Kyun ye example?** Ye midnight aur ghadi ke do aadhe ghante paar karta hai, phir bhi har gap 15 minute ka hai, to ye 1800 seconds ka ek hi session hai. Sirf pichhle event se gap matter karta hai. Har event par 1 lagao agar woh session shuru karta hai, warna 0; marks ka running total har session ko apna number de deta hai.

## Code likho

`strftime('%s', ...)` se time ko poore seconds banao, taaki boundary exact rahe. User se partition kiya `LAG` pichhla time deta hai; pehle event par woh NULL hota hai aur `CASE` 1 deta hai. Running `SUM` sessions ko number deta hai. Pehle user aur number se group karo, phir user se.

[[code-tabs]]

## Jaancho aur seekho

30 minute ka gap aur 30 minute 1 second ka gap, ek saath active do users, ek hi second ke kai events aur khoyi hui ghadi test karo. NULL rows pehle hatao, warna woh extra events ban jaate hain. **Time complexity:** window ke sorts sabse bhari hain, `N` events ke liye `O(N log N)`.
