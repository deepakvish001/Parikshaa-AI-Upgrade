## Samasya

Har order line par wo price lagao jo us second lagu tha.

## Samasya samjho

Ye as-of join hai: dono tables mein dish common hai, par time ki condition "sabse aakhri jo baad ka na ho" hai. 4 cases par dhyan do: ek din mein kai badlaav, ek hi timestamp ki 2 entries, pehle price se pehle ka order, aur NULL price.

**Kyun ye example?** Dish 10 ka price 2 orders ke beech badalta hai, isliye sirf dish par join galat hoga.

> **Note:** Timestamps ek fixed format ka text hain, isliye text compare karna hi time compare karna hai.

## Hal tak pahuncho

Order lines se shuru karo, kyunki har line ek baar aani chahiye. Har line ko uski dish ki un sab rows se `LEFT JOIN` karo jinka `effective_from <= ordered_at` hai. Ab line ke paas 0 ya zyada candidates hain; 0 par wo NULL ke saath bachi rehti hai.

Phir har `line_id` ka ek candidate chuno: sabse naya time, phir sabse bada `price_id`. Sirf `MAX(effective_from)` se chunoge to tie ki dono rows reh jaati hain.

NULL price bhi asli jawab hai ("menu se hata"), isliye use jeetne do.

## Code likho

Pehla tab yahi karta hai. Doosra history ko ek badlaav se agle tak ki ranges banata hai aur har line ko uski range se join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: badlaav se ek second pehle aur theek us par order, timestamp ka tie, purani date wali late entry, aur bina price wali dish.

**Time complexity:** `L` lines aur har line ke `c` candidate prices par rank karna `O(Lc log(Lc))` hai.

> **Note:** Bade data par `(item_id, effective_from)` ka index join ko poori history scan karne se bachata hai.
