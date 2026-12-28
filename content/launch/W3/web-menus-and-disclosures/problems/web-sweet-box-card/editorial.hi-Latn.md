## Idea

Khulne wale hisse ki ek hi baat hoti hai: khula ya band. Page use teen jagah dikhata hai: khud hissa, `aria-expanded`, aur button ke shabd. Isliye nayi haalat **ek baar** poochho, aur sab kuch usi ek jawab se set karo. Uske baad wo sawaal aata hai jo user ko sach me mehsoos hota hai: main ab kahan hoon? Jo card kholta hai use likhna hai, isliye focus field me jaata hai.

## Kadam-kadam

**1. Har dabbe ko uski apni teen cheezein do.**

```js
for (const box of boxes) {
  const button = box.querySelector(".toggle");
  const card = box.querySelector(".card");
  const text = box.querySelector(".text");
```

`box.querySelector` sirf isi dabbe ke andar dhoondhta hai. Loop ka har chakkar naye constants banata hai, isliye dabbe aapas me nahi milte.

**2. Nayi haalat pata karo, phir dikhao.**

```js
const open = card.hidden;
card.hidden = !open;
button.setAttribute("aria-expanded", String(open));
```

Card abhi hidden hai to ye click use kholta hai. Isliye `card.hidden`, badalne se **pehle** padha hua, hi nayi haalat hai. Screen reader `aria-expanded` ko "expanded" ya "collapsed" bol kar sunata hai.

**3. Pehle kholo, phir focus.**

```js
button.textContent = "Close";
text.focus();
```

Chhupe hisse ki field focus nahi le sakti. Browser koi error nahi deta; bas kuch nahi hota. Isiliye ye line `card.hidden = !open` ke baad aati hai.

**4. Band karte waqt text dekho.**

```js
button.textContent = text.value.trim() === "" ? "Write a card" : "Change the card";
```

`trim()` dono siron se spaces hata deta hai, isliye sirf spaces wali field khaali gini jaati hai. Text ko alag se bachana nahi padta: `hidden` field ko bas nazar se hatata hai, uski value rehti hai.

Band karne wala click focus ko button par hi chhodta hai, jahan user pehle se hai. Wahan kuch nahi karna.

## Aam galtiyan

- **Hissa khulne se pehle `focus()` bulana.** Kuch nahi hota, aur koi nahi batata kyun.
- **`document.querySelector(".text")`.** Ye hamesha Nani ki field deta hai. Pehla dabba chalta hai, aur doosra tumhe galat card par bhejta hai. Hamesha doosra bhi test karo.
- **`aria-expanded` bhoolna.** Screen par sab theek dikhta hai, par sunne wale ko hamesha "collapsed" bataya jaata hai.
- **Sirf `text.value === ""` poochhna.** Ek space, aur button aise card ka vaada karta hai jo khaali hai.

## Poora solution

[[code-tabs]]
