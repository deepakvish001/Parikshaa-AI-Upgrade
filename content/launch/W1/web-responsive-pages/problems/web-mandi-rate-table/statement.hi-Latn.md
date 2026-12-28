Kisan Harda mandi ke rate phone par dekhte hain, par table bahut chauda hai: usual price screen ke bahar hai. **`style.css` me phone ke liye har row ko ek chhota card banao.** HTML pakka hai. Usme do tables `.rates` hain jinke columns alag hain, aur dono chalne chahiye.

**`640px` se neeche:**

- Body ki har row ek card hai, table jitni chaudi. Cards ek ke neeche ek hain, beech me `12px`.
- Card me fasal ka naam (row ka `th`) sabse pehle, apni line me.
- Phir har `td` ki apni line hai: left me column ka naam, right me uski value `.value`. Ye naam har `td` ke `data-label` me likha hai: bilkul waisa hi dikhao.
- Header row `thead` dikhti nahi, par screen reader ke liye page me rehti hai. Isliye na `display: none`, na `visibility: hidden`. Wo sirf `1px` by `1px` jagah leti hai, aur jo na aaye wo `overflow: hidden` se kat jaata hai.
- `320px` tak page sideways scroll nahi karta.

**`640px` se aage** normal table hai: upar header row, cells saath-saath, aur value se pehle column ka koi naam nahi. Ye table diya hua hai.

Example: `375px` par pehle card me "Wheat" hai, phir "Variety" aur right me "Sharbati", phir "Came in" aur "1,240 q".
