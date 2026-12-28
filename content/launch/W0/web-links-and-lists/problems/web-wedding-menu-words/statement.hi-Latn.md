Mehmaan shaadi ka ye menu padh kar poochhte hain: kaunsi line dish hai, aur kaunsi line use samjhati hai? Dason lines ek jaisi `<p>` hain. HTML me shabd aur unke matlab ke liye ek alag list hoti hai:

- `<dl>` poori list hai.
- `<dt>` ek shabd hai (*term*).
- `<dd>` uska matlab hai (*description*). Wo apne shabd ke theek baad aata hai.

Ek shabd ke do matlab ho sakte hain, aur do shabd ek hi matlab baant sakte hain:

```html
<dl>
  <dt>Chai</dt>
  <dd>Tea boiled with milk.</dd>
  <dd>Also the break in which we drink it.</dd>

  <dt>Brinjal</dt>
  <dt>Baingan</dt>
  <dd>A purple vegetable.</dd>
</dl>
```

**`index.html` me dason lines ko ek `<dl>` me badlo, isi order me:**

| Shabd | Matlab |
|---|---|
| `Rasam` | uski do lines, har ek apne `<dd>` me |
| `Puchka` aur `Golgappa` | ek hi snack ke do naam: do `<dt>`, phir **ek** `<dd>` |
| `Undhiyu` | ek line |
| `Gushtaba` | ek line |

Niyam:

- Saare text waise hi rahenge.
- `<dl>` ke theek andar sirf `<dt>` aur `<dd>` rakho. (Ek shabd aur uske matlab ke bahar `<div>` lagana chalta hai, par zaroorat nahi hai.)
- Purani `<p>` lines hat gayi hain. Heading `On your plate` list ke upar hi rehti hai.

Example: `<dt>` me `Undhiyu` ke baad Gujarat ki sabziyon wali line `<dd>` me aati hai. Naam bada aur pink ho jaata hai.
