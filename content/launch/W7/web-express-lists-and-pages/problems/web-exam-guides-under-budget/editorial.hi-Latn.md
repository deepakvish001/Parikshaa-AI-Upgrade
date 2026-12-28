## Idea

List ke saath teen cheezein hoti hain, aur unka kram hi poora problem hai: **pehle chuno, phir sort karo, phir kaato.** Har kadam ko pichhle kadam ka poora result chahiye. Page sorted list ka ek tukda hai, isliye poori list sorted honi chahiye. Aur jo cheez phenkni hai use sort karna bekaar mehnat hai, isliye filter pehle.

## Ek-ek kadam

**1. Ek baar me ek filter.** Saari guides se shuru karo, aur jo filter bheja gaya hai use list chhoti karne do:

```js
let found = guides;
if (maxPrice !== undefined) found = found.filter((guide) => guide.price <= Number(maxPrice));
```

Jo guide aakhir tak bachi hai, usne sab pass kiye hain. Yahi "har filter" hai, aur filters ke har mel ke liye ek lambi condition nahi likhni padi.

**2. Poocho "bheja gaya?", ye nahi ki "sach hai?".** Filter na bheje jaane ka ek hi nishaan hai: `undefined`. 0 ka budget bhi asli budget hai. Aur address me sab kuch text hai: `"false"` paanch letters ka text hai, isliye `if (inStock)` use haan kehta hai. Uski jagah `"true"` se compare karo.

**3. Jo mila use poora sort karo**, diye hue `inOrder` se.

**4. Gino, phir kaato.** `total` filters ke baad aur katne se pehle ki lambai hai. Example me ye 5 hai: `items.length` se 2 hota, `guides.length` se 10, aur student khaali pages palat-ta rehta.

## Doosre kram me kya bigadta hai

Wahi example lo, par sort se pehle kaato. Footpath par maths ki pehli do guides 120 aur 80 ki hain, to page 1 par 120 aur 80 dikhte hain. Sorted lagta hai, par sabse mehngi, 150 wali, aakhri page par hi aati hai. Aisa bug aasani se chhoot jaata hai, kyunki har page akela theek dikhta hai.

## Aam galtiyan

- **`Number` ke baad `if (maxPrice)`.** Isme 0 kho jaata hai, aur bina paise wale student ko sabse mehngi guides dikhti hain.
- **Filters ke beech `else if`.** Tab sirf pehla bheja gaya filter kaam karta hai.

Kaam par database yahi kadam isi kram me leta hai: where, order by, limit. Ginti usi "where" ke saath ek doosri query hai.

## Poora solution

[[code-tabs]]
