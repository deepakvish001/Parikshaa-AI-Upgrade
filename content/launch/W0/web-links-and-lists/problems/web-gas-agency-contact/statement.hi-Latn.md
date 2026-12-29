**`index.html` me phone number, email address aur upar ke teen shabdon ko links banao.** `<a>` ke `href` me page ke alawa bhi cheezein aa sakti hain:

- **Call:** `tel:` aur country code ke saath number, bina space ya dash: `<a href="tel:+910000011111">+91 00000 11111</a>`. Dikhne wale shabdon me space ho sakte hain.
- **Email:** `mailto:` aur address: `<a href="mailto:asha@example.com">asha@example.com</a>`.
- **Isi page ki jagah:** `id` se jagah ko naam do, phir naam ke aage `#` lagakar link karo:

```html
<a href="#sweets">Sweets</a>

<section id="sweets">…</section>
```

Karna ye hai:

- `+91 00000 45210` **do baar** hai. Dono ko `+910000045210` par call karne wala link banao.
- `complaints@example.com` ko is address par email likhne wala link banao.
- Har `<section>` ko apna `id` do: Refill rates ko `rates`, New connection ko `new-connection`, Complaints ko `complaints`.
- Upar ke `Refill rates`, `New connection` aur `Complaints` in jagahon ke links banen.

`id` me chhote bade letters ka fark hota hai, aur ek `id` page par ek hi baar. Saare shabd wahi rahen.

Example: `Complaints` par tap se page us hisse tak jaata hai, aur uske chaaron taraf orange frame aata hai.
