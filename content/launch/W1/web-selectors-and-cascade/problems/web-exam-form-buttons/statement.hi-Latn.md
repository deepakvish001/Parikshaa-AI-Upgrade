Library ke practice paper ki theme nayi hai, par `style.css` me paste ki purani kit ke bhaari selectors buttons ko purana hi rakhte hain. **Sirf `style.css` me kaam karo: theme ko kit se jitao, aur button ki teen states jodo.**

**Kaun jeetega,** sabse kamzor pehle: kit, phir `base.css`, phir `theme.css`, phir tumhari states. Jo sirf kit deti hai, jaise capital letters, wo dikhe. "Evening colours" bhi chale.

| Button ki state | Roop |
|---|---|
| `aria-pressed="true"` | background `rgb(107, 33, 168)`, color `rgb(255, 255, 255)` |
| Disabled, pressed ho tab bhi | background `rgb(226, 226, 220)`, color `rgb(82, 82, 78)`, `cursor: not-allowed` |
| Keyboard se pahunche | outline `3px solid rgb(214, 84, 0)`, `outline-offset: 2px` |

Mouse click par outline nahi dikhti.

**Niyam.** Kit ke rules na badlo, na hatao; unke aas-paas likho. `!important` nahi.

**Tumhe kya chahiye.** `@layer a { … }` rules ko `a` naam ki layer me rakhta hai. Baad wali layer pehle wali se jeetti hai, selectors kitne bhi bhaari hon. Bina layer wala rule har layer se jeetta hai. Layers ka kram wahi jisme naam pehli baar mile; `@layer a, b;` sirf naam batata hai. `style.css` sabse pehle link hai; `base.css` aur `theme.css` me `base` aur `theme` layers pehle se hain.

**Example.** Din me "Save and next" ka background `rgb(14, 94, 84)`.
