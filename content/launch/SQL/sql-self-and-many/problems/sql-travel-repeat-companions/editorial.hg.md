## Samasya

**Wo jodiyan dhoondho jinke 2 ya zyada trips common hain.** Link table `trip_members` batati hai kaun kahan tha.

## Samasya samjho

Jodi ek trip ke andar banti hai, isliye `trip_members` ko `trip_id` par khud se join karo. Phir har jodi ke trips gino.

> **Note:** Link table mein same link 2 baar ho sakta hai. Khud se pucho: gin kya rahe ho, rows ya trips.

## Hal tak pahuncho

1. 2 dost trips 10 aur 20 par. **Kyun ye example?** Normal jodi.
2. Re-issue hua ticket. **Kyun ye example?** Dono taraf 2 rows se ek trip ki 4 joined rows banti hain.
3. Ek dost ne cancel kiya. **Kyun ye example?** Dono tickets check karne padte hain, sirf ek nahi.

**`a.traveller_id < b.traveller_id` ek hi baar mein self pairs aur mirror pairs hata deta hai.** Group ids par karo, kyunki naam repeat hote hain. Naam sirf dikhane ke liye hain, isliye jodi banne ke baad `travellers` join karte hain, har side ke liye ek baar. 2 trips wali limit groups ke baare mein hai, to wo `HAVING` mein hai, `WHERE` mein nahi.

## Code likho

Pehla tab distinct trips ginta hai. Doosra join se pehle repeats hata deta hai, jisse join chhota bhi rehta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein jodi (1, 2) ke trips 10 aur 20 hain, to 2. Jodi (1, 3) ka sirf trip 10 hai.

**Time complexity:** `k` tickets wale trip se lagbhag `k^2 / 2` jodiyan banti hain, to join ka kharch saare trips par iska sum hai. `trip_id` par index partners dhoondhta hai; phir grouping jodiyon ko sort karti hai.
