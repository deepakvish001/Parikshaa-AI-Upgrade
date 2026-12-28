Kamal bhai rubber stamp banate hain, aur log paise dene se pehle stamp dekhna chahte hain. Desk bani hui hai, par field aur stamp ek doosre ko jaante hi nahi. **`stamp-desk.jsx` me component `StampDesk` ko chalao.** Baaki files fixed hain. Label `Words on the stamp` aur id `stamp` waise hi rakho.

- Har key ke saath `#stamp` field ke shabd capital letters me dikhata hai. Field khud chhote letters ko chhota hi rakhta hai.
- Field me sirf English ke letters `a` se `z`, digits aur spaces jaate hain, zyada se zyada **12 characters**. Aur kuch field me kabhi nahi dikhta. Ye rule tumhare liye `allowed.js` me likha hua hai: `keepAllowed("Ravi@Tea")` se `"RaviTea"` milta hai.
- Field khaali ho to `#stamp` me likha hai `YOUR TEXT`.
- **Clear** field ko khaali karta hai, to stamp me phir `YOUR TEXT` aata hai. Uske baad typing pehle jaisi chalti hai.

**Example.** `Ravi@Tea` type karo: field me `RaviTea` hai aur stamp me `RAVITEA`. Clear par click karo: field khaali hai aur stamp me `YOUR TEXT`.
