## Samasya

**Har mahine ke orders ki ginti aur sales dikhao.**

Pehle sample me July ke teen orders 115 rupees ke hain aur August ke do orders 145 rupees ke.

## Samasya samjho

Month ka koi column nahi hai, isliye date se banate hain.

> **Note:** Yahan saal bhi mahine ka hissa hai. January 2026 aur January 2027 alag rows hain, isliye pehle 7 characters lo, sirf character 6 aur 7 nahi.

## Hal tak pahuncho

Dates `'2026-01-10'` aur `'2027-01-12'` lo. **Kyun ye example?** `'01'` par group karne se dono jud jati hain; `'2026-01'` aur `'2027-01'` par group karne se alag rehti hain.

`GROUP BY` sirf column hi nahi, expression bhi leta hai. `substr(ordered_on, 1, 7)` ki same value wali saari rows ek group banati hain.

## Code likho

`COUNT(*)` har order ginta hai, bill bhara ho ya nahi. `SUM(amount)` NULL chhod deta hai, par sirf NULL wale mahine ka sum NULL aata hai, isliye `COALESCE(..., 0)` lagao. ISO text date ke order me hi sort hota hai.

[[code-tabs]]

## Jaancho aur seekho

Sample par `'2026-07'` me 60, 30 aur 25 aate hain, yaani 3 orders aur 115. `'2026-08'` me 45 aur 100.

**Time complexity:** ek scan aur bane hue month par sort, `O(n log n)`. `ordered_on` par simple index akela expression ki grouping ka kaam nahi hatata.

**Common mistakes:** month number par group karna, `COUNT(amount)`, aur `COALESCE` bhoolna.
