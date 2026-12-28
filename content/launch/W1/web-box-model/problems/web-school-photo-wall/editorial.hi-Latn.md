## Idea

Border box ka hissa hai, isliye use jagah chahiye. Outline sirf page ke upar paint hai. Jo nishaan aata-jaata rehta hai, uske liye paint hi sahi hai: kisi ko uske liye jagah nahi banani padti.

## Kadam-kadam

**1. Shape.** Tiles ko width wall se milti hai, aur wo screen ke saath badalti hai. Fixed height unme se ek hi width par theek baithti hai. Isliye height hatao aur anupaat do:

```css
.photo {
  aspect-ratio: 4 / 3;
}
```

Ab browser har screen par width se height khud nikaalta hai.

**2. Chuni hui photo ka ring.** `page.js` haal pehle se `aria-pressed` me likhta hai, jahan screen reader bhi use sunta hai. Sirf naam nahi, value padho: ye attribute to har tile par hai.

**3. Keyboard ka ring.** Ye `.tile` par lagta hai, `.photo` par nahi:

```css
.tile:focus-visible {
  outline: 4px solid rgb(20, 48, 130);
  outline-offset: 4px;
}
```

Ek box ki ek hi outline hoti hai. Dono ring ek hi element par hon, to ek doosre ki jagah le lega. Do elements par dono dikh sakte hain.

## Aam galtiyan

- **`height` rehne dena.** Width aur height dono fixed hon, to `aspect-ratio` ke paas tay karne ko kuch nahi bachta.
- **`border: 4px`.** `border-box` me andar ki picture dono taraf se milakar 8px kho deti hai. `content-box` me ulta box badh jaata hai. Kuch na kuch hamesha khisakta hai.
- **`:focus`.** Ye mouse ke click ke baad bhi lagta hai. Browser `:focus-visible` tab lagata hai jab user ko dikhna zaroori ho ki focus kahan hai.
- **`outline: none`** taaki page saaf lage. Phir keyboard wala user wall par kho jaata hai.

## Jaan lo

Outline jagah nahi leti, isliye wo dhak bhi sakti hai aur kat bhi sakti hai. Box ke chaaron taraf jagah chhodo: yahan ye kaam tile ki padding aur wall ke gaps karte hain.

## Poora solution

[[code-tabs]]
