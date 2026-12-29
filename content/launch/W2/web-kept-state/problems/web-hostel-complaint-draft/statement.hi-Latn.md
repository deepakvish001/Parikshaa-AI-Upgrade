**`script.js` likho** taaki aadhi likhi complaint wapas aaye.

Form me teen fields: **Room** (`room`), **What is wrong** (`kind`, list), **Tell us more** (`details`).

- **Likhte waqt:** har key aur list ki har choice par teeno fields `localStorage` me `complaint-draft` key par save karo. Text `JSON.stringify` se bana JSON, naam `room`, `kind`, `details`. "Saved on this phone" panel use dikhata hai.
- **Page khulne par:** saved draft teeno fields bhare. Draft na ho to form khaali, error nahi.
- **Send par:** `#status` `Complaint sent for room B-214` (likhe room ke saath), fields khaali, aur draft hata do, **poori key**, sirf text nahi.

Studio preview me saved cheez page dobara khulne tak hi. Submit sach me "Notice board" link se jaakar lautta hai.

**Example.** Room `B-214`, Water or tap, `Tap leaks`. Panel: `{"room":"B-214","kind":"water","details":"Tap leaks"}`. Notice board se lautne par teeno form me.
