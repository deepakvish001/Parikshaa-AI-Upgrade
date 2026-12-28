## Idea

List badle to do raaste hain: purana text mita do, ya **badlaav dikhao**. Kamala chahti hai ki grahak badlaav dekhe. Isliye page ko khud batana hoga ki kaunsa tukda gaya aur kaunsa aaya.

## Kadam-kadam

**1. Har badlaav ka ek joda.** Pehle purana tukda, uske baad naya:

```html
<p>Sale ends on <del>Sunday</del> <ins>Tuesday</ins>.</p>
```

Ye daam par bhi chalta hai aur shabd par bhi. Dupatta ka ek hi daam hai, kuch badla nahi, isliye use tag nahi chahiye.

**2. Dhoondhne ki ek cheez.** `<mark>` highlighter pen hai. Wo `<strong>` ki tarah "zaroori" nahi kehta. Wo kehta hai: aap isi ke liye aaye the, ye raha. Search results ka page bhi aapke type kiye shabd ko aise hi mark karta hai.

**3. Side note.** `<small>` sharton, copyright line ya source ke note ke liye hai. Ye kisi bhi text ko chhota karne ka tag nahi; uske liye CSS hai.

## Tag kyun, sirf line kyun nahi

Page ko uski style sheet ke bina kholo. CSS ki kheenchi line gayab, par `<del>` par browser tab bhi line kheenchta hai, kyunki use tag ka matlab pata hai. Screen readers bhi iska use kar sakte hain, par kai apne aap iske baare me chup rehte hain. Jahan galti se paise ka nuksaan ho, wahan shabd bhi likho: "Old price", "New price".

## Aam galtiyan

- **Har naye daam par `<mark>`.** Paanch cheezein highlight hon to aankh ko ek bhi nahi milti.
- **Tukde ki jagah poori line par `<del>`.** Sirf wo hissa andar jaata hai jo ab sach nahi.
- **Jo daam nahi hai use chhod dena.** Din bhi badla hai.

Aapko `<s>` bhi milega. Wo us cheez ke liye hai jo ab valid nahi, jab page apne text ka badlaav nahi dikha raha.

## Poora solution

[[code-tabs]]
