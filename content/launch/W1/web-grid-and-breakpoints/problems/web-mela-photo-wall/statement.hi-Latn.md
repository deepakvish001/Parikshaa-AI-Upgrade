Class 8 ne Rampur mele me photos kheenche. Do walls hain: Saturday ki aur Sunday ki. **`style.css` me dono walls (`.wall`) ka layout likho.** HTML pakka hai. Photo ek `li.photo` hai; kuch par `wide`, `tall` ya `big` bhi hai.

- `640px` se kam par wall me 2 columns hain. `640px` se upar 4. Columns barabar chaude hain aur wall ko bhar dete hain.
- Har row `180px` oonchi hai, wall ko jitni bhi rows chahiye hon. Photos ke beech `16px` jagah hai, side me bhi aur neeche bhi.

| Class | Columns | Rows |
|---|---|---|
| koi nahi | 1 | 1 |
| `wide` | 2 | 1 |
| `tall` | 1 | 2 |
| `big` | 2 | 2 |

**Wall me koi khaali jagah nahi bachni chahiye.** Photos ko HTML ke order me lo. Har photo us pehli khaali jagah par jaati hai jahan wo aa jaaye, top left se row by row dekhte hue. Yaani baad wali photo pehle wali se upar jaakar chhooti hui jagah bhar sakti hai.

Example: laptop par Saturday ki chauthi photo, bangle stall, top right kone me hai. Us wall me theek 4 bhari hui rows hain, isliye wo `768px` oonchi hai. Phone par usme 8 bhari hui rows hain.

Page kabhi sideways scroll nahi karta, 320 px aur usse upar.
