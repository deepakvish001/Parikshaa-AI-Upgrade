**In `index.html`, change the fields Desk code and Vehicle number.** Their labels, `id` and `name` stay. The browser must hold back every value that breaks these rules.

- **Desk code** must be filled in: one capital letter from `A` to `F`, a hyphen, then 3 or 4 digits.
- **Vehicle number** may stay empty. If filled in: 2 capital letters, 2 digits, 1 to 3 capital letters, 4 digits, with one space between the parts.

**Message.** For a wrong value, the browser's own message must also say:

- Desk code: `One letter from A to F, a hyphen, 3 or 4 digits`
- Vehicle number: `Like KA 05 MN 1234, in capital letters with spaces`

**Hint that stays.** Under each of the two fields, write a line that is always seen. A screen reader must read it with its field, and the label must keep only its own words.

- `id="desk-hint"`: `Example: C-1204`
- `id="vehicle-hint"`: `Example: KA 05 MN 1234. Leave it empty if you come on foot.`

**Example.** `C-1204` with `KA 05 MN 1234` is printed. `C1204` and `KA05MN1234` are held back.
