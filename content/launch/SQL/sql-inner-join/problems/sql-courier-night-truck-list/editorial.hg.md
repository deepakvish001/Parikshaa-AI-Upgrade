## Samasya

**1000 g ya usse bhaari woh parcels dikhao jo do alag cities ke beech jaate hain, dono hub names ke saath.**

## Samasya samjho

Ek parcel row `hubs` table ko **do baar** point karti hai: ek baar `from_hub` se aur ek baar `to_hub` se. Humein dono hubs ka naam aur city ek hi row par chahiye.

## Hal tak pahuncho

**Main idea: same table ko do baar join karo, do alag aliases ke saath.** Ek ko `o` (origin) bolo aur doosre ko `d` (destination). Har alias `hubs` ki apni copy jaisa kaam karta hai.

Ek chhota case: parcel hub 1 se hub 2 jaata hai, aur dono hubs Pune mein hain. **Kyun ye example?** Hub ids alag hain, par city same hai, to yeh parcel list mein nahi aana chahiye. Isliye hum `o.city` ko `d.city` se compare karte hain, `from_hub` ko `to_hub` se nahi.

Jis parcel ka `to_hub` NULL hai, woh `d` ki kisi row se match nahi karta, to inner join use hata deta hai, aur humein yahi chahiye.

> **Note:** "1000 grams ya usse zyada" mein 1000 bhi aata hai. `>=` use karo.

## Code likho

`parcels` ko `hubs` se `o` ke naam se join karo, phir `d` ke naam se dobara join karo, city aur weight par filter lagao, aur `parcel_id` se sort karo. Doosra tab hub names ko alag tareeke se nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein parcel 1 Pune se Nagpur jaata hai aur 2500 g ka hai, to list hota hai. Parcel 2 800 g ka hai aur Pune ke andar hi rehta hai. Parcel 3 sirf 400 g ka hai.

**Time complexity:** `parcels` ka ek scan, aur har row ke liye `hubs` mein do primary key lookups, yaani `O(P log H)`. Scan primary key ke order mein chale to output pehle se `parcel_id` order mein hota hai.

> **Note:** Aise aliases do jo role batayein (`o`, `d`), `h1` aur `h2` nahi. Tab ulta column jaldi pakad mein aata hai.

**Common mistakes:** "alag city" decide karne ke liye hub ids ya hub names compare karna, weight ke liye `>` lagana, aur aisa `LEFT JOIN` jo unassigned parcels ko andar aane de.
