Kavya apni Diwali ki rangoli pehle screen par banati hai. **`rangoli.jsx` me component `Rangoli` ko chalao.** Baaki files fixed hain. Saare buttons ke naam aur id `line` waise hi rakho.

- **Colours.** Ek par `aria-pressed="true"` hota hai, shuru me `red` par. Colour chunna koi step nahi hai.
- **Dots.** Click se dot ko chuna hua colour milta hai. Uska naam `Row 2, column 3, empty` se `Row 2, column 3, red` ho jaata hai.
- **Clear all** poora floor ek step me khaali karta hai.
- **Undo** ek step peeche jaata hai, **Redo** ek aage. Karne ko kuch na ho to button disabled hota hai. Naya step Redo ko khaali kar deta hai.
- Jisse koi dot na badle wo step nahi hai: dot jisme wahi colour pehle se hai, ya khaali floor par Clear all. Redo tab waisa hi rehta hai.
- `#line` kehta hai `The floor is empty`, `1 dot coloured`, `5 dots coloured`.

**Keyboard**

- Tab sirf ek dot par jaata hai: jis par aakhri click hua ya jahan arrow se pahunche, shuru me row 1, column 1.
- Arrow keys focus ko ek dot khiskati hain, kinaare se bahar kabhi nahi.
- Jab Undo ya Redo par click ke baad wahi button disabled ho jaaye, to focus us dot par jaata hai jahan Tab pahunchta.

**Example.** Row 1, column 1 aur row 1, column 2 me colour bharo: `2 dots coloured`. Undo: `1 dot coloured`. Phir Undo: `The floor is empty`.
