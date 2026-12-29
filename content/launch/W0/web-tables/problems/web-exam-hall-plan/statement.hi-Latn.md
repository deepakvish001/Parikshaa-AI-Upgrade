**`index.html` me `<tbody>` aise badlo ki har baat ek hi cell me ho, jitna bada chahiye utna.** Abhi date baar baar hai aur `Reading day` ek row me teen baar. Chaar columns chaar hi rahen; head aur styles tayyar hain.

Niyam:

- `Mon 9 March` ek cell hai jo apne do sessions dhakta hai. `Tue 10 March` ek cell jo teen sessions dhakta hai. Neeche ki rows date dobara nahi likhtin, khaali cell bhi nahi.
- `Wed 11 March` ki ek row: date, phir **ek** cell `Reading day` jo session aur dono halls dhakta hai.
- Tuesday dopahar me **ek** cell `No exam` `Hall 1` aur `Hall 2` dhakta hai.
- Teeno dates aur paanch sessions (`Morning`, `Afternoon`, `Evening`) `<th>` hain, `scope="row"` ke saath, kai rows wali date bhi.
- Baaki cells `<td>` hi, abhi wale order me. Koi cell khaali nahi, aur har row wahin khatam ho jahan `Hall 2` khatam hota hai.

Example: Tuesday ki aakhri row me sirf `Evening`, `Music` aur `Drawing` hain. Page par wo `Session`, `Hall 1` aur `Hall 2` ke neeche dikhte hain, aur date paas me.
