Ward 14 ke office me clerk din bhar zyadatar kisi doosre tab me kaam karte hain. Messages wala page bhi khula rehta hai, aur uske tab ko batana chahiye ki kitne messages kisi ne nahi padhe. Page khud pehle se chalta hai; bas tab par hamesha `Ward office` likha rehta hai. **`ward-inbox.jsx` me browser ke tab ka title unread messages ke saath chalao.** Baaki files fixed hain.

- 3 unread messages ho to title `(3) Ward office` hai. Ye pehle hi pal se sahi hai, kisi ke click karne se pehle.
- Ek bhi unread na ho to title `Ward office` hai, bina brackets ke.
- Har badlav ke baad title sahi hai, wajah chahe jo ho: koi message khola gaya, **Mark all as read** dabaya gaya, ya naya message aaya.

`messages` parent se aata hai aur naya message aane par badhta hai. List ke neeche ka button **A new message comes in** isi ko aazmane ke liye hai. Jo message pehle padha ja chuka hai use kholne se kuch nahi badalta.

Preview me asli tab dikhta nahi. Isliye page ke upar ki patti uski tasveer hai: usme hamesha page ka abhi ka title likha hota hai.

**Example.** Page khulta hai aur tab kehta hai `(3) Ward office`. "Street light is out" kholo: `(2) Ward office`. **Mark all as read** dabao: `Ward office`.
