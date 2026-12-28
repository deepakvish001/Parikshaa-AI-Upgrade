## Idea

`<div>` aisa box hai jiska koi matlab nahi hota. Aap upar hari patti dekhte ho aur samajh jaate ho ki ye header hai; screen reader ko sirf `<div>` dikhta hai. HTML me aise elements hain jo bilkul `<div>` jaise dikhte hain, par hisse ka naam saath rakhte hain. Browser ye naam screen reader ko batata hai, aur use chalane wala ek hisse se doosre par kood sakta hai. Aise hisse ko **landmark** kehte hain.

## Kadam-kadam

**1. Poochho ki har box kis kaam ka hai.** Hum kaun hain: `<header>`. Kahan ja sakte ho: `<nav>`. Sirf is page ki baat: `<main>`. Saath ki baat: `<aside>`. Aakhri line: `<footer>`.

**2. Dono tags me naam badlo aur class rakho.**

```html
<nav class="links">
  <ul>…</ul>
</nav>
```

Style sheet `.links` dhoondhti hai, `div` nahi, isliye aankh ke liye kuch nahi badalta.

**3. Wrapper ko mat chhedo.** Box `wrap` ek hi wajah se hai: do hisson ko saath-saath rakhna. Layout ke box ke liye hi `<div>` bana hai.

**4. Page ko uski heading do.** Badi line ek paragraph thi jiske akshar bade the. `<h1>` bankar wo sabke liye page ka title hai. Library ka naam har page par ek hi hai, isliye wo is page ka topic nahi hai.

## Aam galtiyan

- **Wrapper ko `<main>` banana.** Tab opening hours bhi main hisse me aa jaate hain, aur "main par jao" ka matlab "books par jao" nahi rehta.
- **Class kho jaana.** Akela `<aside>` screen reader ke liye sahi hai, par peela box gayab ho jaata hai.
- **Purana end tag.** `<nav class="links">…</div>` koi error nahi dikhata. Browser galat `</div>` ko chhod deta hai, `<nav>` khula rehta hai, aur baaki page uske andar chala jaata hai.
- **Library ke naam par `<h1>`.** Tab har page ka title ek hi hoga.

## Poora solution

[[code-tabs]]
