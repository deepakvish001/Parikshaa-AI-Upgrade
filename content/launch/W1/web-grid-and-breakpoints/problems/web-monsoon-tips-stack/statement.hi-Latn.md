Tez baarish se pehle kisaan khet me ye page kholte hain. Chaar buttons se tip chunte hain. **`style.css` me ek baar me ek hi tip dikhao, aur uske neeche kuch bhi na hile.** HTML pakka hai, aur JavaScript nahi hai.

Har radio button `.pick` apne label `.choice` se theek pehle hai. Radio `#pick-seeds` ki tip `#tip-seeds` hai; `drains`, `lightning` aur `cattle` me bhi yahi pattern hai.

- **Sirf checked radio ki tip dikhti hai.** Baaki teen ke link par na click ho sakta hai, na Tab se pahunch sakte hain.
- **Chaaron tips ek hi jagah par hain** aur har ek `.tips` ko bharti hai. `.tips` utni oonchi hai jitni sabse lambi tip ko chahiye, 320 px se upar har width par, chhoti tip dikhte waqt bhi. Isliye neeche `.help` kabhi nahi hilta.
- **`.stamp`** tip ke upar, `.tips` ke top right kone me hai, aur bas apne text jitna bada hai. Wo hamesha dikhta hai.
- **Checked radio ke label** ka background `#f4c95d` aur text ka colour `#10272e` hai.
- **Jab keyboard focus kisi radio par ho**, uske label par outline hai: `3px`, solid, `#ffffff`.

Example: page Seeds ke saath khulta hai. Lightning par click karne se lightning wali tip dikhti hai, uska label peela hota hai, aur neeche ki helpline wahin rehti hai.
