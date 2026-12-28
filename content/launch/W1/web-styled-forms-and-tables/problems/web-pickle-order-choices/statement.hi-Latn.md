Sarla aam ka achaar post se bechti hai. Uska order form kaam karta hai, par uski har choice browser ke neele rang me hai. **`style.css` me choices ka look likho.** HTML aur `order.js` pakke hain.

**Jar aur heat.** Radios aur slider browser ki apni shape me rehte hain. Sirf unka rang badalta hai, `#b3311c` me.

**Checkboxes** ko apna look milta hai. `input` khud hi box hai; use chhupao mat.

| State | Background | Border |
|---|---|---|
| Tick nahi | `#fff` | `#b3311c` |
| Tick hai | `#b3311c` | `#b3311c` |
| Band (`disabled`), tick nahi | `#efe9e3` | `#83746a` |
| Band aur tick hai | `#83746a` | `#83746a` |

- Browser ki apni drawing hat jaati hai (`appearance`). Har box `24px` by `24px` hai, `2px` ke solid border aur `6px` ke kono ke saath.
- Har tick wala box, band ho ya nahi, `tick.svg` ka safed tick apni background image ki tarah dikhata hai, beech me. Baaki boxes ki koi background image nahi.
- Keyboard se pahunche box ko ek ring milti hai: outline `3px solid #1f5aa6`, box se `2px` door. Mouse click se ring nahi aati.

Boxes ko click se, shabdon par click se aur Space key se kaam karte rehna hai.

**Example.** "Less salt" par neeli ring aane tak Tab dabao, phir Space. Box laal ho jaata hai, safed tick ke saath, aur "Your order" me "less salt" aa jaata hai.
