Dost ek doosre ko fest programme ka link bhejte hain, aur sab day 1 par pahunchte hain. **`script.js` likho** taaki address yaad rakhe ki kaunsa din aur kaunsa stage khula hai.

Read-only `showProgramme(day, stage)` programme banata hai, jaise `showProgramme("2", "lawn")`. Din `1`, `2`, `3` hain, stages `lawn`, `hall`, `steps`.

- **Buttons** (`data-day`, `data-stage`) sirf apna hissa badalte hain aur doosra rakhte hain. Phir hash poora likha jaata hai, day pehle: `#day=2&stage=hall`. Har badlaav history me ek step jodta hai.
- **Jo pehle se dikh raha hai use dabane par** kuch nahi badalta aur koi step nahi judta, pehli visit par bhi.
- **Jab bhi hash badle**, button, link, Back ya Forward se, programme wahi dikhta hai jo hash me hai.
- **Page hash ke saath khule** to wahi programme dikhta hai. Dono hisse kisi bhi kram me aa sakte hain. Day na ho ya anjaan ho to `1`, stage na ho ya anjaan ho to `lawn`; doosra hissa bana rehta hai. Page khulne se address nahi badalta.

Upar ki bar read-only hai: wo hash dikhati hai, aur uske buttons peeche aur aage jaate hain.

**Example.** Day 2 dabao, phir Hall: hash hai `#day=2&stage=hall`. Back day 2 lawn par dikhata hai, phir Back day 1 lawn par, bina hash ke.
