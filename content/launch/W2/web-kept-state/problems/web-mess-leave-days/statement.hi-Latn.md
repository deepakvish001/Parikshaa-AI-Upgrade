**`script.js` me `openDays()` aur tick karna likho**, taaki mess off wala page hamesha khule, storage me jo bhi ho.

Din `mess-off` key par JSON list me, har din ek baar, week order me: `["mon","thu"]`.

**`openDays()` saved text padhta hai:**

- JSON list: jaane hue din (`mon` se `sun`) gine; baaki hatao.
- Pichhle saal ka format, comma wale din (`mon,thu`): wo din gine.
- Baaki sab (kuch nahi, toota text, JSON jo list nahi): koi off nahi.

Phir theek unhi boxes par tick, `#summary` jaise `Days off: 2 · Back: ₹180` (har din ke ₹90, koi nahi to `0` aur `₹0`), aur saaf list save, koi na ho to `[]`. **Tick/untick** par bhi summary update aur save.

Read-only phone buttons kisi phone ka text storage me rakhkar `openDays()` bulate hain. Studio preview me saved cheez page khulne tak. Submit sach me "More phones" se lautta hai.

**Example.** "Last year's phone" me `mon,thu`: Mon aur Thu ticked, `Days off: 2 · Back: ₹180`, ab phone me `["mon","thu"]`.
