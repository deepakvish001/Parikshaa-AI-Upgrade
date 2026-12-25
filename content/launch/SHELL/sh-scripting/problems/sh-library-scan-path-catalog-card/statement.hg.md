Ek college library purani kitaabein scan karti hai. Har scan ki pehchaan bas uska path hai, jaise `history/old.pages/indus_valley.v2.pdf`, aur kabhi kabhi author ka naam.

**Function `card` likho.** Use path `$1` mein aur author `$2` mein milta hai, aur wo ek line `folder|title|type|author|length` print karta hai.

- `folder`: path ka pehla folder, ya `-` agar path mein koi `/` nahi hai.
- `title`: file name (aakhri `/` ke baad wala hissa) bina aakhri extension ke, har `_` ko space banakar.
- `type`: file name ke aakhri dot ke baad ka text, ya `none` agar file name mein dot nahi hai.
- `author`: `$2`, ya `Unknown` agar wo khaali hai.
- `length`: `title` mein characters ki ginti.

Input padhne aur `card` call karne wala loop likha hua hai.
