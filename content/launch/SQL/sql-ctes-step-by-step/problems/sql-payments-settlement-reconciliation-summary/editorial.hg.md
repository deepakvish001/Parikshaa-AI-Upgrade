## Samasya

Har merchant day check karo: kya payout sales minus refunds ke barabar tha? Matched aur mismatched dino ki report do.

## Samasya samjho

3 tables unhi dino ko alag sides se batate hain, aur kisi din koi bhi chup ho sakta hai. Sale ka paisa na mila ho, ya bina sale wale din ka paisa de diya gaya ho.

**Kyun ye example?** Isme ek failed sale, ek refund aur 1 kam payment hai.

> **Note:** 2 sides ki raw rows ko kabhi join mat karo. 2 sales aur 2 payouts wala din 4 joined rows deta hai aur sums double ho jate hain.

## Hal tak pahuncho

1. `ledger`: 3 sources ko same columns ke saath upar-neeche rakho. Sales `expected` mein judti hain, refunds apni `refund_date` par usme se ghatte hain, payouts `settled` bharte hain.
2. `merchant_days`: merchant aur day se `GROUP BY` karo. Jo din sirf 1 source mein hai wo bhi aata hai.
3. `merchant_days` ko do baar padho, har status ke liye ek baar.

`UNION ALL` use karo. Sirf `UNION` usi din ki 2 barabar sales ko 1 bana dega.

`GROUP BY` ke bina `COUNT(*)` kuch match na ho tab bhi 1 row deta hai, isliye dono statuses hamesha dikhte hain. Bina rows ka `SUM` NULL hota hai, isliye `COALESCE` lagao.

## Code likho

Pehla tab ledger wala version hai. Doosra har source ko alag sum karke dino ki list se join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: bina sale wala payout, baad ke din kiya refund, hisson mein paid din, 2 barabar sales aur khali tables.

**Time complexity:** `N` ledger rows ko group karna `O(N log N)` hai; 2 summaries mein se har ek merchant days ko ek baar padhti hai.

> **Note:** Gap absolute values mein dikhao. Warna ek zyada payment aur ek kam payment ek doosre ko cancel karke dono problems chhupa dete hain.
