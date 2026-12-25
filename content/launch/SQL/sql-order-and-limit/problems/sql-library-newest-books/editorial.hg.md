## Samasya

**Har book dikhao, sabse haal mein aayi hui sabse upar.**

Pehle sample mein Kite Season January 2026 mein aayi, isliye pehle aati hai. March 2025 wali River Songs aakhir mein aati hai.

## Samasya samjho

Saari books rehti hain. Do columns dikhane hain aur aane ki date se sort karna hai, naye se purane ki taraf. Saari dates alag hain, isliye ek hi order sahi hai.

> **Note:** Teen columns "naya hona" jaisa lagte hain: catalogue number, chhapne ka saal aur aane ki date. Is sawaal ka jawab sirf `added_on` deta hai, isliye sort karne se pehle column ke naam aur matlab padho.

## Hal tak pahuncho

**Kyun ye example?** Library ko aaj ek purani book mil sakti hai. 1968 mein chhapi book jo pichhle hafte aayi, sabse upar honi chahiye, isliye `published_year` se sort karna galat hai.

Year-month-day mein likhi dates ko seedha text ki tarah compare kar sakte ho: pehle saal compare hota hai, phir mahina, phir din. Isliye `'2026-01-20'` `'2025-11-02'` se badi hai.

## Code likho

`ORDER BY` chhote se bade ki taraf sort karta hai jab tak tum kuch aur na kaho. Bade se chhote ke liye `DESC` lagao. Doosri query har date ko `julianday` se din ka number banakar sort karti hai.

[[code-tabs]]

## Jaancho aur seekho

Dry run: dates 2025-03-10, 2025-11-02 aur 2026-01-20 bahar aati hain 2026-01-20, 2025-11-02, 2025-03-10.

**Time complexity:** `n` rows padhna aur sort karna `O(n log n)` hai. `added_on` par `unique` rule ek index deta hai jise SQLite ulta padh sakta hai, aur sort bach jaata hai.

**Common mistakes:** `DESC` bhool jaana; `book_id` ya `published_year` se sort karna; `LIMIT` lagana, jo purani books chhupa deta hai.
