At the Sunday stall you write how many plates you want of each dish. Now each row keeps its number to itself, so nothing can be added up. **Change `stall.tsx` and `dish-row.tsx`** so that the stall knows the whole order. The other files are fixed. Keep the labels, the classes and the id `total`.

- **The order of the rows.** Dishes with plates come first, the others after them. Inside both groups the dishes stand as in `menu`. This happens as you type.
- **The field stays yours.** While you type a number like `12`, the row moves up and the focus stays in the same dish's field.
- A row with plates has the class `wanted` too.
- **The field takes digits only.** Other characters are ignored. `0` is the same as empty: the field is then empty.
- `#total` says `Nothing ordered yet`, or the plates and the price: `1 plate, ₹20`, `5 plates, ₹160`.
- **Clear the order** empties every field.

Submit does not pass with a type error.

**Example.** Write `2` for Vada pav: it stands above Poha, and the line says `2 plates, ₹40`. Then write `3` for Idli: Idli, Vada pav, Poha, Dhokla, and `5 plates, ₹160`.
