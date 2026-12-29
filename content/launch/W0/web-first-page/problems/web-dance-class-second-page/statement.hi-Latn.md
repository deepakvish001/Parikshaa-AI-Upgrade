**Gayab page `fees.html` banao, phir `index.html` me favicon aur description jodo.** Link `See the fees` me `href="fees.html"` hai, par wo file hai hi nahi.

**1. `fees.html` banao.** **New file** (plus ka nishaan) dabao, naam bilkul sahi likho (chhote akshar, koi space nahi, ant me `.html`) aur **Add** dabao. Poora page likho: doctype, `<html lang="en">`, aur `<head>` jisme charset, viewport, title aur `style.css` ka link ho.

- `<title>` hai `Fees - Ghungroo Dance Class`.
- `<h1>` hai `Fees`.
- Phir do `<p>`: `Children: 600 rupees a month.` aur `Adults: 800 rupees a month.`

**2. `index.html` ke `<head>` me do lines jodo:**

- Tab ki chhoti tasveer (file `icon.svg` tayyar hai): ek `<link>` jisme `rel="icon"` aur `href="icon.svg"` ho.
- Search results me dikhne wala description: ek `<meta>` jisme `name="description"` aur `content="Kathak classes for children and adults, two evenings a week."` ho.

```html
<link rel="icon" href="school.svg">
<meta name="description" content="A small school by the river.">
```

`index.html` me aur kuch mat badlo. `seen.js` dono ko neeche ke halke box me dikhata hai: tab par sunehri ghanti, aur tumhara description.
