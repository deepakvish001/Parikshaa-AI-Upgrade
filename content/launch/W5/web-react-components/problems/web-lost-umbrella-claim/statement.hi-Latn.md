Station ke lost and found desk par log apni cheezein claim karte hain. Page, `desk.tsx`, taiyaar hai aur yaad rakhta hai ki kaun si cheez claim ho rahi hai. **`claim-box.tsx` me component `ClaimBox` likho.** Baaki files fixed hain. Har row ka apna `ClaimBox` hai:

| Prop | Matlab |
|---|---|
| `thing` | jaise `Black umbrella` |
| `open` | page chahta hai ki box khula ho |
| `onClose()` | page ko batata hai: bina claim ke band hua |
| `onClaim(name)` | page ko owner batata hai; phir page `open` ko false karta hai |
| `rest` | page ki heading ka ref |

- **Khule box** ka role `dialog` hai. Uska naam `Claim: Black umbrella` hai, `aria-labelledby` ya `aria-label` se. Wo **modal** hai: uske peeche kuch focus nahi leta.
- **Har baar khulne par** field `Name of the owner` khaali hota hai aur focus usme hota hai. Purana message nahi dikhta.
- **`Give it`**, ya field me `Enter`, cheez claim karta hai. Naam khaali ho, ya sirf spaces, to box khula rehta hai, `role="alert"` me `Write a name first` aata hai, aur focus field me hota hai.
- **`Not now` aur `Escape`** box band karte hain.
- **Band hone ke baad** focus us button par hota hai jisne box khola tha, ya `rest` par agar wo button ab nahi hai.
- Ye sab baar-baar chalta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Umbrella `Asha` ke naam claim karo: row me `Given to Asha` aata hai, aur focus heading par hota hai.
