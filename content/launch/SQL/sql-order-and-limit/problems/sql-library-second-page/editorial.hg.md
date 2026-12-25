## Samasya

**Catalogue ka doosra page return karo: title aur phir sticker number ke order mein books 5 se 8.**

## Samasya samjho

Page ek lambi sorted list ka tukda hai. Humein order chahiye, kitni rows chhodni hain aur kitni rakhni hain.

Page 2 ke liye, jab ek page par 4 books hain, 4 chhodo aur 4 rakho. Aam rule: page `p` ke liye `(p - 1) * 4` rows chhodni hain.

> **Note:** Paging ko total order chahiye. Do rows jagah badal sakein to ek book dono page par dikh sakti hai aur doosri kisi par nahi.

## Hal tak pahuncho

Maan lo library ke paas ek physics book ki paanch copies hain, aur woh page 1 ke ant ke aas-paas padti hain. **Kyun ye example?** Unke title barabar hain, to `title` se sort karna nahi batata kaunsi copy chauthi hai aur kaunsi paanchvi.

Sticker number unique hai, isliye `ORDER BY title, book_id` har book ko theek ek jagah deta hai.

Phir `LIMIT 4 OFFSET 4` pehli chaar jagah chhodta hai aur agli chaar rakhta hai. List chhoti ho to jo bacha hai wahi milta hai, shayad kuch bhi nahi. Koi special check nahi chahiye.

## Code likho

Dono column se sort karo, phir query ke ant mein slice jodo.

[[code-tabs]]

## Jaancho aur seekho

Sample mein 7 books hain, to page 2 par sirf teen hain: Numbers, Ocean aur Rivers.

**Time complexity:** index ke bina database sort karte hue pehli 8 rows rakhta hai, lagbhag `O(n log 8)`. (`title`, `book_id`) par index ho to woh 4 entries paar karke 4 padhta hai. Bada `OFFSET` phir bhi chhodi gayi saari rows paar karta hai.

**Common mistakes:** ek title ki copies ko jod dena, 4 wala `LIMIT` chhod dena, barabari ulti direction mein todna, ya tie-break ko kismat par chhodna.
