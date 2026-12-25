## Samasya

**Teen events ki entries shortlist karo, do houses chhod kar, jahan athlete ne heat jeeti ho ya 80 ya zyada score kiya ho.**

## Samasya samjho

Teen niyam hain aur teeno sach hone chahiye. Sirf teesre ke andar chunne ki chhoot hai.

> **Note:** SQL pehle `NOT` lagata hai, phir `AND`, phir `OR`. `AND` ke bagal wale har `OR` ke around brackets lagao.

## Hal tak pahuncho

Allowed values ki list ke liye `IN` hai, aur banned values ki list ke liye `NOT IN`. Ye comparisons ki lambi chain se chhote hain aur inme galti kam hoti hai.

Do banned houses ko `<>` se likho toh jodne wala `AND` hona chahiye. `house <> 'Yellow' OR house <> 'Black'` har row ke liye sach hai, kyunki koi house dono ke barabar nahi ho sakta.

Teesra niyam hai `(heat_place = 1 OR points >= 80)`.

**Kyun ye example?** Brackets na hon toh 95 points wala Shot Put athlete bhi aa jaata hai, kyunki tab `OR points >= 80` akela khada ho jaata hai.

## Code likho

Doosra tab yahi logic seedhe comparisons se likhta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Aman jeet se paas hota hai aur Banu points se. Chetan, Dev aur Ela mein se har ek koi ek niyam todta hai.

**Time complexity:** har row ek baar test hoti hai, yaani `O(n)`; primary key `entry_id` ka kram pehle hi de deti hai, warna `k` results ko sort karne ka kharch `O(k log k)` hai.

**Aam galtiyan:** `OR` ke around brackets na lagana, `>= 80` ki jagah `> 80`, aur do mein se sirf ek house hatana.

**Har niyam ek tukda hai; brackets tukde ko jod kar rakhte hain.**
