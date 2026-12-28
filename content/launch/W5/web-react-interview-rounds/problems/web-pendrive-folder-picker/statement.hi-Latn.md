School office 64 MB ki pen drive bharta hai. **`picker.tsx` aur `tree.ts` me folder picker likho.** Baaki sab fixed hai: folders `office.ts` me, row ke andar ka hissa `row-face.tsx` me.

**Tree**

- Dikhne wala har folder aur file ek `role="treeitem"` hai, jisme item ki `id`, uska naam `aria-label` me, `aria-level` (sabse bahar 1), `aria-checked`, aur folder par `aria-expanded` hai. Shuru me saare folders band hain; band folder ke andar ki cheezein page par nahi hoti.
- Folder ka note uske neeche ki saari files ka size hai, chahe kitni bhi gehraai par hon: `23 MB`. Saari ticked hon to `true`, ek bhi nahi to `false`, warna `mixed`. Khaali folder `empty` kehta hai aur `false` hi rehta hai.
- Space, ya row par click, file ko tick karta hai ya tick hataata hai. Folder par ye uske neeche ki saari files tick karta hai, ya saari ticked hon to sabke tick hataata hai.

| Key | Kya karti hai |
|---|---|
| ArrowDown, ArrowUp | agli, pichhli row |
| ArrowRight | band folder kholta hai; khule folder me, uske pehle item par |
| ArrowLeft | khula folder band karta hai; warna bahar wale folder par |
| Home, End | pehli, aakhri row |
| Enter, ya arrow par click | folder kholta ya band karta hai |

Focus item par hi hota hai. Ek item ka `tabindex="0"` hai, baaki ka `-1`: wo jis par aakhri baar focus tha ya, agar wo dikh nahi raha, to pehli row.

**Find a file**

- Sirf wo files dikhti hain jinke naam me text hai, chhote-bade letters aur bahar ke spaces ka fark nahi, aur unke upar ke folders, sab khule. Wo band nahi ho sakte, isliye ArrowLeft upar jaata hai. Kuch na mile: `#none` kehta hai `No such file`.
- Ab folder par tick ka matlab sirf uske neeche dikhne wali files hai. Uska size aur mark ab bhi uski saari files ka hai.
- Field phir khaali ho to folders pehle ki tarah khule ya band hote hain.

**Pen drive**

- `#chosen` kehta hai `Chosen: 1 file, 4 MB of 64 MB`, ya `3 files`. 64 MB se upar `#over` kehta hai `10 MB too much`; warna wo hota hi nahi.
- Copy 64 MB se upar aur kuch na chuna ho tab disabled hai. Wo chuni hui files `drive.ts` ke `copyToDrive` ko deta hai, tree ke order me.

Type error ke saath Submit pass nahi hota.

**Example.** `maths` find karo, Exams ko tick karo: `Chosen: 2 files, 9 MB of 64 MB`, aur Exams `mixed` hai.
