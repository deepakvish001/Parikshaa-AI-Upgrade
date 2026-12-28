## Idea

Kuch clicks ko mana karna hai. Saaf tareeka hai: **pehle hisaab, baad me badlaav**. Nikaalo ki is click ke baad bag kitne ka hoga. Agar wo chalega, tabhi total, button aur lines badlo. Tab mana kiye gaye click me kuch wapas nahi karna padta.

## Kadam-kadam

**1. Ek number yaad rakho.** `let total = 0` listeners ke bahar hai, kyunki saaton buttons ka bag ek hi hai.

**2. Wazan ko number banao.** `dataset` me sab kuch text hota hai:

```js
const grams = Number(thing.dataset.grams);
```

**3. Click ke baad ka wazan nikaalo.** Jo cheez bag me hai wo nikalti hai, baaki koi bhi andar jaati hai:

```js
const inBag = thing.getAttribute("aria-pressed") === "true";
const after = inBag ? total - grams : total + grams;
```

`total` abhi purana hi hai. `after` sirf ek plan hai.

**4. Mana karo, ya kar do.** Kya plan limit se upar hai? Message likho aur `return` se bahar aa jao:

```js
if (after > LIMIT) {
  message.textContent = `Too heavy: that makes ${after} g`;
  return;
}
```

Is line ke neeche ka sab kuch sirf us click ke liye chalta hai jo allowed hai: `total = after`, button, wazan, aur khaali message. Nikaalne se bag halka hota hai, isliye wo kabhi `if` me nahi jaata.

**Example.** Bag 3750 ka hai. Lunch box ke liye `after` 4350 hai: mana, aur `total` ab bhi 3750 hai. Geometry box ke liye `after` 4000 hai. Ye 4000 se **zyada** nahi hai, isliye wo andar jaata hai.

## Aam galtiyan

- **Text jodna.** `Number` ke bina `0 + "900"` se `"0900"` banta hai, yaani do text ek ke baad ek.
- **Pehle badalna, baad me jaanchna.** `total += grams` ke baad mana kiya gaya lunch box bhi gina jaata hai, jabki wo bag me nahi hai. Uske baad har number galat hota hai.
- **`>` ki jagah `>=`.** "Zyada se zyada 4000" me 4000 khud bhi chalta hai.
- **Message reh jaata hai.** Agar sahi click use khaali na kare, to theek bag ke neeche bhi "Too heavy" likha rehta hai.

## Poora solution

[[code-tabs]]
