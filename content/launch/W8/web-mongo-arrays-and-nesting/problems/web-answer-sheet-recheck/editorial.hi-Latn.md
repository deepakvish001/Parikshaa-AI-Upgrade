## Idea

Rows ek hi document ke andar hain, isliye field tak ke raaste ko ye bhi batana padta hai ki **kaun si row**. Iske teen nishaan hain:

| Raasta | Kaun si rows |
|---|---|
| `rows.$.marks` | pehli row jo filter ko mili |
| `rows.$[].shown` | har row |
| `rows.$[near].marks` | har wo row jo `arrayFilters` me `near` naam ke niyam par khari utarti hai |

[[code-tabs]]

## Ek, sab, kuch

**Ek.** Filter paper *aur* `"rows.roll": roll` dono maangta hai. Database yaad rakhta hai ki roll number kis jagah mila, aur `$` usi jagah ka naam hai. Aisa roll nahi hai to match nahi hota, aur kuch likha nahi jaata.

**Sab.** `$[]` ko koi condition nahi chahiye. Absent student ki row ko bhi `shown: true` milta hai.

**Kuch.** `near` humara chuna hua naam hai. Uska niyam `arrayFilters` me hai: marks kam se kam `from` aur `to` se kam. Jis row me `marks` nahi hai wo is niyam par khari nahi utarti, isliye absent student bina marks ke hi rehta hai.

## Mila ya badla

`matchedCount` batata hai ki filter ko kitne documents mile. `modifiedCount` batata hai ki kitne ab alag hain. Agar teacher wahi marks bheje jo pehle se hain, to pehla 1 hai aur doosra 0. "Kya aisa student hai?" ye sawaal pehle wale ka hai.

## Aam galtiyan

- **Sabke liye `$`.** Wo hamesha ek hi row hai, pehli jo fit ho. Baaki students ko kuch nahi milta.
- **Grace marks ke liye `$[]` ke saath `$max`.** Ye har us student ko utha deta hai jiske paas `to` se kam hai, unhe bhi jo `from` se bahut neeche hain, aur absent ke liye `marks` field bana deta hai.
- **Niyam me sirf `$gte: from`.** Tab sabse achhe students neeche kheenchkar `to` par aa jaate hain.
- **Paper padho, ek row badlo, saari rows wapas likho.** Do teachers ek hi pal me aisa karte hain, aur ek sudhaar kho jaata hai.
- **404 ke liye `modifiedCount`.** Wahi marks dobara bheje, aur student "hai hi nahi".
