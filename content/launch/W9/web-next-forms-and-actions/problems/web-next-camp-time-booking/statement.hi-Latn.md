**`app/actions.ts` me `book` poora karo** taaki blood donation camp ki booking save hone ke baad dikhe. `/slots/new` ka form chalta hai aur `addBooking` booking rakhta hai, par log form par hi rehte hain aur kisi page par nayi booking nahi dikhti. Saare pages taiyaar hain; home page aur list site build hote waqt ek baar bante hain.

`app/actions.ts` me `book` poora karo. Booking rakhne ke baad:

- browser list par jaaye, `/slots` par, koi page naye sire se load kiye bina;
- wahan list ki aakhri line nayi booking ho;
- home page `/` ka number bhi sahi ho, is insaan ke liye bhi aur baaki sab ke liye bhi.

Naam khaali ho ya sirf spaces ho, to kuch nahi rakha jaata aur insaan form par hi rehta hai. Ye hissa pehle se likha hai.

**Example.** List me `10:00 Harpreet Gill` aur `10:30 Sunita Pawar` hain, aur home page par `Booked so far: 2` hai. `Imran Qureshi` `11:00` book karta hai. Ab address `/slots` hai, list `11:00 Imran Qureshi` par khatam hoti hai, aur home page par `Booked so far: 3` hai.
