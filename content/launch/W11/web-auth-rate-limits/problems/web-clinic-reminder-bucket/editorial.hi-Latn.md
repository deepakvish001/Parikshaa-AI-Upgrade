## Idea

**Token bucket** thodi der ki bheed chalne deta hai aur phir bhi average ko neeche rakhta hai. Jo chup raha uske paas 10 jama hain; jo lagataar bhejta hai use har 6 seconds me ek milta hai. Aur memory bahut kam lagti hai: har branch ke liye do values.

## Ek-ek kadam

**1. Timer nahi, hisaab.** Har 6 seconds me kisi ko ek jodne ki zaroorat nahi. Yaad rakho ki kis pal bucket me kitna tha, `{ left, since }`. Jab koi pooche, tab nikaalo ki tab se kitne wapas aaye:

```js
const back = Math.floor((time - bucket.since) / EVERY);
bucket.left = Math.min(SIZE, bucket.left + back);
```

`Math.min` bucket ka upari kinara hai. Iske bina ek shaant ghanta 600 jama kar deta.

**2. Bacha hua time rakho.** 9 seconds baad ek wapas aaya aur 3 seconds bache. Isliye `since` `back * EVERY` se aage badhta hai, abhi tak nahi. Use `time` kar doge to har 5 seconds me poochne wali branch ko kabhi kuch wapas nahi milega. Sirf bhara hua bucket abhi se shuru hota hai, kyunki usme kuch judta nahi.

**3. Sab ya kuch nahi.** Pehle dekho, phir lo. Mana hua batch bucket ko waisa hi chhodta hai.

**4. Kitna rukna hai, ye batch par hai.** Har kam wale me 6 seconds, usme se beeta hua time ghatao:

```js
const wait = (wanted - bucket.left) * EVERY - (time - bucket.since);
```

**5. 11 par 429 nahi.** `429` vaada karta hai ki rukne se kaam banega. 10 ke bucket me 11 kabhi nahi aate, isliye sachcha jawab `400` hai.

**6. Bhejne se pehle lo.** `send` SMS company ka intezaar karta hai. Agar lena `await` ke baad hota, to is beech doosra batch wahi bhara hua bucket dekhta, aur dono nikal jaate.

## Fractions ka jaal

Bahut se programs `left` ko fraction me rakhte hain aur `seconds / 6` jodte hain. Ye bhi achha tareeka hai, aur chhota. Par 1/6 chhah baar jodne par 0.9999999999999999 banta hai, 1 nahi, aur jis reminder ka time ho gaya wo nahi jaata. Poore milliseconds me ye dikkat nahi hoti.

## Aam galtiyan

- **Bharne ke liye `setInterval`.** Har branch ka ek timer, aur use yahan di hui ghadi ka kuch pata nahi.
- **Mana kiye batch ke liye bucket khaali karna**, jisse ek bada batch baad ke chhote batches ko bhookha rakhta hai.
- **Sab branches ka ek bucket.** Tab shor wali branch chup wali ka hissa le leti hai.

SMS company fail ho jaaye to clinic shayad reminders wapas bucket me daalna chahe; ye faisla likh kar karo, kismat par mat chhodo.

## Poora solution

[[code-tabs]]
