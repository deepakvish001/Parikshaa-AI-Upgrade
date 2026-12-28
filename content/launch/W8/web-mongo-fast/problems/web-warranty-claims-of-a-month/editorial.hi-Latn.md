## Idea

Purana program pehle kaam karta hai aur baad me chunta hai. Vivo ke aaj tak ke 911 claims me se har ek ke liye part laata hai aur date ka text banata hai, aur phir char me se teen phenk deta hai. Uske baad pehli line jaane se pehle poora mahina pakde rakhta hai. Ulta karo: **pehle chuno, phir kaam karo, thoda-thoda karke.**

## Ek-ek kadam

**1. Mahine ka naam nahi, samay ka tukda maango.** Index `closedOn` se sorted hai. `closedOn` se bana text kisi index me nahi hota, isliye har date ko text banakar milana padega. Par mahina to bas do palon ke beech ke saare pal hain:

```js
closedOn: { $gte: new Date("2026-02-01T00:00:00+05:30"), $lt: new Date("2026-03-01T00:00:00+05:30") }
```

Offset aadhi raat ko wahan rakhta hai jahan shop ki aadhi raat hai. Agle mahine se `$lt` ho to na 28, 30, 31 dinon ki sochni padti hai, na aakhri millisecond ki. Bas December ka dhyaan rakho.

**2. `$match`, `$sort`, phir `$lookup`.** Pipeline ki shuruaat me `$match` aur `$sort` index use kar sakte hain. MongoDB jahan ho sake `$match` ko khud aage le jaata hai, par us stage ke aage nahi jo wahi field banati hai jo tum pooch rahe ho, jaise purane code ka `month`. Use pehle likho, to ummeed par nahi rehna padta.

**3. Bina part wala claim bachao.** Khaali list ka `$first` kuch nahi deta, aur `$ifNull` use `null` bana deta hai. Seedha `$unwind` claim ko gira deta.

**4. Chalo, aur kadam ka size chuno.** `for await` memory ke batch se documents leta hai aur khaali hone par agla laata hai. Kuch na kaho to pehle batch me 101 documents hote hain aur baad wala har batch 16 MB tak ka, yahan baaki saare. `batchSize: 50` zyada se zyada 50 rakhta hai.

**5. Har line ka intezaar karo.** `await out.write` se dheema padhne wala loop ko bhi dheema kar deta hai. Iske bina memory me claims ki jagah lines jama hoti hain.

## Batch kitna bada?

Chhote batch kam pakadte hain aur zyada chakkar lagate hain. Aam size ke documents ke liye kuch sau theek hai. Ise tab set karo jab documents bade hon, ya har ek par kaam dheema ho: jis cursor se das minute koi kuch na maange, use server band kar deta hai.

## Aam galtiyan

- Index wali field ke upar **`$month`, `$dateToString` ya `$expr`**.
- **`new Date("2026-02-01")`** UTC ki aadhi raat hai, shop me 05:30.
- **28 tareekh tak `$lte`**, jo poora aakhri din kho deta hai.
- Line-line likhi jaane wali file ke liye **`toArray()`**.

## Poora solution

[[code-tabs]]
