## Samasya

**2005 se 2015 tak chhapi har copy ka title aur saal dikhao.**

Sample me *Kite Season* (2008) aur *Clay Lamps* (2013) chuni gayi. 1999 wali book bahut purani hai aur 2021 wali bahut nayi.

## Samasya samjho

Do limits hain, sabse chhota saal aur sabse bada saal. Row tabhi rehti hai jab dono ke andar ho. "Dono saal shaamil" zaroori baat hai: 2005 ya 2015 ki book bhi shelf par jayegi.

> **Note:** `BETWEEN a AND b` me `a` aur `b` dono aate hain. Chhoti value pehle likho: `BETWEEN 2015 AND 2005` kuch bhi match nahi karta.

## Hal tak pahuncho

Saal 2004, 2005, 2015 aur 2016 try karo.

**Kyun ye example?** Ye dono ends aur unke bahar wale padosi hain. Sample ke 2008 aur 2013 galat sign se bhi sahi lagte hain, par ye chaar nahi.

## Code likho

`WHERE` ke saath `BETWEEN` lagao. Doosra tab yahi range do comparisons ko `AND` se jodkar likhta hai, `>=` aur `<=` ke saath, `>` aur `<` ke saath nahi.

[[code-tabs]]

## Jaancho aur seekho

2005 ke liye 2005 se 2015 wala check sahi hai. 2016 ke liye galat.

Range me koi book na ho to result khali hai. Har row ek copy hai, isliye ek book ki do copies do baar aani chahiye. `DISTINCT` unhe mila dega.

**Time complexity:** har row ek baar check hoti hai, `O(n)`.

**Aam galtiyan:** `<` ya `>` se koi end saal chhod dena, bada saal pehle likhna, aur dohri copies hata dena. Range query chalane se pehle dono ends zor se bolo aur poochho ki kya har ek andar aata hai.
