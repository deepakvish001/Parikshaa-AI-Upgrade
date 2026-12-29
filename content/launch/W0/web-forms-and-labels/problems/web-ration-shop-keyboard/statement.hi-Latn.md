**`index.html` me form ko usi order me rakho jisme log padhte hain, taaki Tab apne aap wahi raasta chale.** Abhi Tab left side me neeche jaati hai, upar right me koodti hai, phir `Sugar (kg)` par girti hai, aur `What is a card number?` par rukti hi nahi. `style.css`, `script.js` aur `awning.svg` tayyar hain.

Sahi order, page par bhi aur Tab se bhi:

1. `Card number`
2. `What is a card number?`
3. `Name on the card`
4. `Village`
5. `Rice (kg)`
6. `Wheat (kg)`
7. `Sugar (kg)`
8. `Ask for my ration`

Niyam:

- Laptop par board row by row bharta hai, left se right, HTML ke order me. Phone par ek hi column hai.
- Kisi element par 0 se upar ka `tabindex` nahi.
- `What is a card number?` asli `<button>` hai aur uska `id="help"` bana rehta hai. Click, Enter ya Space se note dikhta hai, dobara karne par chhipta hai. Isse form nahi jaata.
- Labels, note aur `Ask for my ration` waise hi rehte hain.

Example: `Card number` se ek Tab `What is a card number?` par jaata hai. Enter se `It is the 10 digits under your photo.` dikhta hai. Agla Tab `Name on the card` par jaata hai.
