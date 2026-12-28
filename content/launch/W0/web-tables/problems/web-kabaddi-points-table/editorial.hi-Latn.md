## Idea

Yahan ek number ko teen naam chahiye: `68` matlab *Konkan Kites, Points, Tackle*. Team baayein khadi hai. Baaki do naam upar hain, ek ke upar ek, isliye head me do rows chahiye. Upar wali row groups ke naam deti hai, neeche wali ek-ek column ke.

Table ab bhi saat columns ka seedha grid hai. Ek cell grid ki kai jagah dhak sakta hai, aur phir wahan koi aur nahi baithta. Starter ne ulta kiya tha: har dhaki hui jagah ke liye ek khaali cell likh diya.

## Kadam-kadam

**1. Grid banao.** Kaagaz par saat column, do row. Shabd unki jagah par likho: `Team` do rows par, `Matches` teen columns par, `Points` teen par.

**2. Pehli row.** Teen cell use bhar dete hain:

```html
<th scope="col" rowspan="2">Team</th>
<th scope="colgroup" colspan="3">Matches</th>
<th scope="colgroup" colspan="3">Points</th>
```

Gino: 1 + 3 + 3 hua 7.

**3. Doosri row.** `Team` neeche tak aata hai, to pehli jagah bhari hui hai. Isliye yeh row `Played` se shuru hoti hai aur isme chhe cell hain: 1 + 6 phir se 7.

**4. Kaunsa header kise dekhta hai.** `scope="col"` ek column ko naam deta hai. `scope="colgroup"` apne group ke saare columns ko. Yeh groups `<colgroup>` lines se bante hain; unke bina browser ke liye "group" ka koi matlab nahi.

**5. Teams aur caption.** Har team `<th scope="row">` hai. Caption `<table>` ke andar sabse pehle aata hai, `<colgroup>` lines se bhi pehle.

## Aam galtiyan

- **`Team` par `rowspan` nahi.** Tab doosri row ek jagah baayein khisak jaati hai. `Played` team ke naamon ke upar aa jaata hai, aur `Total` tackle ke upar. Shabd saare hain, par har ek galat jagah par.
- **`Team` ke neeche khaali cell.** Dikhta lagbhag waisa hi hai, par wo bina naam ka header hai.
- **Group par `scope="col"`.** Iska matlab hua ki `Matches` bas ek column ka hai. `Won` aur `Lost` apna group kho sakte hain.
- **Cell hataya, span bhool gaye.** Har badlaav ke baad har row ko phir se jodo.

## Poora solution

[[code-tabs]]
