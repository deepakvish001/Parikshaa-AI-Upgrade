Ek cable car teen towers par ghaati paar karti hai. Control room ka operator ek waqt me ek hi tower ko sunta hai aur har call likhta hai. Form bana hai, par radio chup hai. **Component `ControlRoom` ko `control-room.tsx` me poora karo.** Baaki files fixed hain. Labels, buttons aur id `log` waise hi rakho.

`radio.ts` tumhe `connect(tower, onCall)` deta hai, jo channel se jodta hai aur phone rakhne wala function lautata hai, aur `beep()`.

- Shift chalu ho to room sirf us tower ki line par hai jo **Channel** me chuna hai. **End the shift** phone rakh deta hai. Log bana rehta hai.
- Har call `#log` ke ant me ek line jodti hai: tower, baat, aur call ke waqt duty par jo operator tha. Purani lines kabhi nahi badalti.
- Jo call **Sound** tick hone par aaye, uske liye `beep()` ek baar chalta hai.
- **Naya naam ya badla hua tick line ko chhue bhi nahi.** Sirf doosra tower ya doosri shift dobara jodti hai. Radio mast iski ginti rakhta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Tower 1 call karta hai: `Tower 1: Fog near the top. Taken by Asha`. Naam `Bilal` karo aur Tower 1 phir call kare: `Tower 1: Cabin 7 is swinging. Taken by Bilal`. Mast ab bhi kehta hai `Tower 1: open, joined 1 time`.
