Phone par koi number copy karna ya lamba page scroll karna nahi chahta. Is gas agency ke page se ye ek tap me karwao. `<a>` ke `href` me page ke alawa aur bhi kuch aa sakta hai:

- **Call:** `tel:` aur country code ke saath number, bina space ya dash ke: `<a href="tel:+910000011111">+91 00000 11111</a>`. Jo shabd log padhte hain unme space ho sakte hain.
- **Email:** `mailto:` aur address: `<a href="mailto:asha@example.com">asha@example.com</a>`.
- **Isi page ki ek jagah:** attribute `id` se us jagah ko naam do, phir naam ke aage `#` laga kar link karo:

```html
<a href="#sweets">Sweets</a>

<section id="sweets">…</section>
```

**`index.html` me:**

- `+91 00000 45210` page par **do baar** hai. Dono ko aisa link banao jo `+910000045210` par call kare.
- `complaints@example.com` ko aisa link banao jo is address par email likhe.
- Har `<section>` ko apna `id` do: Refill rates ko `rates`, New connection ko `new-connection`, Complaints ko `complaints`.
- Upar ke teen shabd, `Refill rates`, `New connection` aur `Complaints`, in jagahon ke links ban jaate hain.

`id` me chhote aur bade letters ka fark hota hai. Ek `id` page par ek hi baar aa sakti hai. Saare shabd waise hi rahenge.

Example: `Complaints` par tap karne se page us hisse tak neeche jaata hai, aur uske chaaron taraf orange frame aa jaata hai.
