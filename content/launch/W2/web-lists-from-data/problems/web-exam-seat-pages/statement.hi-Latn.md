47 students ek hi kaagaz par apni seat dhoondh rahe hain. **`script.js` likho** taaki list das-das ke pages me aaye. Students `data.js` ke `STUDENTS` me hain, apni seat ke order me (file fixed hai).

**Rows.** Table ki body `#seats` me page ke har student ka ek `<tr>` hai, teen `<td>` ke saath: seat, naam, branch.

**Buttons.** `Next` (`#next`) aur `Previous` (`#previous`) ek page aage aur ek page peeche jaate hain. Pehle page par `Previous` `disabled` hai, aakhri page par `Next`.

**Range.** `#range` batata hai kaun se students dikh rahe hain: `Showing 11 to 20 of 47`. Chhota aakhri page aakhri student par khatam hota hai: `Showing 41 to 47 of 47`.

**Branch.** `Branch` select (`#branch`) sirf ek branch ke students chhodta hai; `All branches` (value `all`) sabko dikhata hai. Tab pages aur range me sirf yahi gine jaate hain. Har choice phir se page 1 se shuru hoti hai.

- Koi page khaali nahi hota: theek 10 students wali branch ka ek hi page hai.
- Branch me koi student na ho to koi row nahi hai, `#range` kehta hai `No student in this branch` aur dono buttons `disabled` hain.

**Example.** Page 3 par koi `Mechanical` chunta hai, jisme 11 students hain. Tab `Showing 1 to 10 of 11` dikhta hai. `Next` ke baad ek row aur `Showing 11 to 11 of 11` dikhta hai.
