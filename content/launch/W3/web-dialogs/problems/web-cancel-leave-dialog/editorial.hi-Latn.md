## Idea

Leaves teen hain par dialog ek hi hai. Isliye script ko **yaad rakhna hai ki kisne poochha**: wo row jiske button par click hua. Baaki sab focus ki baat hai. Use dialog ke andar jaana hai, aur dialog band hone par aisi jagah pahunchna hai jo samajh aaye.

## Kadam-kadam

**1. Kholo aur yaad rakho.**

```js
let asked = null;

function ask(row) {
  asked = row;
  what.textContent = row.querySelector(".what").textContent;
  dialog.showModal();
  keep.focus();
}
```

`showModal()` bahut kuch muft deta hai. Wo peeche ke page ko andhera karta hai, clicks aur Tab key ko andar rakhta hai, aur Escape par band hota hai. Browser khud pehle button par focus karta, aur yahan wahi khatarnaak wala hai. Isliye `Keep it` hum khud chunte hain: jaldi me daba Enter tab kuch nahi bigaadta.

**2. Do jawab, har ek ka ek listener.**

```js
keep.addEventListener("click", () => dialog.close());

yes.addEventListener("click", () => {
  dialog.close();
  asked.remove();
  countLeft();
  title.focus();
});
```

Ye lines `ask` ke **bahar** hain, isliye ek hi baar judti hain. Click aane par wo `asked` padhti hain, aur tab tak usme sahi row hoti hai.

**3. Focus kahan jaata hai?** `Keep it` ya Escape ke baad modal dialog focus usi button ko lautata hai jisne use khola tha. Tumhe kuch nahi likhna. `Yes` ke baad wo button page se ja chuka hai. Madad na mile to focus `<body>` par gir jaata hai, aur keyboard wale ko phir upar se shuru karna padta hai. `title.focus()` isliye chalta hai ki heading par `tabindex="-1"` hai: script us par focus kar sakti hai, par Tab key wahan nahi rukti.

**4. Batao kya bacha.** Hatane ke baad rows gino, aur ek ke liye sahi shabd ka dhyaan rakho.

## Aam galtiyan

- **`Yes` ka listener `ask` ke andar jodna.** Goa ke liye kholo, `Keep it` chuno, dentist ke liye kholo, `Yes` chuno: ab do listeners chalte hain, aur Goa trip bhi gayi. Ye bug doosri baar use karne tak chhupa rehta hai.
- **`showModal()` ki jagah `show()`.** Dikhne me lagbhag wahi hai, par peeche ka page ab bhi clicks leta hai aur Escape kuch nahi karta.
- **Hatane ke baad focus bhoolna.** Mouse se ye kabhi nahi dikhta. Page ko ek baar sirf keyboard se chala kar dekho.

## Poora solution

[[code-tabs]]
