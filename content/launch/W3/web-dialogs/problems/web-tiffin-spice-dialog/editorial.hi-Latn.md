## Idea

Dialog jawab lauta sakta hai. `<form method="dialog">` me button dialog ko band karta hai, aur button ki `value` `dialog.returnValue` me pahunchti hai. Phir `close` event aata hai. Page ko uske liye ek hi listener chahiye. Par dialog ko yaad rehta hai, aur jaal yahi hai: **bina jawab ke band hue dialog me pichhla jawab pada reh sakta hai.**

## Kadam-kadam

**1. Yaad rakho tiffin kiska hai, aur pichhla jawab bhulao.**

```js
function ask(tiffin) {
  asked = tiffin.querySelector(".spice");
  spiceFor.textContent = `For ${tiffin.querySelector(".who").textContent}`;
  dialog.returnValue = "";
  dialog.showModal();
```

Maan lo Ravi ko `Hot` mila. Agla dialog Nani ke liye hai, aur wo `Not now` chunti hain. Us button par `value` nahi hai, isliye wo kuch nahi likhta, aur `returnValue` ab bhi `"Hot"` hai. Reset ke bina Nani ka lunch bahut bura jaayega. Escape ke baad browsers alag chalte hain: koi value khaali karta hai, koi chhod deta hai. Har baar kholne se pehle khaali string sab suljha deti hai.

**2. Abhi ki choice dikhao.** Ye loop bhi `ask` ke andar hai:

```js
for (const level of levels) {
  const isNow = level.value === asked.textContent;
  level.setAttribute("aria-pressed", String(isNow));
  if (isNow) level.focus();
}
```

Ye har button par `true` **ya** `false` likhta hai, isliye pichhle tiffin ka kuch nahi bachta. Focus `showModal()` ke baad aata hai, kyunki band dialog focus nahi le sakta. Ab jaldi me daba Enter wahi chunta hai jo pehle se tha.

**3. Jawab ek hi jagah use karo.**

```js
dialog.addEventListener("close", () => {
  if (dialog.returnValue !== "") asked.textContent = dialog.returnValue;
});
```

Bahar jaane ka har raasta yahin se guzarta hai: koi level, `Not now`, Escape. Khaali string ka matlab hai "jawab nahi mila".

Focus sahi `Change` button par khud laut jaata hai. Modal dialog ke liye ye browser karta hai.

## Aam galtiyan

- **Cancel ke baad `returnValue` par bharosa.** Pehle test me sab chalta hai, kyunki pehle kuch chuna hi nahi gaya tha. Bug dikhne ke liye do dialogs chahiye.
- **`close` ka listener `ask` ke andar jodna.** Teen baar kholne ke baad teen listeners chalte hain, aur ek jawab teen tiffin badal deta hai.
- **Sirf `aria-pressed="true"` lagana.** Tab doosre tiffin par do levels dabe hue dikhte hain.
- **Focus browser par chhodna.** Wo pehla button chunta hai, isliye jaldi ka Enter sabko `Mild` kar deta hai.

## Poora solution

[[code-tabs]]
