**`style.css` aise theek karo ki uske teen rules jeeten.** Abhi har ek ko koi doosra rule hara deta hai. `base.css` locked hai, par padh sakte ho.

Browser jeetne wala aise chunta hai:

- Dono selectors me ids gino. Zyada ids jeete.
- Barabar hon to classes. Wo bhi barabar to tags.
- Teeno barabar to baad wala rule. `style.css` `base.css` ke baad link hai.

Ant me ye sach ho:

1. `expired` class wali stamp ka `color: rgb(176, 26, 40)`. Baaki stamps hari.
2. `first` class wale tag ka `background-color: rgb(246, 196, 69)` aur `color: rgb(61, 42, 0)`. Baaki tags neele, safed shabd.
3. `.note` ke `em` shabdon ka `color: rgb(140, 30, 20)`. Page ke upar ka `em` peela.

Selectors badal sakte ho aur rules khiska sakte ho, par `!important` nahi. Rules tab bhi chalen jab "Renew pass" `expired` hataaye, aur "Show old passes" aur jode. Example: pass 4502 ki stamp laal aur tag sunehra; "Renew pass 4502" ke baad stamp hari.
