## Samasya

Wo entries batao jo do lists me se sirf ek me hain, saath me list ka naam.

## Samasya samjho

Entry matlab poora pair `booking_ref` aur `seat`. Repeat bekaar shor hai, aur bina seat wali entry ko bina seat wali entry se match hona chahiye. Badli hui seat do rows ban kar dikhti hai, har list se ek.

## Hal tak pahuncho

`EXCEPT` isi ke liye bana hai. Ye poori rows compare karta hai, NULL ko NULL ke barabar maanta hai aur har row ek baar deta hai. Lekin ek hi direction me kaam karta hai: agency minus airline. Isliye tables ulat kar ise do baar chalate hain.

Dono results `UNION ALL` se ek ke neeche ek rakhte hain. Labels alag hain, to overlap ho hi nahi sakta, aur duplicate hatane ko kuch nahi.

Set operators left se right chalte hain. Isiliye har `EXCEPT` apni alag subquery me hai.

**Kyun ye example?** MN330 sirf hamare paas hai aur PQ410 sirf unke paas, to dono direction ek-ek row deti hain.

> **Note:** `seat` par `=` wala join do NULL ke liye kabhi true nahi hota. SQLite me `IS` lagana padta.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Badli hui seat, ek taraf aur dono taraf NULL seat, repeat row aur khaali list test karo.

**Time complexity:** `EXCEPT` rows ko sort karta hai ya temporary index banata hai, to har difference lagbhag O(n log n) ka hai. k differences ka final sort O(k log k) leta hai.

**Do lists compare karni ho to dono taraf se ghatao.**
