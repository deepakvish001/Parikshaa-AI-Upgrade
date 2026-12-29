**`style.css` me phone par har row ko ek chhota card banao.** HTML pakka hai, alag columns wali do tables `.rates`; dono chalein.

**`640px` se kam:**

- Body ki har row table jitni chaudi card, ek ke neeche ek, `12px` door.
- Card me pehle fasal ka naam (row ka `th`), apni line me.
- Phir har `td` ki apni line: left me column ka naam, right me value `.value`. Naam har `td` ke `data-label` me hai: bilkul waisa dikhao.
- Header row `thead` dikhe nahi, par screen reader ke liye page me rahe. To na `display: none`, na `visibility: hidden`. Wo sirf `1px` x `1px` le, baaki `overflow: hidden` se kate.
- `320px` tak sideways scroll nahi.

**`640px` se** normal table: upar header row, cells saath, value se pehle column naam nahi. Ye table diya hai.

Example: `375px` par pehle card me "Wheat", phir "Variety" aur right me "Sharbati", phir "Came in" aur "1,240 q".
