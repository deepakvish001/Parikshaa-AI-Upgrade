Mithai ki dukaan tyohaar ke liye teen dabbe pack karti hai, aur har dhakkan par ek card lag sakta hai. Buttons abhi kuch nahi karte. **`script.js` likho** taaki har button apne hi dabbe ka card khole aur band kare. HTML aur CSS pakke hain.

Dabbe hain `#nani`, `#masterji` aur `#office`. Har ek me ek button `.toggle` hai, ek hissa `.card` hai, aur us hisse ke andar text field `.text` hai. Band hisse par attribute `hidden` hota hai. Page khulne par teeno band hain, aur HTML uske liye pehle se sahi hai.

**Band card ke button par click**

- Card khulta hai: wo ab `hidden` nahi hai.
- Button par `aria-expanded="true"` hota hai aur wo `Close` kehta hai.
- Focus text field me jaata hai, taaki turant type kar sakein.

**Khule card ke button par click**

- Card phir `hidden` hai, aur button par `aria-expanded="false"` hota hai.
- Likha hua text bacha rehta hai. Card dobara khulne par wo wahin hai.
- Button batata hai ki text hai ya nahi: ho to `Change the card`, field khaali ho ya usme sirf spaces hon to `Write a card`.

Har dabba akela kaam karta hai, isliye do ya teeno card khule ho sakte hain.

**Example.** Nani ka card kholo, `Eat slowly, Nani` type karo aur `Close` dabao: button kehta hai `Change the card`. Office wala dabba shuru se yahi kehta hai, kyunki uske card me text pehle se hai.
