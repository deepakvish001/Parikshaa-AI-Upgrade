**`style.css` me har `.recipe` card ki chaar cheezein theek karo, baad me jude card ki bhi.** Locked `base.css` ke ant me ek kit sab links, buttons aur quotes ko ek jaisa banati hai.

- **Card ke links** aas-paas ke shabdon ke rang me. Underline rahe.
- **Card ke buttons** me card ka text colour, font family aur font size.
- **`.place` line** par tirchhe, faile, capital header ka asar na ho: `font-style`, `letter-spacing`, `text-transform` CSS ki shuruaati value par.
- **`.words` quote** se kit ke `color`, `font-family`, `background-color`, `border`, `padding` hate. Upar ke steps jaisa, bina box. Block hi rahe, `16px` neeche.

Card ke bahar links aur buttons kit jaise.

**Kya chahiye.** Teen values jo har property leti hai:

- `inherit`: parent ki value.
- `initial`: CSS ki shuruaati value.
- `unset`: jo properties parent se child tak behti hain (text rang, font) wo `inherit` jaisi; baaki (border, padding, background) `initial` jaisi.

**Example.** Nani ke card me "long soak" link `rgb(122, 30, 22)` ho jaata hai, apne vaakya jaisa.
