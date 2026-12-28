Nadipur Gazette ke front page par reader ek reading size chun sakta hai, par koi text uske saath nahi badalta. Picker aur texts ke beech ke components fixed hain: wo aage kuch nahi dete. **`reading.tsx`, `size-picker.tsx` aur `print-text.tsx` badlo** taaki choice har text tak pahunche. `Reading` pehle se poore page ke bahar lipta hai, `main.tsx` dekho.

- **Har text** jo `PrintText` dikhata hai, chahe article ho, caption ho ya quote, classes `print` aur apna kind rakhta hai. Uspar chune hue size ki class bhi hoti hai: `size-small`, `size-normal` ya `size-large`. Shuru me `size-normal` hai.
- **Open lines** on ho to har text par class `open-lines` bhi hoti hai. Shuru me ye off hai.
- **Ek choice doosri ko nahi chhedti.** Naya size Open lines ko off nahi karta.
- **Pickers do hain**, page ke upar aur neeche. Dono chalte hain, aur dono hamesha ek hi choice dikhate hain.
- Jo text baad me aata hai, **Read on** ke baad, uska size turant chuna hua hi hota hai.

Labels `Small`, `Normal`, `Large` (radio buttons) aur `Open lines` (ek checkbox) waise hi rakho.

**Example.** Upar Large chuno: saare 7 texts par class `size-large` hai, aur neeche wala picker bhi Large dikhata hai.
