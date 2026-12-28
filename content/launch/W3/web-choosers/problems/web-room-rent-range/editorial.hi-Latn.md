## Idea

Do siron wali range asal me do aam sliders aur unke beech ka ek rule hai. Browser har slider ko uski keys, naam aur role pehle se deta hai, isliye wo sab dobara mat banao. Do kaam bachte hain: rule sambhalo, phir dono values se sab kuch dikhao.

## Kadam-kadam

**1. Jo sira hila, use wapas rakho.** Har `input` event par browser slider ko pehle hi hila chuka hota hai. Wo zyada aage gaya ho to uski value phir se likho:

```js
low.addEventListener("input", () => {
  low.value = Math.min(low.valueAsNumber, high.valueAsNumber - GAP);
  update();
});
```

`Math.min` ka matlab hai "yahan tak, par usse aage nahi". Doosra sira iska ulta hai, `Math.max` aur `+ GAP` ke saath. Har listener sirf apna slider likhta hai, isliye doosra sira wahin rehta hai jahan insaan ne chhoda tha. Keys ke liye koi code nahi chahiye: `End` bhi `input` bhejta hai, aur usi tarah ruk jaata hai.

**2. Number padho, text nahi.** `low.value` string hai, aur `"5000" + 1000` ban jaata hai `"50001000"`. `valueAsNumber` asli number deta hai.

**3. Ek function sab dikhata hai.** Wo dono sire padhta hai, rooms filter karta hai, aur lines, count, list aur bar likhta hai. Wo kabhi nahi poochhta ki kya badla. Use script ke ant me ek baar bulao bhi, warna pehli movement tak page khaali rehta hai.

**4. Rent ko jagah me badlo.** Track ₹3,000 se shuru hota hai, 0 se nahi:

```js
return `${((rent - min) / (max - min)) * 100}%`;
```

Script do CSS variables deti hai, aur unse kya rangna hai ye CSS tay karta hai.

**5. Paisa Indian tareeke se likho.** `toLocaleString("en-IN")` 108000 ko 1,08,000 bana deta hai. `aria-valuetext` screen reader ko wahi shabd deta hai; uske bina wo sirf "five thousand" bolta hai.

## Aam galtiyan

- **`change` event.** Kheenchte hue slider me wo tabhi aata hai jab haath chhoot jaye, isliye kheenchte waqt list ruki rehti hai.
- **Doosre sire ko saath le jaana.** Tab ek hi baar kheenchne se soch kar kiya hua chunaav mit jaata hai.
- **`high.value - 1000` chalta hai, `low.value + 1000` nahi.** Minus text ko number bana deta hai, plus use jod deta hai. Ek taraf sab sahi lagta hai, aur doosra sira ₹15,000 par kood jaata hai.
- **`>=` ki jagah `>`.** Theek ₹9,000 wala room "₹9,000 tak" se gayab ho jaata hai.

## Poora solution

[[code-tabs]]
