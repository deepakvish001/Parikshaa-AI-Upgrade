## Samasya

**Film festival ke har din ki ek line print karo, chale hue shows aur bike tickets ke saath, chahe us din kuch bhi na hua ho.**

Pehle sample mein 6 November ki `shows` mein koi row nahi hai, phir bhi report mein woh din 0 aur 0 ke saath aana chahiye.

## Samasya samjho

> **Note:** Query sirf unhi rows ko group kar sakti hai jo maujood hain. Khaali din ki koi row nahi hoti, isliye sirf `shows` ko group karke woh din kabhi print nahi hoga.

- Pehla aur aakhri din `festival` se aate hain, `shows` se nahi.
- Cancelled show kisi ginti mein nahi aata. Jis din ke saare shows cancel hue, woh din phir bhi print hota hai.
- Ticket count missing ho (NULL) to tickets nahi judte, par show chala hua maana jayega.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein ek khaali din, ek cancelled show aur ek festival ke bahar ka show hai, to har rule ek baar dikh jata hai.

Pehle dinon ki list banao. Recursive CTE `first_day` se shuru hota hai aur ek-ek din jodta hai jab tak `last_day` na aa jaye. Phir us list par shows ko `LEFT JOIN` karo, taaki har din bacha rahe.

Cancelled wali condition `ON` mein rehni chahiye. `WHERE` mein woh join ke baad chalti hai aur us din ko hata deti hai jiske saare shows cancel hue the.

> **Note:** `COUNT(*)` khaali din ko 1 dega, kyunki din khud ek row hai. `show_id` ko count karo, aur khaali `SUM` ko `COALESCE` se 0 banao.

## Code likho

Pehla tab seedhe dates banata hai. Doosra 0, 1, 2 jaise offsets banata hai, pehle har din ka total nikalta hai, phir join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Aisi window check karo jiska pehla ya aakhri din khaali ho, jo month end paar kare, aur jisme koi show hi na ho. Khaali `festival` table se koi row nahi aati.

**Time complexity:** `D` din aur `S` shows ho to din banana `O(D)` hai. SQLite `shows` par temporary index bana kar join lagbhag `O((D + S) log S)` mein kar sakta hai; seedha nested scan `O(D × S)` hota.

**Pehle calendar banao, phir data us par taango.**
