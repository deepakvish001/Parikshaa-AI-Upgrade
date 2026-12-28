## Idea

Computer dot wale zyada-tar rupaye bilkul exact nahi rakh sakta. Console me `0.1 + 0.2` karke dekho: jawab `0.30000000000000004` aata hai. Poore numbers me ye dikkat nahi hai. Isliye har amount ko padhte hi **poore paise** me badlo, saara hisaab paise me karo, aur dot sirf likhte waqt wapas lagao.

## Kadam-kadam

**1. Pehle text jaancho.** Ek pattern saaf batata hai ki amount kaisa dikhta hai:

```js
if (!/^\d+(\.\d{0,2})?$/.test(text)) return null;
```

`^` shuruaat hai aur `$` ant, isliye aage ya peeche kuch aur nahi ho sakta. `\d+` matlab ek ya zyada digits. Bracket wala hissa, dot aur do tak digits, na bhi ho to chalega.

**2. Usse paise banao.** Dot par todo aur doosre hisse ko do digits tak bharo, kyunki `.5` ka matlab 50 paise hai:

```js
const [rupees, paise = ""] = text.split(".");
return Number(rupees) * 100 + Number(paise.padEnd(2, "0"));
```

`Math.round(Number(text) * 100)` bhi sahi hai.

**3. Saare fields padho, phir faisla karo.** `update` pehle har field par nishaan set karta hai, `true` ya `false`, isliye purana nishaan apne aap hat jaata hai. Ek bhi amount `null` ho to total nahi banta.

**4. Rupaye likho.** 8825 paise me `Math.floor(8825 / 100)` rupaye hain, aur `8825 % 100` paise bachte hain. `padStart(2, "0")` `5` ko `05` banata hai.

## Aam galtiyan

- **Rupayon me jodna.** `toFixed(2)` chhoti si galti ko screen par chhupa deta hai, par `0.1 + 0.2 - 0.3` 0 nahi hai. Customer sab de chuka hai aur padhta hai `₹0.00 left to pay`.
- **Round karne ki jagah kaatna.** `19.99 * 100` hota hai `1998.9999999999998`, aur `Math.floor` use 1998 bana deta hai. Ek paisa gaya.
- **`.5` ko 5 paise padhna.** Yahan `5` dahai ki jagah par hai.
- **`parseFloat`.** Wo text ka aage ka hissa leta hai aur baaki bhool jaata hai: `12abc` 12 ban jaata hai, aur `1,200` 1.

## Poora solution

[[code-tabs]]
