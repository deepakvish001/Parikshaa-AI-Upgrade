Sarayu hostel ke office computer ki disk lagbhag bhar gayi hai, aur Tenzin jaanna chahte hain ki use kaun sa folder bhar raha hai. **`space.js` me `spaceOf(folder)` likho.** Read-only `office.js` har run me `disk.json` se folder `shared` naye sire se banata hai, tumhare function ko await karta hai, aur print karta hai:

```
node office.js
letters: 38 bytes
bills: 18 bytes
photos: 0 bytes
Together: 56 bytes
```

`spaceOf` `{ name, bytes }` ki list deta hai, har us folder ke liye ek jo seedhe `folder` me hai.

**Rules**

- `bytes` andar ki saari files ka size hai, wo **kitni bhi gehrai** me hon. Jis folder me koi file nahi uska 0 hai.
- **Sirf files ginti me hain.** Disk folder ka bhi ek size rakhti hai; use chhod do.
- Bytes akshar nahi hain: `₹` disk par 3 leta hai.
- Sabse bada folder pehle. Size barabar ho to naam a se z tak.
- Jo file seedhe `folder` me padi hai, jaise `readme.txt`, wo kahin nahi ginti.
- Naam kuch bhi ho sakte hain. Folder ka naam `old.txt` ho sakta hai, aur file ka bas `todo`.
- Ek bhi folder na ho to list khaali hai.

**`node:fs/promises` se**

- `await readdir(path)` un sab ke naam deta hai jo seedhe us folder me hain, files aur folders, aur order ka koi vaada nahi.
- `await stat(path)` unme se ek ke baare me batata hai: `size` bytes me, `isFile()` aur `isDirectory()` (directory folder ka hi doosra naam hai).

`node:fs` ke `Sync` functions bhi utne hi sahi hain.
