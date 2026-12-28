## Idea

ARIA sirf ye badalta hai ki element ke baare me kya bola jaye, ye nahi ki element kya karta hai. Isliye galat `role` aisa vaada hai jo page poora nahi karta. Pehle wo HTML element lo jo khud wahi cheez hai: link, button, list. ARIA sirf uske liye jodo jo HTML nahi keh sakta.

## Kadam-kadam

**1. Jo nuksaan karta hai, hatao.**

- Booking link par `aria-label` uske shabdon ki jagah le leta hai, isliye use hatao.
- Link par `role="button"` vaada karta hai ki Space chalega. Hatao: `<a href>` pehle se link hai.
- `aria-hidden="true"` phone link ko kaan se chhupata hai, par Tab wahan phir bhi rukta hai. Hatao.
- `role="presentation"` `<ul>` ka matlab le leta hai. Hatao, aur list wapas aa jaati hai.

**2. Asli button.** `role="button"` wale `<div>` ko sirf shabd milta hai, focus aur keys nahi. `<button>` ke paas teeno hain:

```html
<button class="toggle" id="timings-button" type="button" aria-expanded="false">
```

Script har press par `aria-expanded` badalti hai. Pehli value tumhari hai, kyunki page khulte samay panel band hai.

**3. Jahan ARIA kaam aata hai.** Gol button me sirf drawing hai, isliye `aria-label="Refresh"` use naam deta hai. Chalti line ko `aria-live="polite"` milta hai: text badalne par reader apna vaakya poora karta hai, phir nayi line padhta hai.

## Aam galtiyan

- **`<div>` par `tabindex="0"`.** Ab Tab wahan rukta hai, par Enter aur Space se phir bhi kuch nahi hota.
- **Har `aria-` attribute hata dena.** `<nav>` ka naam, current page ka nishaan aur chhupa hua arrow sahi the. Aakhri wala na ho to Farida ko "right arrow" sunai de sakta hai.
- **Phone link par `tabindex="-1"`.** Chup stop gaya, aur saath me call karne ka akela raasta bhi.
- **`<main>` par `aria-live`.** Tab timings bhi har baar khulne par zor se padhi jaati hain.

## Poora solution

[[code-tabs]]
