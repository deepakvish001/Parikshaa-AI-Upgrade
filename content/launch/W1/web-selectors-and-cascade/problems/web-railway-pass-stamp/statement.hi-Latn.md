Ek parivaar apne train passes ek page par rakhta hai. `style.css` me teen rules likhe hain, par har baar koi doosra rule jeet jaata hai aur page galat dikhta hai. **`style.css` ko aise theek karo ki ye teen rules jeetein.** `base.css` locked hai, par tum use padh sakte ho.

Browser jeetne wala aise chunta hai:

- Dono selectors me ids gino. Zyada ids wala jeetta hai.
- Barabar hon to classes gino. Wo bhi barabar hon to tags gino.
- Teenon barabar hon to baad me aane wala rule jeetta hai. `style.css` `base.css` ke baad link hai.

Ant me ye sab sach hona chahiye:

1. `expired` class wali stamp ka `color: rgb(176, 26, 40)` hai. Baaki saari stamps hari rehti hain.
2. `first` class wale tag ka `background-color: rgb(246, 196, 69)` aur `color: rgb(61, 42, 0)` hai. Baaki saare tags neele rehte hain, safed shabdon ke saath.
3. `.note` ke `em` shabdon ka `color: rgb(140, 30, 20)` hai. Page ke upar wala `em` peela rehta hai.

Tum selectors badal sakte ho aur rules ki jagah bhi, par `!important` mat likho. Rules tab bhi chalne chahiye jab "Renew pass" `expired` class hataata hai, aur jab "Show old passes" aur passes jodta hai. Example: pass 4502 ki stamp laal aur tag sunehra hai; "Renew pass 4502" ke baad uski stamp hari hai.
