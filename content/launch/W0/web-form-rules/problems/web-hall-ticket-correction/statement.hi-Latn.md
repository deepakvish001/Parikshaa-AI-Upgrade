Vindhya Open Board ke students apna hall ticket ek web page par theek karte hain. Kuchh values badalni nahi chahiye, par aaj har field khula hai.

**`index.html` me teen fields aur ek group badlo.** Unke labels aur har value ka `name` waise hi rehte hain.

1. **Roll number**: ise koi badal nahi sakta. Students ise phir bhi select aur copy karte hain, aur board ko ye milna chahiye.
2. **Exam session**: abhi sirf `March 2027` ho sakta hai, koi doosra chun ya likh nahi sakta. Page par ye dikhta rahe. Board ko ye ek baar, `session` naam se milna chahiye. `<select>` ki jagah doosra element le sakte ho.
3. **Exam centre**: ye sirf dikhaya jaata hai. Ye switch off hai, aur board ko nahi milna chahiye.
4. **Subjects**: ye poora group band hai, aur iska kuchh nahi jaata. Ise ek hi jagah se band karo, taaki agle saal joda gaya subject bhi band rahe.

Student's name aur Date of birth khule rehte hain.

`style.css` band field ko alag look deta hai. `board.js` form ki bheji har value **What the board received** ke neeche likhta hai.

**Example.** Naya naam `Pooja Kushwah` hai aur form jaata hai. Board ko chaar lines milti hain, kisi bhi order me:

- `roll: 0418273`
- `session: March 2027`
- `student: Pooja Kushwah`
- `born: 2009-08-14`
