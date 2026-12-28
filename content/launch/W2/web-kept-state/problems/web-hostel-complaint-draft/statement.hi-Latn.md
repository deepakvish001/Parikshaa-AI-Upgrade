Tapti Hostel me light jaati hai, phone bajta hai, aur aadhi likhi complaint gayab. **`script.js` likho** taaki draft wapas aaye.

Form me teen fields hain: **Room** (`room`), **What is wrong** (`kind`, ek list) aur **Tell us more** (`details`).

- **Likhte waqt:** har key par, aur list ki har choice par, teeno fields ko `localStorage` me `complaint-draft` key ke neeche save karo. Text `JSON.stringify` se bana JSON hai, naam `room`, `kind` aur `details` ke saath. "Saved on this phone" panel use dikhata hai.
- **Page khulne par:** saved draft teeno fields bharta hai. Draft na ho to form khaali hai aur koi error nahi aata.
- **Bhejne par:** `#status` kehta hai `Complaint sent for room B-214` (likhe hue room ke saath), fields khaali hoti hain, aur draft hat jaata hai, **poori key**, sirf uska text nahi.

Studio ke preview me saved cheezein sirf page dobara khulne tak rehti hain. Submit sach me "Notice board" link se jaata hai aur wapas aata hai.

**Example.** Room `B-214`, Water or tap, `Tap leaks`. Panel dikhata hai `{"room":"B-214","kind":"water","details":"Tap leaks"}`. Notice board dekhkar lautne par teeno form me hi hain.
