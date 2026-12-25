## Samasya

**Woh coupons list karo jo kisi paid order par nahi hain.**

## Samasya samjho

Hum kuch aisa dhoond rahe hain jo **gayab** hai. Pehle paid orders par lage codes ki list banao, phir us list ke bahar wale coupons rakho.

- Cancelled orders list mein nahi jaane chahiye.
- Bina coupon wale orders ka `coupon_code` NULL hota hai.

## Hal tak pahuncho

Seedha idea `code NOT IN (subquery)` hai. Isme 1 mashhoor trap hai.

`NOT IN` ka matlab hai "list ki har value se alag". NULL se compare karne par unknown milta hai, true nahi. Isliye list mein 1 bhi NULL ho to koi row pass nahi hoti, aur result khaali aata hai.

Coupons A aur B lo, aur paid orders jinke codes A aur NULL hain. Humein B chahiye. NULL filter ke bina kuch nahi milta.

**Kyun ye example?** Bina coupon wala ek aam order hi query todne ke liye kaafi hai.

**`NOT IN` lagane se pehle subquery se NULL hatao.**

> **Note:** `NOT EXISTS` mein yeh trap nahi hota, kyunki woh sirf poochta hai ki matching row hai ya nahi.

## Code likho

Reference `IS NOT NULL` ke saath `NOT IN` use karta hai. Doosra tab `NOT EXISTS` use karta hai.

[[code-tabs]]

## Jaancho aur seekho

Bina coupon wala paid order, sirf cancelled order par laga coupon, aur dono tarah ke orders wala coupon test karo.

> **Note:** Join ke baad `status = 'cancelled'` lagana same nahi hai: woh un coupons ko bhi rakhta hai jinke paid orders hain.

**Time complexity:** SQLite list ka index ek baar bana sakta hai, to kaam lagbhag `O((n + m) log m)` hai, aur upar se sort.

**Common mistakes:** list mein NULL chhodna, status filter bhoolna, aur absence test karne ke bajay joined rows filter karna.
