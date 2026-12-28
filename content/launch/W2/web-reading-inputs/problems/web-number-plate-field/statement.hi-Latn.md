Society ke gate par guard gaadi ke number likhta hai, aur log unhe har tarah se bolte hain: `mh 12 ab 1234`, `MH-12-AB-1234`. **`script.js` likho** taaki field me hamesha ek hi saaf roop rahe, aur ek line bataye ki wo poora hai ya nahi.

Page par text field `#plate` (Vehicle number) hai aur line `#status`.

**Field, har key ke saath**

- Chhote letters capital ban jaate hain.
- Sirf A se Z tak ke letters aur digits rehte hain. Space, dash aur baaki sab turant hat jaata hai.
- Guard **beech me** kuch sudhaar sakta hai. Cursor naye character ke theek peeche rehta hai, ant me nahi koodta. Wahan space type kare to wo hat jaata hai, aur cursor apni jagah par rehta hai.

**Line `#status`**

- `Type the vehicle number` jab field khaali ho.
- `Complete` jab usme theek ye ho: 2 letters, 2 digits, 1 ya 2 letters, 4 digits. Tab `#status` par class `complete` bhi hoti hai, jo use hara karti hai.
- `Not a complete number` baaki har haalat me, zyada likha ho tab bhi. Tab class nahi rehti.

**Example.** Wo `mh 12 b 1234` type karta hai. Field me `MH12B1234` hai, aur `#status` kehta hai `Complete`. Wo cursor `B` ke peeche rakh kar `c` type karta hai: `MH12BC1234`, aur cursor `C` ke peeche hai.
