## Samasya

**Har section ke liye dikhao ki kitni kitaabein lauti, unme se kitni time par, aur wo hissa poore percentage me.**

Sample me Fiction ki 3 me se 2 kitaabein time par hain, to wo 66 paata hai, aur History 0.

## Samasya samjho

> **Note:** Percentage matlab do counts aur ek division. SQL likhne se pehle tay karo ki kis count me kaun si rows hain.

- **Neeche wala number:** sirf lauti hui kitaabein.
- **Upar wala number:** due date ko ya pehle lauti.
- **Decimal kaato:** 3 me se 2 matlab 66, 67 nahi.
- **Kuch nahi lauta:** NULL, kyunki jaanchne ko kuch nahi.

## Hal tak pahuncho

Teen lauti kitaabein lo, do time par. Jawab 66 hai.

**Kyun ye example?** Ye sabse chhota case hai jahan hisaab ka kram maayne rakhta hai. `2 / 3 * 100` 0 deta hai, kyunki SQLite do integers divide karke pehle hi fraction phenk deta hai. `100 * 2 / 3` `200 / 3` banata hai, jo 66 hai.

`COUNT(returned_on)` sirf non-NULL dates ginta hai, to yahi neeche wala number hai. Upar ke liye `CASE` time par lauti kitaab ko 1 deta hai. Bahar wali kitaab ki comparison unknown hoti hai, wo `ELSE 0` me jaati hai.

> **Note:** SQLite me zero se divide karne par NULL aata hai, jo bina return wale section ke liye theek wahi hai jo chahiye.

## Code likho

`section` se group karo aur teeno expressions likho, pehle 100 se multiply karke. Doosra tab decimal me hisaab karta hai aur `CAST` se kaatta hai, `NULLIF` division ko bachata hai.

[[code-tabs]]

## Jaancho aur seekho

Due date wale din ka return test karo (on time), bina return wala section (0, 0, NULL), aur ek tihai aur do tihai hisse (33 aur 66).

**Time complexity:** ek scan aur grouping, lagbhag `O(n log n)`.

**Aam galtiyan:** multiply se pehle divide karna; neeche `COUNT(*)` rakhna; `<=` ki jagah `<`; `ROUND`, jo 66.7 ko 67 bana deta hai.
