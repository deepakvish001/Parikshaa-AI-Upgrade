**`booth.jsx` me `Booth` likho**: ek panel jo apne andar rakhi cheez dikhata hai aur fold ho sakta hai. Page, `fair.jsx`, use `name` deta hai aur andar kuch bhi rakhta hai: line, list, field, chhota counter. Abhi naam dikhta hai aur content kho jaata hai. Baaki files fixed hain.

- **Frame.** Class `booth` aur uska `h2` rakho, aur usme booth ke naam wala button. Uske neeche, `booth-body` me, wo aata hai jo page ne diya.
- **Button fold karta hai.** Wo apne booth ka content chhupata hai aur phir dikhata hai. Shuru me har booth khula hai, aur baaki booths waise hi rehte hain.
- Button par `aria-expanded` hai: booth khula ho to `true`, fold ho to `false`.
- **Kuch bhoola nahi jaata.** Booth ke andar jo likha ya gina gaya, wo fold karne ke baad bhi rehta hai.
- **Jis booth ko kuch nahi mila** wo kehta hai `Nothing on show yet`. Wo bhi baaki ki tarah fold hota hai. Is text ka look class `empty` deti hai.

**Example.** Name on the plate field me `Meera` likho. Name plates dabao: field nazar se hat jaata hai. Phir dabao: field wapas aata hai aur usme ab bhi `Meera` hai.
