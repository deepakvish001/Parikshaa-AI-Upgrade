Log ye page din me hall me padhte hain, shaam ko lamp ke neeche, aur raat ko bistar par. Unhe apni light ek baar chunni chahiye, har visit par nahi. **`script.js` likho** taaki page use yaad rakhe.

Page par teen radio buttons hain, **Day**, **Lamp** aur **Night**, jinki values hain `day`, `lamp` aur `night`. Teeno ke rang CSS me pehle se hain.

**Jab reader light chunta hai:**

- `<html>` ko wahi value `data-theme` attribute me milti hai, jaise `data-theme="lamp"`.
- Wahi word `localStorage` me `reading-light` key ke neeche save hota hai. "Saved on this phone" panel saved text jaisa hai waisa dikhata hai.

**Jab page khulta hai:**

- Saved light lagti hai: `<html>` ka `data-theme` **aur** chuna hua radio button, dono.
- Kuch save na ho to light `day` hai. Sirf page kholne se kuch save nahi hota.

Studio ke preview me saved cheezein sirf page dobara khulne tak rehti hain. Submit sach me "Hall rules" link se jaata hai aur wapas aata hai.

**Example.** Reader ne Night chuna: `data-theme` `night` hai aur panel `night` dikhata hai. Hall rules dekhkar lautne par bhi page dark hai, Night chuna hua.
