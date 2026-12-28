## Idea

Do nishaan HTML ke apne hain. `<` tag shuru karta hai aur `&` code shuru karta hai. Jab inhe page par dikhana ho, inki jagah code likhte hain. Aise code ko **entity** kehte hain. Browser code padhta hai, aur dekhne wale ko nishaan dikhta hai.

## Kadam-kadam

**1. Nukile nishaan.** `lt` matlab less than, `gt` matlab greater than:

```html
<p class="fish">Prawns &lt;peeled&gt; <strong>₹640</strong></p>
```

Sirf text ke nishaan badalte hain. `<p>` aur `<strong>` asli tag hain, isliye wo waise hi rehte hain.

**2. And ka nishaan.** `Fresh&not frozen` me browser ko `&not` dikha, jo `¬` nishaan ka purana code hai, aur usne wahi dikha diya. `&amp;` likho to andaaza lagane ko kuch nahi bachta. `Crab & squid` sirf isliye sahi dikha kyunki nishaan ke baad space tha. Kal koi bina space ke likh dega, isliye ise aadat bana lo.

**3. Rupaya.** Har nishaan ka ek number hota hai, aur `₹` ka number 8377 hai. `&#8377;` kisi bhi keyboard se chalta hai. Seedha `₹` type karna bhi utna hi sahi hai, kyunki hamare page ke head me `charset="utf-8"` hai, aur usme duniya ki saari lipiyan aati hain.

## Aam galtiyan

- **Nishaan ki jagah gol bracket.** Page ab toota nahi hai, par wo nahi kehta jo board kehta hai.
- **Bina `#` ke `&8377;`.** `#` batata hai ki aage number hai. Uske bina log code hi padhte hain.
- **`&amp;lt;`.** `&` do baar badal gaya, isliye page `&lt;` dikhata hai, `<` nahi. Har nishaan ko ek hi baar badlo.

## Ek aur code

`&nbsp;` aisa space hai jahan line toot nahi sakti. `1&nbsp;kg` me number aur unit hamesha saath rehte hain. Ise isi kaam ke liye lagao, cheezon ko right me dhakelne ke liye nahi.

## Poora solution

[[code-tabs]]
