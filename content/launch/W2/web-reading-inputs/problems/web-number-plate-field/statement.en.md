The guard at the society gate writes down vehicle numbers, and people say them in every way: `mh 12 ab 1234`, `MH-12-AB-1234`. **Write `script.js`** so that the field always holds one tidy form, and a line says whether it is complete.

The page has the text field `#plate` (Vehicle number) and the line `#status`.

**The field, with each key**

- Small letters become capitals.
- Only the letters A to Z and the digits stay. Spaces, dashes and everything else go away at once.
- The guard can correct something **in the middle**. The cursor then stays right behind the new character and does not jump to the end. If a space is typed there, it goes away, and the cursor stays where it was.

**The line `#status`**

- `Type the vehicle number` when the field is empty.
- `Complete` when it holds exactly this: 2 letters, 2 digits, 1 or 2 letters, 4 digits. Then `#status` also has the class `complete`, which makes it green.
- `Not a complete number` in every other case, also when there is too much. The class is gone then.

**Example.** The guard types `mh 12 b 1234`. The field says `MH12B1234`, and `#status` says `Complete`. They put the cursor behind the `B` and type `c`: `MH12BC1234`, and the cursor stands behind the `C`.
