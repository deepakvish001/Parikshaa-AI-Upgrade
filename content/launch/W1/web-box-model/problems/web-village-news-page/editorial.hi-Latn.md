## Idea

Page aisi screens par padha jaata hai jo tum kabhi nahi dekhoge. Isliye ye mat poochho ki "ye kitna chauda hai?", ye poochho ki "**ye kitna chauda ho sakta hai?**". `width` aur `max-width` me yahi fark hai. Side me jo jagah bachti hai, wo `auto` margins lete hain.

## Kadam-kadam

**1. Story ko ek had milti hai.** Block apne aap parent ko bhar deta hai. `max-width` use bas 680 pixel par rok deta hai:

```css
.story {
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}
```

Phone par ye had aati hi nahi, isliye story utni chaudi hai jitni screen de sakti hai. Laptop par khaali jagah bachti hai, aur dono margin aadhi-aadhi le lete hain.

**2. Picture apne column ke saath chalti hai.** Picture apna size saath laati hai, yahan 1200 by 600. `max-width: 100%` use column ki width par rokta hai, aur `height: auto` uske aakaar se height nikaalta hai. Chhoti picture had se bahut door hai, isliye waisi hi rehti hai.

**3. Sign wale box ka ek hi size hai.** Uska text chhota hai aur 220 pixel har phone par aa jaate hain, isliye seedha `width` sahi hai. Sirf uska **left** margin `auto` hai. Wahi saari khaali jagah leta hai aur box ko right me dhakel deta hai.

## Aam galtiyan

- **Story par `width: 680px`.** Laptop par bilkul waisa hi dikhta hai. Phone par wo screen se chaudi hai.
- **Andaaze ka margin.** `margin-left: 284px` sirf ek screen par beech hai.
- **Pictures par `width: 100%`.** Badi wali theek hai, par chhoti wali khinch jaati hai, aur photo ho to dhundhli dikhti hai.
- **Bina width ya had ke `auto` margins.** Jo block parent ko bhar raha hai, uske paas baantne ko khaali jagah hi nahi, isliye kuch nahi hilta.
- **Inline picture par `auto` margin.** Wahan wo zero gina jaata hai. Yahan `.photo` pehle se block hai, `base.css` me.

## Poora solution

[[code-tabs]]
