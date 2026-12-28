## Idea

"Mera kaam ho gaya" ke liye form ka ek hi event hai: `submit`. Wo submit button ke click se bhi aata hai aur field me Enter se bhi, isliye ek handler dono ke liye kaafi hai. Par us event ke baad browser apna kaam bhi karta hai. Wo form bhejta hai aur page load karta hai. `event.preventDefault()` ye kaam rok deta hai, aur baaki hamara code karta hai.

Do naam do taraf ko alag dikhate hain. `onAdd` prop hai, yaani page kya sunna chahta hai. `handleAdd` hamara function hai, yaani form pehle kya karta hai.

## Kadam dar kadam

**1. Sabse pehle browser ko roko.**

```jsx
function handleAdd(event) {
  event.preventDefault();
```

**2. Fields padho aur saaf karo.** `event.currentTarget` form hai, aur `elements` me uske fields naam se milte hain.

```jsx
const { title, house } = form.elements;
const entry = { title: title.value.trim(), house: house.value.trim() };
if (!entry.title || !entry.house) return;
```

**3. Entry upar do, phir se taiyaar ho jao.**

```jsx
onAdd(entry);
form.reset();
title.focus();
```

**4. Handler form ko do:** `<form onSubmit={handleAdd}>`. Naam ke baad brackets nahi hain, kyunki form use baad me call karta hai.

## Aam galtiyan

- **Browser ko der se rokna.** Khaali field wala `return` pehle aa jaaye, to us ek case me page phir bhi load hota hai, aur poori list chali jaati hai.
- **Sirf button par `onClick`.** Mouse chalta hai, par Enter se kuch nahi hota.
- **`trim()` nahi.** Teen spaces khaali text nahi hain, isliye wo entry ban jaate hain.
- **Caret peeche chhoot gaya.** Enter ke baad wo House number me hi hai, aur agla naam wahin likha jaata hai.

## Poora solution

[[code-tabs]]
