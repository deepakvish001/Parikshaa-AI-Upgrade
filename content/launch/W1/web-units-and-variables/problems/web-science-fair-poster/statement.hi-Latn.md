Ishita, Manav aur Tenzin district science fair me apna water filter dikha rahe hain. Unka poster chhote phone par, school ke laptop par aur hall ki chaudi screen par khulta hai. **`style.css` me teen sizes set karo jo screen ke saath chalein, har ek apni limits ke andar.** HTML aur `page.css` pakke hain.

| Hissa | Kya | Size |
|---|---|---|
| `.title` | letters | screen ki width ka 8%, par `36px` se kam kabhi nahi aur `96px` se zyada kabhi nahi |
| `.poster` | left aur right ki padding | screen ki width ka 5%, par kam se kam `20px` |
| `.facts` | box ki width | `640px`, par poster ke andar ki jagah se zyada kabhi nahi |

- Limits ke beech sizes aaram se badhte hain, jhatkon me nahi.
- `.facts` ki width me uska border aur padding bhi gine jaate hain.
- `.poster` me upar aur neeche ki jagah di hui hai; use rehne do.
- Page kabhi sideways scroll nahi hota, 320 px se upar.

Example: 800 px chaudi screen par title 64px ka hai, har side ki jagah 40px aur box 640 px chauda. 320 px ke phone par ye 36px, 20px aur 280 px hain. 1400 px ki screen par 96px, 70px aur 640 px.
