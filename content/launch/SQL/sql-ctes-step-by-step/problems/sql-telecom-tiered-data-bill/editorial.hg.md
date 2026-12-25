## Samasya

Har subscriber ka November 2026 ka bill banao: fee aur extra data ka slab wala charge.

## Samasya samjho

Jawab ke liye pehle total chahiye, phir allowance check, phir 2 daam. Ye sab 1 `SELECT` mein likhoge to wahi lamba expression baar baar aayega.

**Kyun ye example?** Isme 1 user limit se thoda upar hai, 1 andar hai aur 1 ke kuch extra GB hain.

> **Note:** "Shuru hua GB poora GB" wala rule mahine ke extra par lagta hai. Har session ko round karne se bill alag aata hai.

## Hal tak pahuncho

Har step ko naam do:

1. `used`: har subscriber ke MB. `subscribers` se shuru karo, log ko `LEFT JOIN` karo aur date filter `ON` mein rakho. `WHERE` wala filter bina usage walon ko hata dega.
2. `extra`: allowance se upar shuru hue GB, integer division ke saath `(MB + 1023) / 1024`.
3. `priced`: `MIN(extra_gb, slab_gb)` low rate par aur `MAX(extra_gb - slab_gb, 0)` high rate par.

Mahine ka end `used_at < '2026-12-01'` likha jata hai. `'2026-11-30 10:00:00'` jaisa text `'2026-11-30'` se bada hota hai, isliye `BETWEEN` aakhri din kho deta hai.

## Code likho

Pehla tab inhi steps par chalta hai. Doosra `LEFT JOIN` ki jagah 0 MB wali rows jodta hai aur `CASE` se daam lagata hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: bilkul allowance, usse 1 MB upar, bilkul slab ka end, NULL meter reading aur bina session wala subscriber.

**Time complexity:** `N` sessions ko join aur group karna `O(N log N)` hai; `S` subscribers ka daam aur sort `O(S log S)` hai.

> **Note:** Har CTE ko alag se check kar sakte ho: usse select karo aur rows padho. Ek-ek kadam chalne ka sabse bada fayda yahi hai: galat bill ko usi step tak pakad sakte ho jisne use banaya.
