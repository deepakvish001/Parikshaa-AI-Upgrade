## Samasya

**Har team ke liye latest round se pehle ki place, abhi ki place, aur kitni places chadhi, dikhao.**

## Samasya samjho

Place kahin stored nahi hai. Table do baar banani padegi: ek baar latest round ke bina, ek baar uske saath.

- Dhula match dono sides ko 1 point deta hai.
- Points aur wins mein barabar teams ek place share karti hain.
- Jis team ne abhi koi match nahi khela, uski bhi row aati hai.

> **Note:** Latest round poori league ka hota hai. Jo team us round mein nahi kheli, uske points dono tables mein same hain, phir bhi uski place badal sakti hai.

**Kyun ye example?** Har team do baar khelti hai, ek upar jati hai aur do phisalti hain, isliye `places_gained` ka sign check karna aasaan hai.

## Hal tak pahuncho

Ek match mein do teams hoti hain, isliye `UNION ALL` use har side ki ek row bana deta hai. `teams` se `LEFT JOIN` bina match wali teams ko bachata hai.

Dono totals unhi rows se aate hain. Abhi wala sab kuch ginta hai. Pehle wala row tabhi ginta hai jab `round_no` latest round se chhota ho.

Ab `RANK` usi result par do baar chalta hai. Tie ke baad iska gap bilkul league ka niyam hai.

Doosra tab behtar teams ginta hai.

## Code likho

Chaar blocks: latest round, sides, totals, places. Aakhri step mein pehle wali place minus abhi wali.

[[code-tabs]]

## Jaancho aur seekho

Bina match wali league, sirf ek round, dhula match aur bye wali team try karo.

**Time complexity:** `M` matches aur `T` teams par join aur grouping lagbhag `O(M log M)` hai, aur place dena `O(T log T)`.

**Seekh:** movement ke liye teams ki same list par do standings banao, phir ghatao.
