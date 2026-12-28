Log phone par ye kabaddi sheet padhte hain. Chaudi table page ko sideways dhakelti hai, raids ki list khatam nahi hoti, aur do naare apne card se bahar nikal jaate hain. **`style.css` me `.table-box` par `overflow-x: auto` lagao, `.raids` par `overflow-y: auto` aur height ki had, aur `.cheer` me lambe shabd tootne do.**

Tumhe ye chahiye:

- `overflow-x` (sideways) aur `overflow-y` (upar-neeche) batate hain ki box apne se bade content ka kya kare: `visible` use bahar jaane deta hai, `hidden` kaat deta hai, `scroll` hamesha scrollbar dikhata hai, `auto` sirf zaroorat par.
- `overflow-wrap: break-word` line se lambe shabd ko tootne deta hai.

1. **Table.** Table poori width rakhti hai aur `.table-box` ke andar sideways scroll hoti hai. Jahan samaye, wahan scrollbar nahi.
2. **Raids.** `.raids` list kabhi `260px` se oonchi nahi hoti; baaki andar scroll hota hai. Chhoti list utni hi oonchi hai jitni uski raids.
3. **Naare.** `.cheer` ka bahut lamba shabd agli line me jaata hai, kuch bhi katta nahi. Aam shabd poore rehte hain.

Page khud kabhi sideways scroll nahi karta, 320 px se upar. "Show Karnal too" aur "Add a raid" aur jodte hain; rules wahan bhi chalein.

Example: "Last five minutes" me 2 raids hain aur wo chhoti hai. "Add a raid" 8 baar dabao, to wo `260px` par badhna band kar deti hai.
