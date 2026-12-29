**`index.html` me das `<p>` lines ko ek `<dl>` banao, isi order me.** Shabd aur matlab ke liye HTML me ek khaas list hai:

- `<dl>` poori list.
- `<dt>` ek shabd (*term*).
- `<dd>` uska matlab (*description*), shabd ke theek baad.

Ek shabd ke do matlab ho sakte hain, aur do shabd ek matlab baant sakte hain:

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

| Shabd | Matlab |
|---|---|
| `Rasam` | uski do lines, har ek apne `<dd>` me |
| `Puchka` aur `Golgappa` | ek snack ke do naam: do `<dt>`, phir **ek** `<dd>` |
| `Undhiyu` | ek line |
| `Gushtaba` | ek line |

Niyam:

- Saare text wahi rahen.
- `<dl>` ke theek andar sirf `<dt>` aur `<dd>`. (Ek shabd aur matlab ke bahar `<div>` chalta hai, par zaroorat nahi.)
- Purani `<p>` lines hat jaayen. Heading `On your plate` list ke upar hi.

Example: `<dt>` me `Undhiyu` ke baad Gujarat ki sabziyon wali line `<dd>` me aati hai.
