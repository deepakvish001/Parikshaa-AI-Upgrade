Kisi ne ek yoga camp ka form purane HTML page se uthakar React component me paste kar diya. Ab page khaali hai: file build hi nahi hoti. **`camp-form.jsx` me component `CampForm` ko theek karo.** Baaki files fixed hain. Studio errors ko unki lines ke saath dikhata hai; ek khula tag kai errors de sakta hai. Jab koi error na bache, page dikhta hai.

Component ke andar wale HTML ko **JSX** kehte hain, aur usme teen cheezein alag hain:

- **Har tag band hota hai.** Andar kuch na ho to slash use band karta hai: `<br />`, `<hr />`, `<input ... />`.
- `class` ko `className` likhte hain.
- Label par `for` ko `htmlFor` likhte hain.

File me na koi `class=` bache, na koi ` for=`, chahe page unke saath bhi chal jaaye. Baaki sab waisa hi rahe: elements, texts, classes, ids aur names, line break aur bindiyon wali line bhi.

Aakhir me pahaadon par ugta suraj dikhta hai aur ek cream card, jisme do fields, ek tick box aur ek laal button hai. `Your name` shabdon par click karne se cursor usi field me chala jaata hai.

**Example.** `Asha` likho, batch `Beginners` hi rehne do, `Ginger tea after class` tick karo aur `Keep my mat` dabao. Page (ye hissa diya hua hai) jawab deta hai: `Asha, your mat is kept: Beginners, with tea.`
