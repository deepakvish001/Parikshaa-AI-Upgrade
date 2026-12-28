Yaatri Kapilghat ka page queue me phone par kholte hain, aur ghar par computer par. Wahi paanch links dono jagah theek lagne chahiye. **`style.css` aur `menu.js` me menu likho.** HTML pakka hai: `.top` me shehar ka naam `.town` hai, button `.menu-button`, aur uske theek baad list `.menu`.

Button ka `aria-expanded` hi state hai: menu khula ho to `"true"`, band ho to `"false"`. Shuru me menu band hai.

**760px se kam width**

- Button dikhta hai. Us par har click menu ko kholta ya band karta hai.
- Khula: links ek ke neeche ek, button ke neeche, har ek kam se kam `44px` ooncha. Wo page ko neeche khiska sakte hain ya uske upar aa sakte hain.
- Band: koi link nahi dikhta, aur `Tab` key kisi par nahi rukti.
- Link chunne par menu band hota hai, aur page phir bhi us section par jaata hai.
- `Escape` khule menu ko band karta hai, focus kahin bhi ho, aur focus button par rakhta hai. Menu band ho to wo kuch nahi karta.
- Aur kisi cheez se menu band nahi hota.

**760px ya usse zyada width**

- Button nahi dikhta. Links hamesha header me ek row me hote hain, shehar ke naam ke daayein.
- Page badh kar is width tak aaye to khula menu band ho jaata hai, aur page phir patla hone par bhi band milta hai.

Page kabhi sideways scroll nahi karta, 320px se upar kisi bhi width par.

**Example:** phone par menu kholo aur phone ghumao, taaki page 800px chauda ho: paanchon links ek row me. Wapas ghumao: sirf button.
