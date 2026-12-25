## Samasya

**Har innings ko ek tag do: did not bat, century, fifty, duck ya other.**

## Samasya samjho

Koi row hatti ya judti nahi hai. Hum bas ek column jodte hain jiski value `runs` aur `not_out` par depend karti hai.

> **Note:** `runs` NULL ho sakta hai, aur NULL zero nahi hota. Jisne batting hi nahi ki, usne duck nahi banaya.

- 50 aur 100 apne band ke andar aate hain.
- 0 not out duck nahi hai.
- `innings_id` se sort karo.

## Hal tak pahuncho

1. Ek batter 0 par out, doosra 0 not out. **Kyun ye example?** Runs same hain par tag alag, yaani sirf `runs` kaafi nahi.
2. Scores 49, 50, 99 aur 100. **Kyun ye example?** Kinaron wali har galti yahin pakdi jaati hai.

`CASE` apni branches upar se neeche check karta hai aur pehli true branch par ruk jaata hai. Isliye `runs >= 100` ko `runs >= 50` se pehle likhna zaroori hai, tab doosri branch ka matlab apne aap 50 se 99 ho jaata hai. `runs IS NULL` sabse pehle rakho, taaki gayab value soch samajhkar handle ho aur chupke se `ELSE` mein na jaaye.

Ek galat raasta jo aasaan lagta hai, wo hai `CASE runs WHEN NULL THEN ...`. Ye form `=` se compare karta hai, aur `NULL = NULL` kabhi true nahi hota.

## Code likho

Pehla tab ek single `CASE` hai. Doosra har group alag banakar `UNION ALL` se jodta hai; chalta hai, par har condition ko haath se alag rakhna padta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein 112 century branch par rukta hai, 64 fifty par, Kabir ka 0 `not_out = 0` ke saath duck par, aur 23 `ELSE` tak pahunchta hai.

**Time complexity:** `innings` ka ek scan, `O(N)`. Sort primary key par hai, isliye SQLite ko alag se sorting nahi karni padti. `UNION ALL` wala version table ko paanch baar scan karta hai.

**Branches ko khaas se aam ke order mein rakho, aur NULL ka faisla sabse pehle karo.**
