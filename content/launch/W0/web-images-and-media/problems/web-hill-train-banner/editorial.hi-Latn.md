## Idea

"Chhoti screen ke liye picture" ke do matlab ho sakte hain. Ya to **wahi picture** halki file me aaye, ya **alag picture** dikhe. Pehle me tum browser ko jaankari dete ho aur wo chunta hai. Doosre me tum chunte ho.

## Kadam-kadam

**1. Banner: chunte tum ho.** Chaudi drawing ko patla karo to wo bas chhoti ho jaati hai. Isliye phone ko doosre aakaar ki drawing milti hai, jisme train paas se dikhti hai:

```html
<picture>
  <source media="(max-width: 600px)" srcset="banner-tall.svg">
  <img class="banner" src="banner-wide.svg" alt="...">
</picture>
```

Browser upar se padhta hai, pehla `<source>` leta hai jiska `media` sach ho, aur uski file **usi `<img>` me** dikhata hai. Koi sach na ho, to `<img>` ka `src` rehta hai. Isliye class aur `alt` `<img>` par hi hote hain; akela `<picture>` kuch nahi dikhata.

**2. Pul: chunta browser hai.** `srcset` batata hai ki har file kitne pixel chaudi hai. `sizes` batata hai ki page par jagah kitni chaudi hai:

```html
srcset="bridge-400.svg 400w, bridge-800.svg 800w, bridge-1600.svg 1600w"
sizes="(max-width: 600px) 100vw, 50vw"
```

**3. Ek baar uska hisaab karo.** Phone 360 px chauda hai, to jagah `100vw`, yaani 360 px. Agar uski screen me har px par 2 dots hain, to use 720 chahiye. `bridge-800.svg` theek hai. 1200 px ke laptop par jagah `50vw`, yaani 600 px hai. Har px par 1 dot ho to 800 wali file yahan bhi kaafi hai.

**4. `sizes` batana hi kyun?** Browser layout jaanne se pehle hi pictures laana shuru kar deta hai. `sizes` na ho to wo `100vw` maan leta hai, aur laptop zaroorat se dugni chaudi file le aata.

## Aam galtiyan

- **`<img>` ke baad `<source>`.** Browser sirf `<img>` se pehle wale sources dekhta hai, isliye phone par wahi patli patti rehti hai.
- **`max-width` ki jagah `min-width`.** Tab lambi picture laptop ko milti hai. 600 aur 601 dono par test karo.
- **`srcset` me `400px`.** Wahan ye sahi width nahi hai, aur wo entry phenk di jaati hai.
- **`sizes` jo CSS se mel na khaye.** Kuch toota nahi dikhta, par galat file aati hai.

Hamari files SVG hain, jo har size par saaf rehti hai, taaki tum chhoti files me niyam dekh sako. Asli kaam me `w` wala `srcset` photos (JPEG, WebP, AVIF) ke liye hota hai.

## Poora solution

[[code-tabs]]
