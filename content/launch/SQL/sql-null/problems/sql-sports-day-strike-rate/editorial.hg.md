## Samasya

**Har batter ke 100 ball par run batao, aur jahan divide karne ko ball hi nahi, wahan NULL.**

Sample me Aarav ka 200.0, Bhavna ka 100.0, aur bina ball khele run out hue Chirag ko NULL milta hai.

## Samasya samjho

`NULLIF(a, b)` dono value barabar hone par NULL lautata hai, warna `a`. To `NULLIF(balls, 0)` ka matlab hai "balls, par zero ko anjaan maano". NULL se divide karne par NULL aata hai, aur yahi jawab chahiye.

> **Note:** SQLite zero se divide par pehle hi NULL deta hai, par kai doosre database error dekar ruk jate hain. `NULLIF` tumhari baat saaf kehta hai aur dono me chalta hai.

## Hal tak pahuncho

20 ball par 30 run, 7 ball par 0 run, aur 0 par 0 lo.

**Kyun ye example?** Pehle me asli division chahiye, doosra 0.0 hi rehna chahiye, aur sirf teesra NULL hai.

Integer ke saath `30 / 20` 1 hota hai. `100.0` likho, aur divide se pehle guna karo, taaki decimal bache rahen. `balls` ka NULL apne aap aage chala jata hai.

## Code likho

`NULLIF` sirf neeche wale hisse par lagao, division ko `ROUND(..., 2)` me rakho, aur `player_id` par sort karo. Kisi ko filter mat karo: bina rate wala batter bhi sheet par rehta hai.

Doosra tab `100.0` se shuru karta hai, wahi soch alag kram me.

[[code-tabs]]

## Jaancho aur seekho

3 ball par 2 run check karo: jawab 66.67 hai. Dekho ki duck par 0.0 aaye aur bina ball wale batter par NULL. Khali table par koi row nahi aati.

**Time complexity:** rows par ek pass, `O(n)`, aur primary key ke kram me alag sort nahi chahiye.
