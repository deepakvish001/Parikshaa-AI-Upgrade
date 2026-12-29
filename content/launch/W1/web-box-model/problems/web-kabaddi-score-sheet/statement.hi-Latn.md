**`style.css` me `.table-box` par `overflow-x: auto`, `.raids` par `overflow-y: auto` aur height ki had lagao, aur `.cheer` me lambe shabd tootne do.**

- `overflow-x` (sideways) aur `overflow-y` (upar-neeche) batate hain ki bade content ka box kya kare: `visible` bahar jaane deta hai, `hidden` kaat-ta hai, `scroll` hamesha scrollbar, `auto` sirf zaroorat par.
- `overflow-wrap: break-word` line se lambe shabd ko todne deta hai.

1. **Table.** Poori width rakhti hai aur `.table-box` ke andar sideways scroll hoti hai. Jahan samaye, scrollbar nahi.
2. **Raids.** `.raids` list kabhi `260px` se oonchi nahi; baaki andar scroll. Chhoti list utni hi jitni raids.
3. **Naare.** `.cheer` ka bahut lamba shabd agli line me jaata hai, kuch nahi katta. Aam shabd poore rehte hain.

Page khud 320 px se upar kabhi sideways scroll nahi karta. "Show Karnal too" aur "Add a raid" aur jodte hain; rules wahan bhi chalein.

Example: "Last five minutes" me 2 raids hain. "Add a raid" 8 baar dabao, to wo `260px` par badhna band karti hai.
