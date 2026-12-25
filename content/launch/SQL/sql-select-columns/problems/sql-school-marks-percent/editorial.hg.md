## Samasya

**Har row ke liye student aur uske marks poore number wali percentage mein dikhao.**

Pehle sample mein Asha ko 50 mein se 50 mile, to uski percentage 100 hai. Ravi ko 25 mein se 0 mile, to uski 0 hai. Meena ko 30 mein se 13 mile, yaani 43.33, to hum 43 dikhate hain.

## Samasya samjho

Hume do columns, `scored` aur `max_marks`, se ek naya column banana hai. Rows utni hi rehti hain, aur order se farak nahi padta. Point ke baad wala hissa hatana hai, round nahi karna.

> **Note:** SQLite mein poore number ko poore number se divide karo to answer bhi poora number aata hai. Isliye `33 / 40` 0 hai, 0.825 nahi.

## Hal tak pahuncho

School wala formula hai marks divide full marks, guna 100. **Kyun ye example?** 40 mein se 33 lo. `33 / 40 * 100` likhne par 0 aata hai, kyunki division pehle chalta hai aur fraction phenk deta hai. `33 * 100 / 40` likhne par 3300 ko 40 se divide karke 82 aata hai, aur hume yahi chahiye.

To do steps ka order zaroori hai: pehle multiply, aakhir mein divide.

## Code likho

`student` select karo, phir expression, aur `AS` se uska naam `percent` rakho. Doosri query decimals mein divide karti hai aur phir `CAST` se fraction hata deti hai.

[[code-tabs]]

## Jaancho aur seekho

Dry run: 50 mein se 50 par 5000 / 50 = 100, aur 25 mein se 0 par 0. Meena ke liye 1300 / 30 = 43. 3 mein se 2 bhi check karo, jiska answer 66 hona chahiye, 67 nahi.

**Time complexity:** table ka ek scan, yaani `n` rows ke liye `O(n)`. Kuch sort nahi hota aur index ki zaroorat nahi.

**Common mistakes:** pehle divide karna; `100 / max_marks * scored` likhna, jo full marks 30 ya 150 hone par galat hota hai; `ROUND` lagana jab task hatane ko kehta hai.
