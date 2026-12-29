**`style.css` me order form ki choices ka look likho.** HTML aur `order.js` pakke.

**Jar aur heat.** Radios aur slider browser ki shape me; sirf rang `#b3311c`.

**Checkboxes** ko apna look. `input` hi box hai; chhupao mat.

| State | Background | Border |
|---|---|---|
| Tick nahi | `#fff` | `#b3311c` |
| Tick | `#b3311c` | `#b3311c` |
| Band (`disabled`), tick nahi | `#efe9e3` | `#83746a` |
| Band aur tick | `#83746a` | `#83746a` |

- Browser ki drawing band (`appearance`). Har box `24px` x `24px`, `2px` solid border, `6px` kone.
- Har tick wala box `tick.svg` ka safed tick background image me, beech me dikhaye. Baaki par koi image nahi.
- Keyboard wale box par outline `3px solid #1f5aa6`, `2px` door. Mouse click par ring nahi.

Boxes click, words par click aur Space se chalte rahen.

**Example.** Tab se "Less salt" par neeli ring, phir Space. Box laal, safed tick, aur "Your order" me "less salt".
