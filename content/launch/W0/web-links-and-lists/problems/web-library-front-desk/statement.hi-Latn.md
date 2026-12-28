Library ke teen page taiyaar hain, par unke beech koi raasta nahi hai. Shabd likhe hue hain; unhe links banao.

Link ka tag `<a>` hai. Uske attribute `href` me address hota hai, aur tags ke beech ke shabdon par log click karte hain:

```html
<a href="menu.html">See the menu</a>
```

Address **us page se** gina jaata hai **jisme tum likh rahe ho**:

- saath wala page: sirf file ka naam, `menu.html`
- folder ke andar ka page: folder, slash, naam, `sweets/laddu.html`
- folder ke andar se wapas upar: `../` ka matlab hai "ek folder upar", isliye `../menu.html`

Is library ki files:

```text
index.html
timings.html
style.css
shelves/
  stories.html
```

**Teen links likho, har ek un shabdon par jo pehle se hain:**

- `index.html` me `Opening hours` jaata hai `timings.html` par.
- `index.html` me `Story books` jaata hai folder `shelves` ke `stories.html` par.
- `shelves/stories.html` me `Back to the front desk` upar `index.html` par jaata hai.

Naam bilkul waise hi likho jaise upar hain, chhote letters me: bahut se servers ke liye `Stories.html` ek alag file hai. Baaki saare shabd waise hi rehne do. `timings.html` taiyaar hai; uska link dikhata hai ki saath wale page par kaise jaate hain.

Example: koi `Story books` par click karta hai, chaar kitaabein dekhta hai, `Back to the front desk` par click karta hai, aur phir se pehle page par hai.
