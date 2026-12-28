Har parivaar ke card ki apni syaahi aur likhawat hai. Locked `base.css` ke ant me ek office kit sab links, buttons aur quotes ko ek jaisa roop deti hai, aur cards bigad jaate hain. **`style.css` me har `.recipe` card ki chaar cheezein theek karo, baad me jude card ki bhi.**

- **Card ke links** ka rang aas-paas ke shabdon jaisa ho. Underline bani rahe.
- **Card ke buttons** me card ka text colour, font family aur font size ho.
- **`.place` wali line** par uske tirchhe, faile, capital letters wale header ka asar na ho: `font-style`, `letter-spacing` aur `text-transform` CSS ki apni shuruaati value par lautein.
- **Quote `.words`** se kit ke `color`, `font-family`, `background-color`, `border` aur `padding` hat jaayein. Wo upar ke steps jaisa dikhe, bina dabbe ke. Wo block hi rahe, unse `16px` neeche.

Card ke bahar ke links aur buttons kit jaise hi rahein.

**Tumhe kya chahiye.** Teen shabd jo har property value ki jagah leti hai:

- `inherit`: parent ki value lo.
- `initial`: CSS ki shuruaati value lo.
- `unset`: jo properties apne aap parent se child tak behti hain (text ka rang, font), wo `inherit` jaisi; baaki (border, padding, background) `initial` jaisi.

**Example.** Nani ke card me "long soak" link `rgb(122, 30, 22)` ho jaata hai, theek apne vaakya jaisa.
