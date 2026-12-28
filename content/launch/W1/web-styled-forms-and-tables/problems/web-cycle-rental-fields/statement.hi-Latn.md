Lakeside cycles gate par ek tablet se booking leta hai. Har control ka apna size hai aur chhote akshar, aur geele haathon se log unhe miss kar dete hain. **`style.css` me saare controls ko ek parivaar jaisa banao.** HTML pakka hai: do forms hain, aur har control ek box `.field` me khada hai.

Ye rules **page ke har `input`, `select` aur `button`** par lagte hain, type koi bhi ho:

- Wo theek `48px` ooncha hai, padding aur border uske andar gine hue.
- Wo apne `.field` jitna chauda hai, left kinare se right kinare tak, aur usse zyada kabhi nahi.
- Wo page ka hi font use karta hai: wahi family aur wahi size, `17px`.

Khaali field me grey example text:

- Uska rang `#61756a` hai aur opacity poori (`1`) hai. Diya hua `sun.js` page khulne par ise padhta hai aur "Sun check" ke neeche dikhata hai.
- Jo insaan type karta hai wo usse gehra rehta hai, page ke `#14291f` me.

Baaki rang, padding aur border diye hue hain; unhe rehne do. Page kabhi sideways scroll nahi karta, phone par bhi nahi.

**Example.** "Take a cycle" me field "Hours" aur button "Book the cycle" tablet par saath-saath khade hain. Dono 48 px oonche hain, ek hi line me. "1 to 8" grey hai; type kiya hua `3` gehra hai.
