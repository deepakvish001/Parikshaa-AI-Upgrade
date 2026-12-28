## Idea

Pehle phone ka page likho, bina kisi media query ke. Phir **ek** query wo cheezein jode jinke liye badi screen par jagah hai. Ek query matlab ek hi kinara, isliye na kuch do baar lagta hai aur na kuch beech me chhootta hai.

## Kadam-kadam

**1. Phone ka page.** Jis grid me columns nahi likhe, wo apne hisse ek ke neeche ek rakhta hai. Map yahan band hai, aur call wali line ke liye koi rule nahi chahiye, kyunki wo waise hi dikhti hai:

```css
.camp {
  display: grid;
  gap: 20px;
}

.map-panel {
  display: none;
}
```

`display: none` element ko layout se hi hata deta hai, isliye uski jagah bhi chali jaati hai.

**2. Badi screen ka page.** `min-width: 720px` ka matlab hai "720 ya zyada". Teeno badlaav ek hi jagah likhe hain:

```css
@media (min-width: 720px) {
  .camp {
    grid-template-columns: minmax(0, 1fr) 260px;
  }
  .map-panel {
    display: block;
  }
  .call-strip {
    display: none;
  }
}
```

**3. Kram ka farak padta hai.** Media query kisi rule ko zyada taakatwar nahi banati. Do rules barabar wazan ke hon to baad wala jeetta hai. Isliye phone ke rules pehle aate hain aur query unke baad.

## Aam galtiyan

- **`max-width: 720px` ke saath `min-width: 720px`.** Dono me 720 khud shaamil hai. Us ek width par map bhi band hai aur call wali line bhi, aur visitor ko koi number nahi milta.
- **`visibility: hidden`.** Dikhta kuch nahi, par jagah bachi rehti hai: peeli line ki jagah ek khaali gaddha.
- **Phone ke rules query ke neeche.** Tab `.map-panel { display: none; }` laptop par bhi jeet jaata hai.
- **Kisi doosre project ka kinara**, jaise 1024 px. Tab tablet ko phone wala page milta hai.

## Likhne ka ek aur tareeka

Naye browsers range bhi samajhte hain, aur ye do lines saaf batati hain ki kinara kiska hai:

```css
@media (width < 720px) { }
@media (width >= 720px) { }
```

Ye `max-width: 719px` ke saath `min-width: 720px` likhne se behtar hain. Browser zoom par page 719.5 px chauda ho sakta hai, aur tab purani jodi me se koi bhi sach nahi hoti.

Asli phone par ye sab HTML ki ek line se chalta hai: `<meta name="viewport" content="width=device-width, initial-scale=1">`. Iske bina phone khud ko lagbhag 980 px chauda batata hai, badi screen wala page dikhata hai aur use chhota kar deta hai.

## Poora solution

[[code-tabs]]
