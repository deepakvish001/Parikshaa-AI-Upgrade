**`style.css` me dono rules theek karo** taaki card aur fields baithein. Rule `width: 280px` kehta hai, phir bhi student ka card 316px, teacher ka 340px, senior reader ka 352px chauda hai. Fields par `width: 100%` hai, phir bhi wo right me bahar nikalte hain.

`box-sizing` tay karta hai ki `width` kya ginta hai:

- `content-box`, default: sirf content. Padding aur border upar se judte hain.
- `border-box`: ek border se doosre tak sab kuch.

Result:

- Har `.card` border milakar kul `280px` chauda.
- Har `.field` wahin shuru aur khatam ho jahan form hota hai.
- Har kism ke card ki apni padding aur border wahi rahe, fields ki bhi.
- **Make the guest card** se naye kism ka card aur ek aur field aata hai, alag padding aur border ke saath. Wo bhi baithein.
- 320px phone par kuch sideways scroll na ho.

Jaise, teacher card ki 24px padding aur 6px border rehti hai, aur wo 280px hi chauda hai.
