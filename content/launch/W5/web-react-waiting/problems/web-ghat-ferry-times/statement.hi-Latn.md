Tum ek ghat chunte ho aur uski aaj ki ferries office se aati hain. Par purana jawab sabse baad me aakar doosre ghat ki ferries dikha sakta hai, aur **Try again** abhi kuch nahi karta. **`ferry-board.tsx` badlo** taaki board hamesha usi ghat ki baat kare jo chuna hua hai. Baaki files fixed hain. Buttons, roles, class `time` aur texts waise hi rakho.

- **Ghat chuno:** purane times turant hat jaate hain, aur `role="status"` wala element `Asking the ferry office…` kehta hai jab tak is ghat ka jawab na aaye.
- **Pehle ke sawaal ka jawab kuch nahi badalta**: na times, na failure, na sabse naye jawab se pehle, na uske baad.
- **Failure par** `role="alert"` wala element `The ferry office did not answer.` kehta hai aur ek button `Try again` hota hai.
- **Try again** us ghat ke liye poochhta hai jo abhi chuna hua hai. Wait ke waqt `alert` aur button hat jaate hain aur `status` wapas aata hai.
- Doosra ghat chunna, ya Try again ek baar dabana, office se ek hi baar poochhta hai.

Practice line me **Hold the answers** tick karo: phir tum tay karte ho ki kaun sa jawab pehle jaye aur kaun sa fail ho.

Type error ke saath Submit pass nahi hota.

**Example.** Jawab hold karo, Mill Ghat chuno, phir Fort Ghat. Sabse naya jaane do: `8:05 am`, `11:25 am`, `4:50 pm`. Ab sabse purana jaane do: kuch nahi badalta.
