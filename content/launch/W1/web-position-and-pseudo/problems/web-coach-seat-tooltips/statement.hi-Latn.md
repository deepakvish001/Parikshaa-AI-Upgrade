Ek booking page coach B4 dikhata hai. Har berth ek button `.seat` hai, jiski jaankari `data-tip` me hai. **`style.css` me uska tooltip banao.** HTML pakka hai: har `.row` seats ki ek list hai.

**Box** hai `.seat::after`

- Wo `data-tip` ka text dikhata hai, `#14213d` par safed me.
- Wo padding milakar `160px` chauda hai, aur seat se `10px` upar khatam hota hai. Seat `48px` oonchi hai, isliye uska `bottom` `58px` hai.
- Wo apni seat ke beech me hai. Par har row me **pehle** box par `left: 0` hai aur **aakhri** par `right: 0`, bina kisi shift ke: koi box 320 px ki screen se bahar nahi jaata.

**Arrow** hai `.seat::before`

- Neeche dekhta triangle, `clip-path` se kata hua: `16px` chauda, `8px` ooncha, wo bhi `#14213d`.
- Uski nok seat se `2px` upar hai (`bottom` `50px` hai). Wo har seat ke beech me hai, pehli aur aakhri ke bhi.

**Kab dikhte hain**

- Aam haalat me dono par `opacity: 0` hai. Seat par mouse ya keyboard ka focus ho to dono par `1`.
- Wo `0.15s` me fade hote hain, par un users ke liye nahi jo kam motion maangte hain (`prefers-reduced-motion`).
- Wo click nahi lete: khule tooltip ke neeche ki seat bhi chalti hai.

Example: 320 px par, Tab se seat 6 par jao to "Upper berth, free" dikhta hai. Wo seat ke right kinare par khatam hota hai, aur arrow 6 ki taraf dekhta hai.
