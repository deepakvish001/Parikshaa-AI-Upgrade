**`rooms.js` aur `students.js` ko theek karo.** Hostel office me do desk hain, ek rooms ka aur ek students ka. Dono ko ek doosre ki zarurat hai, aur jab se dono files jodi gayi hain, program ek bhi order lene se pehle ruk jaata hai:

```
ReferenceError: Cannot access 'beds' before initialization
```

**`rooms.js` aur `students.js` theek karo.** Lagbhag khaali `register.js` us cheez ke liye hai jo dono ko chahiye. Tab `node desk.js` apne orders ek ke baad ek leta hai:

```
node desk.js "free A-2" "in Farida A-2" "cot A-2" "in Farida A-2" "out Kabir" "free A-2"
Register opened
A-2: 0 free
A-2 is full
A-2 gets a cot
Farida moves into A-2
Kabir leaves A-2
A-2: 1 free
```

**Rules**

- Read-only `book.js` ka `openRegister()` bada register nikaalta hai aur `Register opened` print karta hai. Ye line ek run me **bilkul ek baar** aati hai, pehle jawab se pehle.
- Dono desk ek hi register par kaam karte hain. Ek desk par joda gaya cot doosre desk par khaali bed hai, aur jo student aata ya jaata hai wo turant gina jaata hai.
- `rooms.js` ab bhi `freeBeds` aur `addCot` deta hai, `students.js` ab bhi `moveIn` aur `moveOut`, jawab wahi jo abhi hain. `No room C-9` aur `No student Asha` bhi.
- `desk.js` pehle `rooms.js` import karta hai. Raat ke desk ka program pehle `students.js` import karta hai. **Dono chalne chahiye.**
