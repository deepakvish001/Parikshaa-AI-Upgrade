## Idea

Click jis element par padta hai, wahin khatam nahi hota. Wo upar jaata hai: shabd se button, phir row, phir list, phir page. Ise **bubbling** kehte hain. Isliye list har row ka har click sunti hai, un rows ka bhi jo tab thi hi nahi jab aapne sunna shuru kiya. `#board` par ek listener kaafi hai.

## Kadam-kadam

**1. Button dhoondho.** Click icon ya number par pad sakta hai. `closest` usi element se shuru karta hai aur upar chadhta hai jab tak kuch match na ho:

```js
const button = event.target.closest("button");
if (button === null) return;
```

Text par ya gap me upar koi button nahi hota, `closest` `null` deta hai, aur kuch nahi hona chahiye.

**2. Kaunsa button, kaunsi row?** `button.matches(".me-too")` dono tarah ke buttons me farak batata hai. `button.closest("li")` row hai.

**3. Har row apni baat khud yaad rakhe.** `aria-pressed` batata hai ki ye button daba hai ya nahi, aur `.count` me uska number hai. Nayi row dono apne saath laati hai.

**4. Open rows har baar dobara gino.**

```js
const count = board.querySelectorAll("li:not(.done)").length;
```

Ye nayi row ke baad bhi sahi hai aur `Solved` ke baad bhi, isliye dono `showOpen` bulate hain.

## Aam galtiyan

- **Shuru me har button par ek listener.** Pehli teen shikayaton ke liye chalta hai. `Tea has no ginger` baad me aayi aur chup rehti hai.
- **`event.target.matches(".me-too")`.** Target andar ka shabd hai, isliye mouse click se kuch nahi hota. `Enter` chalta hai, kyunki tab target button hota hai.
- **`null` ki jaanch nahi.** Text par click console me `TypeError` par khatam hota hai.
- **Poore board ke liye ek hi variable `pressed`.** Pehli row me `Me too` ke baad doosri row me wahi click 1 ghata deta hai: 3 ban jaata hai 2.

## Poora solution

[[code-tabs]]
