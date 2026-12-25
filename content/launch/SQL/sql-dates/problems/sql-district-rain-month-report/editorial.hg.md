## Samasya

**Data me aane wale har calendar mahine ke liye ek line banao, jisme padhi gayi values ki ginti aur unki total baarish ho.** Saare stations ek saath gine jaate hain.

## Samasya samjho

Column me poori date hai, par report monthly hai. To har date ko utna chhota karna hai jitna uske mahine ka naam ho.

- Saal us naam ka hissa hai.
- 0 ek asli reading hai. Wo gini jaati hai.
- NULL reading nahi hai. Wo nahi gini jaati, par uska mahina phir bhi dikhta hai.

> **Note:** Poochho ki do rows ek hi group me kab aati hain. Yahan jawab hai "wahi saal aur wahi mahina", sirf "wahi mahine ka number" kabhi nahi.

**Kyun ye example?** Do alag saalon se, mahine ke dono siron ke din, dikha dete hain ki tumhare groups sahi jagah kate hain ya nahi.

## Hal tak pahuncho

Sabse aasaan lagne wali key hai `strftime('%m', read_on)`. Ye ab tak ke har July ke liye `'07'` deta hai, to do saal ki report unhe chupchap mila deti hai. Koi error nahi aata, aur ek saal ke test data par jawab sahi bhi dikhta hai.

Saal saath rakhne se ye theek hota hai: `strftime('%Y-%m', read_on)` se `'2025-07'` milta hai. Ye text time ke order me sort bhi hota hai, kyunki saal pehle hai aur mahine ke do digits hain.

Ab gino aur jodo. `COUNT(rain_mm)` sirf values ginta hai, jabki `COUNT(*)` bina padhi rows bhi gin leta. Sirf NULLs ka `SUM` NULL hota hai, isliye use `COALESCE` me lapeto. `WHERE` se NULL rows mat hatao, warna poora bina padha mahina gayab ho jaata hai.

## Code likho

Ek grouped query kaafi hai. Doosra tab do integers par group karta hai aur `printf` se label banata hai.

[[code-tabs]]

## Jaancho aur seekho

December ke baad January, 29 February 2028, zero wala mahina aur NULL wala mahina try karo.

**Time complexity:** `N` rows ka ek scan aur mahine ke text par sort, `O(N log N)`. Extra space mahino ki ginti ke saath badhta hai.

**Takeaway:** saal ke bina mahina calendar ka mahina nahi hota.
