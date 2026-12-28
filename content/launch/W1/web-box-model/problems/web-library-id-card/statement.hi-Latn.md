Gaon ki library apne reader cards plastic ke cover me daalti hai, jo theek 280px chaude hain. Rule me `width: 280px` likha hai, phir bhi koi card nahi baithta: student ka card 316px chauda nikalta hai, teacher ka 340px, senior reader ka 352px. Form ke fields me bhi yahi hai: `width: 100%` hai, phir bhi wo right me bahar nikalte hain.

`width` kya-kya ginta hai, ye ek property tay karti hai, `box-sizing`. Uski do values hain:

- `content-box`, jo default hai: `width` sirf content hai. Padding aur border upar se judte hain.
- `border-box`: `width` ek border se doosre border tak sab kuch hai. Content ko bachi hui jagah milti hai.

**`style.css` me dono rules theek karo:**

- Har `.card` border milakar kul `280px` chauda hai.
- Har `.field` theek wahin shuru aur khatam hota hai jahan form hota hai.
- Har kism ke card ki apni padding aur border hai. Wo waisi hi rehti hai, aur fields ki bhi.
- **Make the guest card** dabane par ek naye kism ka card aur ek aur field aata hai, alag padding aur border ke saath. Unhe bhi baithna hai.
- 320px chaude phone par kuch bhi sideways scroll nahi hota.

Jaise, teacher ke card ki 24px padding aur 6px border wahi rehti hai, aur wo phir bhi 280px chauda hai.
