**`book-stall.jsx` me component `BookStall` ko poora karo**: ek list poori shelf dikhati hai, doosri ek daam tak ki books, sasti pehle. Abhi doosri me bas wahi shelf hai. Baaki files fixed hain. Use do props milte hain: `books`, ek array usi order me jisme books aayi, aur `limit`, ek number.

- **On the shelf** (id `shelf` wali list) har book usi order me dikhati hai jisme wo aayi. Ye kabhi nahi badalta, koi kuch bhi dabaye.
- **Cheapest first** (id `cheap` wali list) sirf wo books dikhati hai jinka daam `limit` ya usse kam hai, sabse sasti upar. Barabar daam wali books shelf ke order me rehti hain.
- Dono lists me line aisi hai: `Godan, ₹90`. Daam bold ho sakta hai.
- Koi book na mile to list `cheap` ki jagah text `No book at this price` dikhao.

Limit wali heading pehle se hai. Buttons bhi taiyaar hain: wo `limit` badalte hain, ya `books` ke end me naya bundle rakhte hain.

**Example.** ₹150 tak list `cheap` `Hindi Vyakaran, ₹60` se shuru hoti hai, phir `Godan, ₹90`, phir `Gitanjali, ₹90`. Shelf ab bhi `Physics Part 1, ₹140` se shuru hoti hai.
