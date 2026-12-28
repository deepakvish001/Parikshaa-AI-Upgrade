## Idea

File field browser ka hai. React padh sakta hai ki kya chuna gaya, par wahan file rakh nahi sakta. Tum us par sirf khaali text likh sakte ho, aur usse file nikal jaati hai. Yaani do jagah ko ek hi baat kehni hai: page ka field, aur us ke baare me tumhari state. Jo bhi raasta file ko bhoolta hai, use dono ko khaali karna hai.

## Kadam dar kadam

**1. Desk jo kuch kehti hai uski ek state.**

```jsx
const empty = { file: null, problem: "", sent: "" };
```

Har action `empty` se shuru hota hai, isliye purana message peeche nahi reh sakta.

**2. `onChange` me file padho.** `event.target.files` ek list hai, tab bhi jab ek hi file chun sakte hain.

```jsx
const file = event.target.files[0];
const problem = file ? problemOf(file) : "";
```

File ko apna `name`, bytes me apna `size` aur apna `type` pata hai.

**3. Ek function jo dono jagah khaali kare.**

```jsx
function clear(message) {
  field.current.value = "";
  setDesk({ ...empty, ...message });
}
```

Galat file, Remove aur Send, teeno isi ko bulate hain. Sirf message alag hai.

**4. Send.** `event.preventDefault()` page ko rokta hai. Uske baad `desk.file` tay karta hai: file bheji jaati hai, ya insaan se file maangi jaati hai.

## Aam galtiyan

- **Remove sirf state khaali kare.** Page kehta hai `No file chosen yet`, par file ab bhi field me hai. Insaan use phir chunta hai, aur kuch nahi hota: browser ke liye kuch badla hi nahi, isliye `change` event nahi aata.
- **Naam ki ending.** `RESULT.PDF` achhi file hai, aur `endsWith(".pdf")` use mana kar deta hai. `accept` attribute sirf file window me madad karta hai. File ko apne code me bhi dekho, aur asli server ek baar aur dekhta hai.
- **Galat file ke baad purani wahin rahe.** Insaan error padhta hai, Send dabata hai, aur wo file chali jaati hai jise wo badalna chahta tha.
- **`FormData` ko khaali samajhna.** Khaali file field ke liye `get` ek file deta hai jiska naam nahi aur size 0 hai. Wo object hai, isliye `if (file)` hamesha true hai.

## Poora solution

[[code-tabs]]
