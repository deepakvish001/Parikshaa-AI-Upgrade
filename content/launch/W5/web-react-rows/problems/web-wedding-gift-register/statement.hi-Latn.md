Kavya aur Rohan ki shaadi me ek cousin har gift register me likhta hai. Sabse naya gift upar aata hai. Har gift ke paas "thanked" ka ek tick hai aur kuch words likhne ka field. Abhi sirf pehla gift dikhta hai.

**`gift-register.jsx` me component `GiftRegister` likho.** Baaki files fixed hain. Use prop `gifts` milta hai, ek array jiska order pehle se sahi hai. Ek gift aisa hota hai: `{ id: 101, guest: "Sharma family", what: "Silver coin" }`.

- `ol` ke andar har gift ka ek `GiftRow` dikhao, array ke hi order me. `GiftRow` khud ek `li` hai.
- Id `count` wali line batati hai ki kitne hain: `Gifts written: 3`.
- Tick aur words **apne hi gift ke saath rehte hain**, jab **Next gift** upar naya gift rakhe tab bhi, aur jab **Turn the list** order ulta kare tab bhi. Naya gift bina tick aur bina words ke shuru hota hai.
- Ek guest kai gifts la sakta hai, wahi cheez do baar bhi. Sirf number `id` kabhi do baar nahi diya jaata.

**Example.** Gift 103 ke liye `Lovely colour` likho aur **Next gift** dabao. Ab gift 104 khaali field ke saath upar hai, aur uske neeche gift 103 ke paas `Lovely colour` abhi bhi hai.
