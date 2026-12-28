Khadi shop aadhe-aadhe metre me kapda bechti hai. Upar ki line, shelf aur panel ek hi basket dikhate hain, aur `shop.tsx` unhe neeche kuch nahi deta. **`basket.tsx` aur `basket-panel.tsx` likho.** `useBasket` wahi deta hai jo `cloth.ts` me `Basket` batata hai. Naam, classes, ids, labels aur texts waise hi rakho.

- **Aadha metre** har **Add**, `+` aur `−` par. Naya kapda end me jaata hai.
- **Roll** sabka ek hai: shelf batati hai kitna bacha. Khatam hone par aur nahi judta, aur `+` par `aria-disabled="true"` hota hai, par focus wahi rehta hai.
- **Row jaati hai** **Remove** se, ya 0.5 m par `−` se. Tab panel kehta hai `Took out Indigo check`, saath me button **Undo**, jis par focus hota hai.
- **Undo** row ko uske metres ke saath purani jagah lautata hai, aur focus uske **Remove** button par jaata hai. Basket me koi bhi aur badlaav ye mauka hata deta hai.
- **Rebate** theek ₹1,000 se shuru hota hai: kapde ka 10%, poore rupees me, yaani rebate ke paise chhod do. Usse kam par `₹0.00`. Har sum paise tak sahi ho.

Type error ke saath Submit pass nahi hota.

**Example.** Indigo check do baar aur Plain white ek baar jodo: 1.5 m, `₹494.00`, rebate nahi. Sirf Indigo check 3 m ho to kapda `₹1,171.20`, rebate `₹117.00`, dena hai `₹1,054.20`.
