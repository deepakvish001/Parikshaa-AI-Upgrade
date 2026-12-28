Kabir apna tiffin box train me bhool gaya aur khoya saamaan desk ko likh raha hai. Abhi chat ek lamba page hai, isliye likhne ke liye poora neeche scroll karna padta hai. **`style.css` me messages ki list ko screen ki bachi hui jagah do, aur bubbles ko sabse zyada width do.** Baaki files pakki hain.

- Header `64px` ooncha hai aur writing bar `72px`; dono heights di hui hain.
- `.messages` theek utni oonchi hai jitni screen bachti hai, har screen par aur chahe jitne messages ho. Page khud scroll nahi hota.
- Messages `.messages` ke andar upar-neeche scroll hote hain.
- Screen ki height `dvh` me gino. Ye unit phone ke address bar ke aane-jaane ke saath chalti hai. Purane browsers ke liye usse pehle `vh` wali ek line likhna achha hai.
- Lamba `.bubble` apni row me theek `48px` khaali chhodta hai, phone par bhi aur laptop par bhi. Row matlab `.messages` ke andar ki jagah. Chhota message apne shabdon jitna hi chhota rehta hai.

Example: 768 px oonchi screen par list 632 px oonchi hai, kyunki 768 − 64 − 72 = 632. Jab row 335 px chaudi ho, to lamba bubble 287 px chauda hota hai.
