Cricket club ka kit room ginta hai ki usne kya diya, aur kitne players khade hain. Har ginti `useCount` hook se aati hai jo `use-count.js` me hai, aur wo sahi hai. Par box kholo ya room band karo to page khaali ho jaata hai. **Kit from A to Z** par tick karo to numbers galat items par dikhte hain.

**Component `KitRoom` ko `kit-room.jsx` me theek karo.** Baaki files fixed hain. Texts, labels, ids aur classes waise hi rakho. Usme aur components bhi likh sakte ho.

- **Number apne item ka hai.** Bats ki row kahin bhi ho, usme `2 of 8 out` hi likha hai.
- **Open the next box** naya item sabse upar rakhta hai, jiska kuch bahar nahi. Baaki numbers wahi.
- **Kit from A to Z** rows ko naam se lagata hai. Bina tick wo pehle jaisi hain.
- **Close the room** sirf `The kit room is closed` aur button **Open the room** dikhata hai.
- Raat bhar me saari kit wapas aa jaati hai. Isliye **Open the room** ke baad har item `0` se shuru hota hai. Players ka number aur khule box wahi.

**Example.** Do bats aur ek ball do, phir agla box kholo. Gloves sabse upar hain `0 of 5 out` ke saath, bats `2 of 8 out` hain, balls `1 of 12 out`.
