Kavya sui uthane se pehle apni phulkari shawl screen par banati hai. **`shawl.jsx` me component `Shawl` ko chalao.** Baaki files fixed hain. Saare buttons ke naam aur id `line` waise hi rakho.

- **Colours.** Ek par `aria-pressed="true"` hota hai, shuru me `red` par. Colour chunna koi step nahi hai.
- **Squares.** Click se square ko chuna hua colour milta hai. Uska naam `Row 2, column 3, empty` se `Row 2, column 3, red` ho jaata hai.
- **Clear all** poora kapda ek step me khaali karta hai.
- **Undo** ek step peeche jaata hai, **Redo** ek aage. Karne ko kuch na ho to button disabled hota hai. Naya step Redo ko khaali kar deta hai.
- Jisse koi square na badle wo step nahi hai: square jisme wahi colour pehle se hai, ya khaali kapde par Clear all. Redo tab waisa hi rehta hai.
- `#line` kehta hai `The cloth is empty`, `1 square stitched`, `5 squares stitched`.

**Keyboard**

- Tab sirf ek square par jaata hai: jis par aakhri click hua ya jahan arrow se pahunche, shuru me row 1, column 1.
- Arrow keys focus ko ek square khiskati hain, kinaare se bahar kabhi nahi.
- Jab Undo ya Redo par click ke baad wahi button disabled ho jaaye, to focus us square par jaata hai jahan Tab pahunchta.

**Example.** Row 1, column 1 aur row 1, column 2 par tanka lagao: `2 squares stitched`. Undo: `1 square stitched`. Phir Undo: `The cloth is empty`.
