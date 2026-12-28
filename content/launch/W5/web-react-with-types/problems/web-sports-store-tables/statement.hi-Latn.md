School ke sports store me udhaar di hui cheezon ki list hai, aur players ki. Uski table sirf loans ko jaanti hai. **`list-table.tsx` me `ListTable` ko kisi bhi type ki rows ke liye likho.** Baaki files fixed hain.

**Props**

- `caption`, `rows`, aur `rowKey(row)`: text ya number.
- `columns`: har ek me `head` hai, aur ya to `field`, row ki ek asli key, ya `show(row)`, har us cheez ke liye jo page dikha sakta hai. Dono kabhi nahi.
- `onChoose(row)`, optional.
- `empty`: bina rows wali table ki jagah ye text.

**Table**

- Iske bahar wala `div` rakho: 375 px par page sideways scroll nahi karna chahiye.
- Isme `caption` hai. Column ka head `scope="col"` wala `th` hai; row ka pehla cell `scope="row"` wala `th` hai.
- Field me text, number ya `null` hota hai, jo `–` dikhta hai.
- `onChoose` ho to pehle cell ka content ek button me hai jo row de deta hai; na ho to koi button nahi.

**Sorting.** `field` wale column ka head ek button hai. Pehli baar dabane par ascending sort, agli baar ulta. Sirf usi `th` par `aria-sort` hai: `ascending` ya `descending`. Numbers number ki tarah sort hote hain, texts alphabet se, capital ho ya na ho. `null` hamesha last. Barabar rows `rows` wale order me rehti hain.

Row khiske to uske ticks uske saath rehte hain.

`uses.tsx` me kuch uses sahi hone chahiye aur kuch refuse hone chahiye; dono ginte hain. Type error ke saath Submit pass nahi hota, na hi `list-table.tsx` me `any`, `as` ya `@ts-` notes ke saath.

**Example.** `Count` 9 bats ko 10 footballs se pehle rakhta hai. `Average` Tenzin Dorje se shuru hota hai, `0`.
