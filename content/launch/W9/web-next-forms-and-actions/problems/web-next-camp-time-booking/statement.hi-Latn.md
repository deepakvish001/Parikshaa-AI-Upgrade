Log Sunday ke blood donation camp ke liye time book kar sakte hain. `/slots/new` ka form chalta hai, aur `addBooking` booking rakh leta hai. Phir bhi camp ka phone din bhar bajta hai: "Maine Book dabaya, kuch hua hi nahi." Wo form par hi reh jaate hain, aur nayi booking kisi page par nahi dikhti. Saare pages taiyaar hain. Home page aur list ek hi baar bante hain, jab site build hoti hai, aur phir waise ke waise diye jaate hain.

`app/actions.ts` me `book` poora karo. Booking rakhne ke baad:

- browser list par jaaye, `/slots` par, koi page naye sire se load kiye bina;
- wahan list ki aakhri line nayi booking ho;
- home page `/` ka number bhi sahi ho, is insaan ke liye bhi aur baaki sab ke liye bhi.

Naam khaali ho ya sirf spaces ho, to kuch nahi rakha jaata aur insaan form par hi rehta hai. Ye hissa pehle se likha hai.

**Example.** List me `10:00 Harpreet Gill` aur `10:30 Sunita Pawar` hain, aur home page par `Booked so far: 2` hai. `Imran Qureshi` `11:00` book karta hai. Ab address `/slots` hai, list `11:00 Imran Qureshi` par khatam hoti hai, aur home page par `Booked so far: 3` hai.
