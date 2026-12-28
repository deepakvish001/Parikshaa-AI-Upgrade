Exam plan me wahi date baar-baar likhi hai, aur `Reading day` ek hi row me teen baar. Students galat line padh lete hain. **`index.html` me `<tbody>` ko aise badlo ki har baat ek hi cell me ho, aur cell utna bada ho jitni zaroorat hai.** Chaar column chaar hi rehte hain; head aur styles taiyaar hain.

Niyam:

- `Mon 9 March` ek cell hai jo apne do sessions ko dhakta hai. `Tue 10 March` ek cell hai jo apne teen sessions ko dhakta hai. Unke neeche ki rows date dobara nahi likhti, khaali cell ke roop me bhi nahi.
- `Wed 11 March` ki ek hi row hai: date, phir **ek** cell `Reading day` jo session aur dono halls ko dhakta hai.
- Tuesday ki dopahar me **ek** cell `No exam` `Hall 1` aur `Hall 2` ko dhakta hai.
- Teenon dates aur paanchon sessions (`Morning`, `Afternoon`, `Evening`) header cells hain, `<th>`, `scope="row"` ke saath. Kai rows dhakne wali date par bhi yahi niyam hai.
- Baaki saare cells `<td>` hi rehte hain, usi order me jisme abhi hain. Koi cell khaali nahi hai, aur har row theek wahin khatam hoti hai jahan `Hall 2` khatam hota hai.

Example: Tuesday ki aakhri row me file ke andar sirf `Evening`, `Music` aur `Drawing` hain. Page par wo `Session`, `Hall 1` aur `Hall 2` ke neeche khade hain, aur date ab bhi unke paas dikhti hai.
