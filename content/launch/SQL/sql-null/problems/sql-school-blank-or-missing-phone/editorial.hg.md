## Samasya

**Un students ki list do jinke dono phone box me koi number nahi hai.**

Sample me Bala aur Dinesh list me aate hain. Anu ka doosra box khali hai, par uska mukhya number chalta hai.

## Samasya samjho

Khali text zero lambai wali ek asli value hai. Woh NULL nahi hai, isliye uske liye `IS NULL` jhooth hota hai.

> **Note:** NULL aur `''` screen par ek jaise dikh sakte hain. Kisi bhi jaanch par bharosa karne se pehle poochho ki data kaise bhara gaya.

## Hal tak pahuncho

Ye jode dekho: dono NULL, dono `''`, ek ek, aur `''` ke saath ek sahi doosra number.

**Kyun ye example?** Aakhri joda kachche columns par lage `COALESCE` ko tod deta hai: woh `''` par ruk jata hai, jo NULL nahi hai, aur number tak pahunchta hi nahi.

Isliye pehle dono tarah ke khali ko ek jaisa banao. `NULLIF(phone, '')` khali text par NULL deta hai aur baaki value waisi hi rakhta hai. Uske baad `COALESCE` asli number chun leta hai, agar ho.

## Code likho

Saaf ki hui values ko `COALESCE` me rakho aur result par `IS NULL` lagao. `student_id` par sort karo.

Doosra tab yahi niyam `AND` aur `OR` se poora likhta hai. Brackets zaroori hain: unke bina `AND` pehle judta hai aur list galat ho jati hai.

[[code-tabs]]

## Jaancho aur seekho

Ek box me `''` aur doosre me NULL wala student check karo: list me aata hai. Kisi bhi box me ek sahi number ho: list me nahi. Khali table par koi row nahi aati.

**Time complexity:** har row ek baar jaanchi jati hai, `O(n)`.
