## Idea

"Har mahine aur dheema" hi suraag hai. Ek subah ka kaam hamesha lagbhag utna hi hota hai, isliye page par kuch aisa hai jo **shop ki umar** ke saath badhta hai. Andaza mat lagao: `/meter` har sawaal dikhata hai aur usne kitna dekha. Chaar baatein saamne aati hain.

| Meter kya dikhata hai | Wajah | Ilaaj |
|---|---|---|
| ek aggregate har job dekhta hai | hafta `$facet` ke andar chuna jaata hai | usse pehle `$match`, `paidOn` par index |
| kai hazaar bytes ka ek sawaal | aaj tak ke saare calls ki list | jo thode ready hain unse shuru karo |
| wahi ginti chhe baar | technicians par loop | ek `$group` |
| 120 dekhe, 5 diye | order memory me banta hai | `{status: 1, takenOn: 1}` par index |

## Ek-ek kadam

**1. `$facet` chakkar bachata hai, padhna nahi.** Uske andar ki pipelines index use nahi kar saktin. Wo sabse pehle ho to MongoDB poora collection padhta hai. Dono sums ko wahi hafta chahiye, isliye use ek baar, aage hi chuno.

**2. Chhoti taraf se shuru karo.** "Ready, aur un 1000 me nahi jinhe phone gaya" hamesha badhta rehta hai. "In 24 ready me se kisko phone gaya?" nahi badhta. `$nin` me index bhi kam hi madad karta hai: lagbhag sab kuch list ke bahar hota hai.

**3. Sabke liye ek baar gino.** `$group` har us technician ki line deta hai **jiske paas open jobs hain**. Log `technicians` se lo aur numbers unke saath rakho, jahan kuch nahi wahan 0.

**4. Order index ko rakhne do.** `{status: 1, takenOn: 1}` me saare waiting jobs saath hain, sabse purana pehle, aur `limit(5)` paanch ke baad rok deta hai. Ye sirf `status` wale har sawaal ke bhi kaam aata hai, isliye purana index ja sakta hai.

## Interviewer kya sunna chahta hai

- Tum **pehle naapte ho**, aur ilaaj se pehle wajah batate ho.
- Tum poochte ho ki kya badhta hai. Jo dheema hissa utna hi rehta hai wo ruk sakta hai.
- Tum batate ho ki index ka kharcha kya hai: har write par thoda kaam.
- Tum dekhte ho ki numbers ab bhi sahi hain.

"Main ise cache kar dunga" aakhri kadam ho to theek hai, pehla kabhi nahi: wo wajah ko chhupata hai, aur kisi ko tay karna padta hai ki number kitna purana chalega. Yahan page ko poochne ke pal par sach hona hai.

## Aam galtiyan

- **Kisi bhi keemat par ek chakkar.** Kam chakkar aur utna hi padhna koi ilaaj nahi.
- Page ki **har field ke liye ek index**.
- Loop ko `$group` banate waqt **zero kho dena**.
- **`$limit` se pehle `$lookup`**: naam sabke, dikhane teen.

## Poora solution

[[code-tabs]]
