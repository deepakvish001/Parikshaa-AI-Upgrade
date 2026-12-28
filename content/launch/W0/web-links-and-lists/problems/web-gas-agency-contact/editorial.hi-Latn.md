## Idea

Address ka pehla shabd browser ko batata hai ki **ye kaam kiska hai**. `tel:` phone ke paas jaata hai, `mailto:` mail app ke paas. Jo address `#` se shuru hota hai wo isi page par rehta hai aur us `id` wala element dhoondhta hai.

## Kadam-kadam

**1. Number.** Log use tukdon me padhte hain, phone ko wo ek saath chahiye. Isliye dono alag likhe jaate hain:

```html
<a href="tel:+910000045210">+91 00000 45210</a>
```

`+91` country code hai. Iske saath call India ke bahar se bhi lagti hai.

**2. Email.** Wahi tareeka, bas `mailto:` ke saath. Tap karne par nayi mail khulti hai jisme address bhara hota hai.

**3. Jagah.** Iske do hisse hain. Section ko naam milta hai, link us naam ko poochhta hai:

```html
<a href="#rates">Refill rates</a>

<section id="rates">…</section>
```

`#` sirf link me likha jaata hai. Orange frame `style.css` se aata hai: stylesheet dekh sakti hai ki abhi kaunsi jagah maangi gayi.

## Aam galtiyan

- **`tel:` me space, ya `+91` nahi.** Kuch phone phir bhi sahi andaaza laga lenge, kuch nahi.
- **`id` me `#`.** `id="#rates"` aisa naam hai jo `#` se shuru hota hai, isliye link use nahi dhoondh paata.
- **`Complaints` aur `complaints`.** `id` ke liye ye do alag naam hain. Link sahi lagta hai, par tap se kuch nahi hota. Sab chhote letters me rakho.
- **`id` link par.** Tab page usi link par jaata hai, jahan tum pehle se ho.
- **Sirf pehla number link hai.** Jise complaint karni hai wo page ke neeche hai. File me har wo jagah dhoondho jahan number likha hai.

## Poora solution

[[code-tabs]]
