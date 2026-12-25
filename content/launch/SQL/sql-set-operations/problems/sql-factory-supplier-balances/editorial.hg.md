## Samasya

**Har supplier ki ek line do jismein `billed`, `paid` aur `balance` ho, jo 3 registers se banti hai.**

## Samasya samjho

- Har supplier dikhna chahiye, isliye result `suppliers` se chalta hai.
- Teeno 3 registers row by row match nahi karte. Bill ka koi jodidaar payment nahi hota.
- Do barabar bills bhi 2 bills hi hain.

## Hal tak pahuncho

**Kyun ye example?** Ek supplier lo jiske 2500 ke 2 bills hain. Sahi total 5000 hai.

Saare registers ko `suppliers` se join karoge to har bill har payment ke saath jud jaayega aur sums phool jaayenge. Isliye unhe aas paas join nahi karte. **Hum unhe ek ke neeche ek rakhte hain**, har row ko ek `billed` aur ek `paid` value dete hain, aur jo column use nahi hota usmein 0.

Kaunsa stacking? `UNION` repeat rows hata deta hai, to 2500 ke wo dono bills ek ban jaate hain. `UNION ALL` har row rakhta hai.

> **Note:** Jab har row ek alag event ho to `UNION ALL` lagao. `UNION` tabhi lagao jab sach mein har distinct row ek hi baar chahiye.

## Code likho

Stack ki hui rows ek CTE mein jaati hain. `LEFT JOIN` bina entry wale suppliers ko bachata hai, aur `COALESCE` unke NULL sums ko 0 banata hai. Doosra tab har register ke liye ek subquery use karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Bharat Castings ki rows (8000, 0), (1200, 0) aur (0, 3000) banti hain. Sums 9200 aur 3000 hain, to balance 6200 hai.

**Time complexity:** teeno 3 registers ek baar scan hote hain, phir join aur group hota hai, aur result sort hota hai: `n` rows ke liye lagbhag `O(n log n)`. `UNION ALL` khud koi sorting nahi karta, jabki `UNION` ko repeats dhoondhne ke liye extra kaam karna padta hai.

> **Note:** Har paise wali report ko do bilkul same entries se test karo. Chhoota hua `ALL` turant pakda jaata hai.
