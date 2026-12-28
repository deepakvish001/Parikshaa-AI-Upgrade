Trekking club ne har line ke aage dash ya number haath se type kiya hai. Beech me ek line jodi, to uske baad ke saare number phir se type karne padenge. Ye kaam HTML khud kar sakta hai.

- `<ul>` wo list hai jisme order se fark **nahi** padta. Browser har item ke aage ek dot banata hai.
- `<ol>` wo list hai jisme order se fark **padta hai**. Browser khud 1, 2, 3 ginta hai.
- `<li>` ek item hai. Wo `<ul>` ya `<ol>` ke andar aata hai.

Pakane ki do cheezon ki list:

```html
<ul>
  <li>Rice</li>
  <li>Dal</li>
</ul>
```

**`index.html` me type ki hui lines ko do asli lists me badlo:**

- Heading `Pack this bag` ke neeche: ek `<ul>`, paanchon cheezon ke saath.
- Heading `On Sunday morning` ke neeche: ek `<ol>`, chaaron steps ke saath, isi order me.

Niyam:

- Type kiye hue `-`, `1.`, `2.`, `3.` aur `4.` hata do. Shabd wahi rahenge: `- Torch` ab ek item hai jisme sirf `Torch` hai.
- `<ul>` aur `<ol>` ke theek andar sirf `<li>` rakho. Headings aur chhote notes lists ke upar hi rahenge.
- Purani lines hat gayi hain, yaani har cheez page par ek hi baar hai.

Example: pehla step tha `1. Meet at the college gate`. Ab `<li>` me `Meet at the college gate` hai, aur uske aage `1.` browser banata hai.
