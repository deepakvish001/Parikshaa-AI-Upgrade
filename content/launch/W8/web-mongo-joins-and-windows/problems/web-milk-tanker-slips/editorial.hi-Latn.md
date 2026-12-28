## Idea

Unhi slips par do sawaal: **kul kitni hain**, aur **is page par kya hai**. `$skip` aur `$limit` ke baad pehle sawaal ka jawab nahi mil sakta. `$facet` wahi documents kai chhoti pipelines me bhejta hai aur **ek document** deta hai, jisme har ek ki apni list hoti hai.

## Ek-ek kadam

**1. Ginti aur page saath-saath.**

```js
{ $match: { "slip.tanker": tanker } },
{ $facet: { all: [{ $count: "n" }], slips: onePage } },
```

`$match` pehle aata hai, isliye dono ko sirf is tanker ki slips milti hain. `onePage` pehle sort karta hai, phir `(page - 1) * size` chhodta hai, phir limit lagata hai.

**2. Envelope se bahar.** `{ $replaceRoot: { newRoot: "$slip" } }` andar wale object ko hi poora document bana deta hai. `_id` aur `receivedAt` peeche reh jaate hain.

**3. Achhe cans.** Lists ke teen operators, har ek JavaScript wale apne jodidaar jaisa:

- `$filter` elements rakhta hai: wo jinka `sour` `false` ke barabar hai.
- `$map` har element se naya element banata hai: `centre`, `litres`, `paise`.
- `$reduce` poori list ko ek value me samet deta hai.

Inke andar `$$can` element hai; ek dollar wala `$cans` document ki field hai.

**4. Jod aur text.** Agle stage me `$cans.paise` saari rakmon ki list hai, aur `$sum` use jod deta hai; khaali list ka jod 0 hai. Text ke liye `$reduce` `""` se shuru hota hai. Jab tak ab tak ka text (`$$value`) khaali hai, akela naam lo, warna `", "` aur naam jodo.

**5. Total.** Kuch-nahi par `$count` **koi document nahi** deta, 0 bhi nahi. Anjaan tanker ke liye `all` `[]` hota hai, isliye 0 `$ifNull` se aata hai.

## Do calls bhi theek hain

Page ke `aggregate` ke saath `countDocuments({ "slip.tanker": tanker })` bhi yahi kaam karta hai. Tab ginti sirf index se ho sakti hai. `$facet` ki ek had yaad rakho: uska poora result ek document hai, aur ek document me zyada se zyada 16 MB aata hai. Pages ke liye achha, sab kuch laane ke liye nahi.

## Aam galtiyan

- **`total` page ki lambai hai**: tabhi tak sahi jab tak saari slips ek page me aa jaayein.
- **`all[0].n`**, khaali list ke baare me soche bina: anjaan tanker par 500 aata hai.
- **`$sort` se pehle `$skip`**: har page order me hai, par us par galat slips hain.
- **`", Kagal, Bidri"`**: pehle naam se pehle comma.

## Poora solution

[[code-tabs]]
