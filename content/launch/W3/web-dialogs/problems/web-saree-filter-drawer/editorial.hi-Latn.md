## Idea

Is drawer me do sawaal chhupe hain. **Click kahan pada?** Ye event khud jaanta hai: `event.target` pointer ke neeche ka sabse andar wala element hai. Aur **asli filters kaun se hain?** Ticks nahi, kyunki insaan tick karke bina use kiye ja sakta hai. Asli filters ko apni alag jagah chahiye.

## Kadam-kadam

**1. Use ho rahe filters ek variable me rakho.** Use sirf `Show` likhta hai:

```js
let applied = [];

showButton.addEventListener("click", () => {
  applied = boxes.filter((box) => box.checked).map((box) => box.value);
  showSarees(applied);
  drawer.close();
});
```

**2. Drawer khulte waqt boxes set karo.**

```js
openButton.addEventListener("click", () => {
  for (const box of boxes) box.checked = applied.includes(box.value);
  drawer.showModal();
});
```

Safaai band hote waqt bhi ho sakti hai. Par band hone ke teen raaste hain aur khulne ka ek, isliye yahi wo jagah hai jahan kuch chhoot nahi sakta.

**3. Sheet ke bagal ka click.** Dialog ke andar kisi bhi cheez par click upar dialog tak jaata hai, isliye wahan ka ek listener sab sun leta hai. Heading par click ho to target heading hai, aur drawer ki khaali jagah par ho to `.sheet`. Sirf andhere hisse par target dialog khud hota hai:

```js
drawer.addEventListener("click", (event) => {
  if (event.target === drawer) drawer.close();
});
```

**4. Jo tumhe nahi likhna.** `showModal()` Escape deta hai, peeche ka page rokta hai, aur har baar band hone par focus `Filters` par wapas rakhta hai.

Yahi line screen ke beech wale chhote dialog par bhi chalti hai: uske `::backdrop` par click ka target bhi dialog hi hota hai. Par wahan dialog ki padding bhi "bahar" gini jaati hai. Padding 0 karo aur use andar ke box ko do, jaise yahan `.sheet` karta hai.

## Aam galtiyan

- **Target ki jaanch hi nahi.** Tab box tick karte hi drawer band ho jaata hai, kyunki wo click bhi dialog tak pahunchta hai.
- **Un cheezon ki list jo band nahi karti**, jaise `closest("label, button")`. Heading aur khaali jagah chhoot gayi, aur ungli zara phisli to drawer band.
- **Sirf `Close` button me safaai.** Escape ke baad purane ticks wahin rehte hain, aur drawer list ke baare me jhooth bolta hai.
- **Khulte waqt har box khaali karna.** List silk se filter hui hai, par drawer kehta hai ki nahi hui.

## Poora solution

[[code-tabs]]
