Doodh centre phone par apna hafta theek karta hai: 16 members, 7 din. **`style.css` me register ko kaam ka banao.** HTML aur `register.js` pakke hain.

**Box.** `.box` zyada se zyada `420px` ooncha hai; register uske andar dono taraf scroll hota hai. Page kabhi sideways scroll nahi karta.

**Kya ruka rehta hai**

- Heading row upar ke kinare par, member column left kinare par, kone ka cell "Member" dono par.
- Kona sabke upar hai: "On top in the corner" hamesha `Member` kehta hai.
- Tab ya Shift+Tab kabhi aisi field par nahi le jaate jo heading row (`48px` oonchi) ya member column (`128px` chaude) ke peeche chhupi ho.

**`tbody` ki rows.** `tr` aur uske member cell (`th`) ka solid background hamesha ek hai:

| Row | Background |
|---|---|
| 1, 3, … | `#fff` |
| 2, 4, … | `#e8f5f9` |
| Jis row me focus ho | `#ffefb0` |

**Fields.** Har ek `80px` chaudi aur `40px` oonchi, numbers right me. Fields aur `.total` cells me `tabular-nums`. Jo value allowed nahi, uska border `#b3261e` aur background `#fde8e6`, par field chhodne ya "Save the week" dabane ke baad hi.

**Example.** Nirmala Kale ke Wednesday me 65 type karo: uski row peeli hai. "Save the week" dabao: field laal hoti hai, kyunki can me 40 litre aate hain.
