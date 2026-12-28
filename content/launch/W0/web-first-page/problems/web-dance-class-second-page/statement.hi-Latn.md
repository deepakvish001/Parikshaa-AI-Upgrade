Dance class ke page par link `See the fees` kuch nahi kholta. Usme `href="fees.html"` hai, yaani ek file ka naam, aur aisi koi file abhi hai hi nahi.

**1. File `fees.html` banao.** File list me **New file** (plus ka nishaan) dabao, naam likho aur **Add** dabao. Naam link se akshar-akshar milna chahiye: chhote akshar, koi space nahi, ant me `.html`.

**Usme poora page likho**, usi frame ke saath jo tum jaante ho: doctype, `<html lang="en">`, aur ek `<head>` jisme charset, viewport, title aur `style.css` ka link ho.

- `<title>` hai `Fees - Ghungroo Dance Class`.
- `<h1>` hai `Fees`.
- Phir do `<p>`: `Children: 600 rupees a month.` aur `Adults: 800 rupees a month.`

**2. `index.html` ke `<head>` me do lines jodo:**

- Tab ki chhoti tasveer, tayyar file `icon.svg` se: ek `<link>` jisme `rel="icon"` aur `href="icon.svg"` ho.
- Description, wo text jo search results me aksar title ke neeche dikhta hai: ek `<meta>` jisme `name="description"` aur `content="Kathak classes for children and adults, two evenings a week."` ho.

Kisi school ke liye ye aisa hota:

```html
<link rel="icon" href="school.svg">
<meta name="description" content="A small school by the river.">
```

Dono page par khud nahi dikhti, isliye `seen.js` unhe neeche ke halke box me dikhata hai. `index.html` me aur kuch mat badlo.

Ant me box ke tab par ek sunehri ghanti hogi, aur `See the fees` tumhara naya page kholega.
