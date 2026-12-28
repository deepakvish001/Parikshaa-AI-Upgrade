## Idea

`showModal()` dialog ke bahar sab kuch rok deta hai, bina kisi chhoot ke. Yahan ek hissa zinda rehna chahiye, isliye rok hum haath se banate hain. Uske do hisse hain jo log aksar mila dete hain: **kis tak pahuncha nahi ja sakta**, aur **Tab key kahan jaati hai**. Dono ko apni kuch lines chahiye.

## Kadam-kadam

**1. Batao ki peeche kya hai.** Panel aur `#help` chhod kar sab kuch:

```js
const behind = document.querySelectorAll("main, footer, .top > :not(#help)");
```

Top bar ko poora nahi le sakte, kyunki guard ka button usi me hai. Isliye uske baaki children lete hain.

**2. In hisson ko pahunch se door karo.** `inert` property ye ek hisse aur uske andar ki har cheez ke liye karti hai: na click, na focus, na padha jaana. Wo dikhta rehta hai.

```js
for (const part of behind) part.inert = true;
round[0].focus();
```

Band karte waqt order zaroori hai. Pehle `inert = false`, phir `openedBy.focus()`. Ulta karo to focus wali call kuch nahi karti, aur focus kho jaata hai.

**3. Gol chakkar poora karo.** Sirf `inert` ho to `Close` ke baad Tab page se bahar, browser ke apne buttons par chala jaayega. Isliye ek list order batati hai, aur script us par chalti hai:

```js
const step = event.shiftKey ? -1 : 1;
const at = round.indexOf(document.activeElement);
round[(at + step + round.length) % round.length].focus();
```

`%` aakhri se pehle tak le jaata hai, aur `+ round.length` number ko 0 se neeche nahi jaane deta. `preventDefault()` browser ka apna kadam rokta hai, warna focus do baar khisakta.

**4. Keys document par suno.** Guard ka button panel ke andar nahi hai. Wahan dabaya Escape panel se kabhi nahi guzarta, par document tak pahunchta hai.

Ek aur baat HTML me hai: panel par `role="dialog"` hai par `aria-modal="true"` nahi. Wo attribute screen reader ko kehta hai ki bahar kuch bhi use nahi ho sakta, aur guard ke button ke liye ye jhooth hota.

## Aam galtiyan

- **Sirf Tab key ko pakadna.** Mouse, ungli ya screen reader ab bhi peeche ki list tak pahunchta hai. Gehra rang kisi ko nahi rokta.
- **Chhoti cheezein bhoolna**, yahan top bar ka `Timetable`. Poochho ki `<body>` ke har child me kya hai.
- **Sirf panel ke andar ka chakkar.** Tab guard ka button click to ho sakta hai, par keyboard wala wahan kabhi nahi pahunchta.

## Poora solution

[[code-tabs]]
