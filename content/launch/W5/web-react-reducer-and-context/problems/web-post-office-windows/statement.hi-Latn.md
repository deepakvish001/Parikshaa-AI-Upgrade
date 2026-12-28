Is page ka har hissa, jaise counter ya queue board, us window ko poochta hai jisme wo khada hai. Abhi har hisse ko ek banayi hui window 9 milti hai. **`post-window.tsx` me `PostWindow` aur `usePostWindow` likho, aur `unit.tsx` me `Unit` aur `useUnit`.** Hall aur hisse fixed hain aur chaaron ko use karte hain.

- **`usePostWindow()`** us `<PostWindow>` ka `WindowData` (`office.ts` dekho) deta hai jisme hissa khada hai, chahe kitna bhi andar ho.
- **Har window apne tokens rakhti hai.** Shuru me `served` `null` hai aur `waiting` `queue` hai. `callNext()` pehle waiting token ko `served` me laata hai. Koi waiting na ho to kuch nahi karta.
- **Kisi window ke bahar** `usePostWindow()` ek `Error` throw karta hai, bilkul is message ke saath: `This part needs a PostWindow around it.` Page ise us hisse ki jagah dikhata hai, aur baaki sab chalta rehta hai.
- **`useUnit()`** hisse ke bahar wale `<Unit>` ka `name` deta hai. Wo na ho to `"kg"` deta hai aur kuch throw nahi karta.

Window `0` bhi baaki jaisi window hai.

**Example.** Shuru me queue board passage me khada hai, aur uski jagah message dikhta hai. At window 3 chuno: board kehta hai `Window 3: 3 waiting`. Window 0 par letter `40 g` ka hai, kyunki uske bahar `Unit` hai. Window 3 ke parcel ke paas wo nahi hai: `2.4 kg`.
