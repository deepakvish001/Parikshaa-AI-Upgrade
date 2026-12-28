## Idea

Is kind ka pehla stall kaun sa hai? Ye list se nikalta hai, isliye list se poochho. Uski row kaun si hai? Wo page ka element hai, isliye ref chahiye. 19 tak rows hain aur wo aati-jaati hain, isliye ek hi ref sabko rakhta hai, har ek ko uske stall ki `id` ke neeche.

## Kadam dar kadam

**1. Ref ke andar ek `Map`.** Har row ke liye ek hook nahi bulaya ja sakta, par `ref` me function diya ja sakta hai. Row aati hai to React use `li` ke saath bulata hai:

```jsx
function keepRow(id, row) {
  rows.current.set(id, row);
  return () => rows.current.delete(id);
}
```

Jo function wo lautata hai wahi safai hai. Row jaati hai to React use bulata hai, isliye `Map` me theek wahi rows hain jo page par hain.

**2. Usi list se poochho jo draw hui hai.** `listed` pehle se filter hui aur ulti hui hai. `listed.find(…)` har haal me sahi stall deta hai, aur `listed.some(…)` batata hai ki button disabled hai ya nahi.

**3. Box ko scroll karo, page ko nahi.**

```jsx
box.current.scrollTop = row.offsetTop;
row.focus({ preventScroll: true });
```

`offsetTop` box ke upar se doori hai, kyunki box par `position: relative` hai. Number zyada bada ho to nuksaan nahi: browser ant par ruk jaata hai. `preventScroll` ki wajah se `focus()` apne hisaab se ek baar aur scroll nahi karta.

**4. Sab kuch click me.** List pehle se page par hai, isliye kisi draw ka intezaar nahi karna.

## Aam galtiyan

- **Rows ko jagah se rakhna, ya har kind ki sirf pehli row.** List ulti hui to wo jagah kisi aur stall ki hai. `id` kabhi kisi aur ki nahi hoti.
- **`row.scrollIntoView()`.** Ye row ke aas-paas ke har box ko scroll karta hai, aur page bhi unme se ek hai.
- **Chuni hui kind state me, aur ek effect.** Games do baar dabao to value wahi rehti hai. Kuch draw nahi hota, effect nahi chalta.
- **Safai nahi.** Jo rows page se ja chuki hain wo memory me rehti hain, aur ek din tum unhi me se kisi par scroll karte ho.

Jab tak box me rows ke siva kuch nahi, uski list ke `children` aur `listed` me stall ki jagah se bhi kaam chalta hai. Rows ke beech heading aa jaaye tab bhi `Map` chalta hai.

## Poora solution

[[code-tabs]]
