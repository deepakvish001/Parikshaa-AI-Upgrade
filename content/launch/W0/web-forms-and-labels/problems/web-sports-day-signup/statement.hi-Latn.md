School ke sports day me ek bachcha kai events me hissa le sakta hai. Par ye page sirf ek hi chunne deta hai: `Kho-kho` chuno, to `Long jump` hat jaata hai. **`index.html` me form ko aise badlo ki bachcha jitne chahe utne events chun sake, aur parents ki haan bhi jodo.**

**Events.** Har event ek checkbox hai, `name="event"` ke saath, aur har ek ki apni value hai:

| Label | Value |
|---|---|
| `100 m race` | `race-100` |
| `Long jump` | `long-jump` |
| `Kho-kho` | `kho-kho` |
| `Sack race` | `sack-race` |
| `Tug of war` | `tug-of-war` |

- Paanchon ek hi `<fieldset>` me hain, aur uske `<legend>` me `Choose your events` likha hai.
- Rassi poori class kheenchti hai, isliye page khulte hi `Tug of war` par tick hota hai. Bachcha use hata sakta hai. Aur kisi par tick nahi hota.

**Parents ki haan.** `My parents have said yes` wali line ek aur checkbox ka label ban jaati hai, jiska `name="consent"` hai aur value `yes`. Ye koi event nahi hai, isliye ye `<fieldset>` ke baad aata hai, uske andar nahi.

Label par click karne se uske box par tick lagta hai. Order wahi rakho. `style.css` aur `flags.svg` taiyaar hain; `track`, `lane` aur `promise` classes se look aata hai.

Example: ek bachcha `Long jump` aur `Sack race` par tick karta hai. `Tug of war` ko milakar ab teen events par tick hai, aur teenon bheje jaate hain.
