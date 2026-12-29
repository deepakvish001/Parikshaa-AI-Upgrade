**Write `script.js`** so that the vehicle number field always holds one tidy form, and a line says whether it is complete.

The page has `#plate` and the line `#status`.

**The field, with each key**

- Small letters become capitals.
- Only A to Z and digits stay. Spaces, dashes and everything else go at once.
- Something can be corrected **in the middle**. The cursor then stays right behind the new character, not at the end. A space typed there goes away, and the cursor stays.

**The line `#status`**

- `Type the vehicle number` when the field is empty.
- `Complete` when it holds exactly: 2 letters, 2 digits, 1 or 2 letters, 4 digits. Then `#status` also has class `complete`, which makes it green.
- `Not a complete number` in every other case, also when there is too much. The class is gone then.

**Example.** `mh 12 b 1234` is typed. The field says `MH12B1234`, and `#status` says `Complete`. With the cursor behind the `B`, typing `c` gives `MH12BC1234`, and the cursor stands behind the `C`. (`mh 12 ab 1234` and `MH-12-AB-1234` become tidy too.)
