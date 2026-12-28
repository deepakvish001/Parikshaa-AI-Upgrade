## Idea

Teen sawaal hain, aur har ek ka apna chhota jawab hai. Kaunsa message dikh raha hai? **Queue ka pehla**. Kya uska samay chal sakta hai? Tabhi jab **box par koi na ho**. Row ki jagah kahan hai? List ke **pehle order** me, jo kabhi nahi badalta.

## Kadam-kadam

**1. Rows ki queue.** Delete hui row hi entry hai: naam usi me hai, aur wahi list me wapas ja sakti hai.

```js
function next() {
  queue.shift();
  show();
}
```

`show` `queue[0]` ka message likhta hai, ya box khaali karta hai. Delete row ko ant me jodta hai aur `show` tabhi bulata hai jab queue khaali thi. Isliye naya message padhe ja rahe message ko kabhi nahi hatata. Samay khatam hona, `Undo` aur `Close`, sab `next()` par khatam hote hain.

**2. Samay ka faisla ek function me.**

```js
function runTime() {
  clearTimeout(timer);
  if (queue.length === 0 || pointed || box.contains(document.activeElement)) return;
  timer = setTimeout(next, SHOW_MS);
}
```

Wo hamesha pehle purana timer rokta hai, isliye ek se zyada timer kabhi nahi hote. Phir wo haalat dekhta hai. Jab bhi haalat badal sakti ho, use bulao: naya message, pointer aaya ya gaya, focus aaya ya gaya. Tab ruke hue pointer ke neeche aane wala message bina extra code ke sahi hai, jabki uske liye koi `pointerenter` nahi aata.

`focusout` ke dauraan focus raaste me hota hai, aur `document.activeElement` abhi nayi jagah nahi hai. `setTimeout(runTime)` ek pal baad dekhta hai.

**3. Row ko pehle order se wapas rakho.**

```js
const after = order.slice(order.indexOf(row) + 1).find((other) => other.isConnected);
recipes.insertBefore(row, after ?? null);
```

Jo rows uske baad aati thi, unme se pehli wo lo jo abhi page me hai. `null` ke saath `insertBefore` ant me jodta hai.

**4. Chhupane se pehle focus hatao.** Chhupa button focus nahi rakh sakta. Lauti hui row ka `Delete` button achhi jagah hai, aur screen reader use padhta hai: `Delete Dal dhokli` bata deta hai ki row wapas hai.

`#message` me sirf shabd hain aur wo shuru se HTML me hai, isliye har message sunaai deta hai. Buttons uske bagal me hain, live region ke andar nahi. Dheere padhne wale ke liye 8000 ms lamba nahi hai. Asli page par aur zyada samay do, ya message ko rehne do.

## Aam galtiyan

- **Naya message purane ki jagah le leta hai.** Do jaldi delete, aur pehla kabhi undo nahi ho sakta.
- **Sirf mouse ke liye rukna.** Keyboard wala `Undo` tak pahunchta hai, aur wo focus ke neeche se gaayab ho jaata hai.
- **Samay sirf `pointerenter` me rokna.** `Undo` par click ke baad pointer pehle se wahin hai, aur agle message ko aisa koi event nahi milta.
- **Agli row yaad rakhna.** Undo aane tak wo padosi bhi delete ho sakta hai.

## Poora solution

[[code-tabs]]
