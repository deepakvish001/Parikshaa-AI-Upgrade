Hostel ke warden ne paani ka ek notice banaya. Do block sirf isliye table hain ki wo saaf dikhte the, aur timings, jo sach me table hain, list ki tarah type hui hain. **`index.html` me har block ko wo element do jo uski baat par jachta hai.** Styles taiyaar hain.

Har block se do sawaal poocho:

1. Kya ek baat dhoondhne ke liye **do** shabd chahiye, jaise din aur din ka hissa? Tab wo `<table>` hai.
2. Agar nahi, to kya order badalne se kaam bigdega? Tab wo `<ol>` hai. Koi bhi order chale, to `<ul>`.

Niyam:

- Aakhir me page par ek `<table>`, ek `<ol>` aur ek `<ul>` hai, har ek usi `<section>` me jahan uska block abhi hai (`ready`, `steps`, `water`). Headings rehti hain.
- List me har cheez ya kadam ek `<li>` hai, unhi shabdon ke saath. Koi dash ya number type mat karo.
- Table ka `<caption>` hai `Hours with water`. Uski pehli row `Day`, `Morning`, `Afternoon`, `Evening` hai, sab `<th>`, `scope="col"` ke saath.
- Phir har din ki ek row, notice wale order me. Din ek `<th>` hai, `scope="row"` ke saath.
- Baaki nau cell `<td>` hain. Unme sirf ghante hain, ya `No water`.

Example: Thursday ki row aise padhi jaati hai: `Thursday`, `6 to 8`, `1 to 2`, `7 to 9`.
