Asha aaji jab bhi phone par bhajan book kholti hain, akshar phir bahut chhote hote hain aur page chamakta hai. **`song-book.jsx` me aisa karo ki nayi book waise hi khule jaise pichhli chhodi gayi thi.** Baaki files fixed hain. Labels, classes aur id `song` waise hi rakho.

Buttons aur tick chalte hain: `#song` par class `small`, `normal` ya `large` hoti hai, aur **Night page** tick ho to `night` bhi.

- Dono choices ko badalte hi `localStorage` me rakho. Size `book-size` ke naam se `small`, `normal` ya `large`; night page `book-night` ke naam se `true` ya `false`.
- Nayi book rakha hua size aur rakha hua page dikhati hai. Jo tick hataya gaya tha wo hata hi rehta hai.
- Abhi tak kuch rakha na ho to size Normal hai aur night page band.
- `book-size` me koi aur word ho to size Normal hai.

Aazmane ke liye **Close the book and open it again** component ko hata kar wahan naya rakhta hai. **Come from an old version of the book** pehle size me `huge` likhta hai aur `book-night` hata deta hai.

**Example.** **Large** dabao aur **Night page** tick karo. Book band karke phir kholo: Large ab bhi daba hai, Night page ab bhi tick hai, aur `#song` par `large` aur `night` hain.
