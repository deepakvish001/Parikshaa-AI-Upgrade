**`style.css` me coach B4 ki har berth ka tooltip banao.** HTML pakka hai: har `.row` seats ki list, aur har `.seat` button ki jaankari `data-tip` me.

**Box** `.seat::after` hai

- `data-tip` ka text, `#14213d` par safed.
- Padding milakar `160px` chauda, seat se `10px` upar khatam. Seat `48px` oonchi, to `bottom` `58px`.
- Apni seat ke beech me. Par har row me **pehle** box par `left: 0` aur **aakhri** par `right: 0`, bina shift ke, taaki 320 px screen se bahar na jaaye.

**Arrow** `.seat::before` hai

- Neeche dekhta triangle, `clip-path` se: `16px` chauda, `8px` ooncha, `#14213d`.
- Nok seat se `2px` upar (`bottom` `50px`). Har seat ke beech me, pehli aur aakhri ke bhi.

**Kab dikhen**

- Aam taur par dono `opacity: 0`. Seat par mouse ya keyboard focus ho to `1`.
- `0.15s` me fade, par kam motion maangne walon ke liye nahi (`prefers-reduced-motion`).
- Click nahi lete: khule tooltip ke neeche ki seat bhi chale.

Example: 320 px par Tab se seat 6 par "Upper berth, free" dikhta hai. Wo seat ke right kinare par khatam, aur arrow 6 ki taraf.
