## Idea

Page ke do order hote hain. Aankh screen ki jagahon ke peeche chalti hai. Keyboard aur screen reader **HTML** ke peeche chalte hain. `order` property sirf pehla wala badalti hai. Isliye HTML pehle se padhne ke sahi order me hona chahiye, aur `order` sirf un cheezon ke liye bachta hai jinki jagah badalne se kisi ka nuksaan nahi.

## Kadam-kadam

**1. HTML theek karo.** Har group ko waise likho jaise tum use bol kar padhoge:

```html
<div class="booking">
  <div class="times" role="group" aria-label="Boat time">…</div>
  <div class="tickets" role="group" aria-label="Tickets">…</div>
  <button class="buy" type="button">Buy for ₹30</button>
</div>
```

Yahi `.times` aur `.tickets` ke andar bhi karo, aur `.trip-name` ko picture se pehle rakho: heading batati hai ki picture kiski hai.

**2. Purane rules hatao.** Saare nau `order` rules galat HTML par pada parda the. Jin items par `order` nahi hota wo likhe hue order me khade hote hain.

**3. `order` ek baar use karo.** Badi screen par picture pehle aati hai:

```css
@media (min-width: 800px) {
  .trip-picture { order: -1; }
}
```

Har item ka order `0` hota hai, isliye pehle aane ke liye akela `-1` kaafi hai. Picture focus nahi leti, isliye Tab ko pata bhi nahi chalta.

## Aam galtiyan

- **`tabindex="1"`, `"2"`, `"3"`.** Positive numbers poore page se aage kood jaate hain, header ke link se bhi, aur har naye button par phir se ginti karni padti hai.
- **Bina media query ke `order: -1`.** Tab phone par bhi picture heading ke upar aa jaati hai.
- **Picture ko HTML me pehle rakhna** aur heading ko `order` se upar laana. Dikhta wahi hai, par screen reader ab ferry ki baat pehle karta hai aur trip kaun si hai ye baad me batata hai.
- **Sirf aankh se test karna.** Mouse ko side me rakho aur upar se neeche tak Tab dabao. Das second lagte hain.

## Poora solution

[[code-tabs]]
