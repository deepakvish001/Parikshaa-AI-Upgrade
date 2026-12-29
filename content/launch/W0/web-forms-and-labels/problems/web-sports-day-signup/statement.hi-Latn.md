**`index.html` me aisa karo ki bachcha jitne chahe utne events chun sake, aur parents ki haan bhi jodo.** Abhi `Kho-kho` chunne par `Long jump` hat jaata hai.

**Events.** Har event ek checkbox hai, `name="event"` aur apni value ke saath:

| Label | Value |
|---|---|
| `100 m race` | `race-100` |
| `Long jump` | `long-jump` |
| `Kho-kho` | `kho-kho` |
| `Sack race` | `sack-race` |
| `Tug of war` | `tug-of-war` |

- Paanchon ek `<fieldset>` me hain, aur uske `<legend>` me `Choose your events` likha hai.
- Page khulte hi `Tug of war` par tick hota hai, aur bachcha use hata sakta hai. Aur kisi par tick nahi.

**Parents ki haan.** `My parents have said yes` wali line ek aur checkbox ka label banti hai, `name="consent"` aur value `yes` ke saath. Ye event nahi hai, isliye `<fieldset>` ke baad aata hai, andar nahi.

Label par click se box tick hota hai. Order wahi rakho. `style.css` aur `flags.svg` tayyar hain; `track`, `lane` aur `promise` classes se look aata hai.

Example: ek bachcha `Long jump` aur `Sack race` par tick karta hai. `Tug of war` ko milakar teenon bheje jaate hain.
