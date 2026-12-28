Langar hall me log dishes ke saamne se chalte hain. Order har meal se pehle badalta hai, keyboard se bhi, aur un helpers se bhi jo page ko sunte hain. **`serving-line.tsx` me `ServingLine` ko chalao.** Baaki files fixed hain. Buttons ke naam aur class `dish-name` waise hi rakho.

| Dish par | Kya hota hai |
|---|---|
| `Earlier`, `Later` | ek jagah upar, ek jagah neeche |
| dono me se kisi button par `ArrowUp`, `ArrowDown` | wahi |
| dono me se kisi button par `Home`, `End` | pehli jagah par, aakhri jagah par |

- **Har move sunai deta hai**: `Kheer is now 4 of 5`.
- **Hilne ki jagah nahi?** Kuch nahi hilta, aur `Roti is already first` ya `Kheer is already last` sunai deta hai, **har baar**, lagataar do baar bhi.
- Aur kuch nahi bola jaata.
- **Focus** usi dish ke usi button par rehta hai. Koi button kabhi disabled nahi hota.

**What is heard.** `ear.ts` screen reader ka chhota model hai. Wo sirf wahi live regions (`role="status"`, `role="alert"` ya `aria-live`) sunta hai jo baat aane se **pehle** page par the, aur unme judi ya badli hui text ki har line list karta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Kheer ke liye `Earlier` dabao: Roti, Dal, Rice, Kheer, Kadhi. Box `What is heard` me `Kheer is now 4 of 5` aata hai. Focus ab bhi Kheer ke `Earlier` par hai.
