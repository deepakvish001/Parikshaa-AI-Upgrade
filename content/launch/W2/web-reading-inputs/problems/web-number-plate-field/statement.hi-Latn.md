**`script.js` likho** taaki vehicle number field hamesha ek saaf form me rahe, aur line bataye poora hai ya nahi.

Page par `#plate` aur line `#status`.

**Field, har key par**

- Small letters capital.
- Sirf A se Z aur digits. Space, dash aur baaki turant hatein.
- **Beech** me sudhaar ho sake. Cursor naye character ke theek peeche, ant me nahi. Wahan space type ho to hat jaaye, cursor wahin.

**`#status`**

- Khaali: `Type the vehicle number`.
- Theek 2 letters, 2 digits, 1 ya 2 letters, 4 digits: `Complete`, aur `#status` par class `complete` (hara).
- Baaki sab (zyada ho tab bhi): `Not a complete number`, class nahi.

**Example.** `mh 12 b 1234` type: `MH12B1234`, `#status` me `Complete`. `B` ke peeche cursor, `c` type: `MH12BC1234`, cursor `C` ke peeche. (`mh 12 ab 1234` aur `MH-12-AB-1234` bhi saaf hote hain.)
