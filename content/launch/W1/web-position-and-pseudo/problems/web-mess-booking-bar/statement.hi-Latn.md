Kaveri hostel apne dinner ek hi page par book karta hai. Total wala peela bar bilkul end me hai, isliye jo student sirf Monday book karta hai use wo dikhta hi nahi. **`style.css` me bar ko hamesha nazar me rakho, aur page ko usse bacha kar rakho.**

HTML aur script pakke hain. Bar `.bar` hai, page ki aakhri line `.foot` hai, aur har din ka ek "Book" button hai.

- Bar hamesha screen ke neeche wale kinare par rehta hai, page kitna bhi scroll ho, aur lambi screen par bhi jahan poori list aa jaati hai.
- Wo screen ke left kinare se right kinare tak jaata hai.
- Uski height `--bar-height` me di hui hai: `72px`, aur `480px` se kam chaudi screen par `120px`. Use rehne do.
- Page end tak scroll ho jaaye, tab poora `.foot` bar ke upar padha ja sakta hai.
- Jab koi Tab key se list me neeche chalta hai, to focus wale button ka koi hissa bar ke neeche nahi hota.
- Ye sab 320 px se upar har width par sahi hai, aur page kabhi sideways scroll nahi karta.

Example: 360 px chaudi aur 600 px oonchi screen par bar aakhri 120 px dhak leta hai. Wahan Tab "Book Friday" par pahunche, to page itna scroll hota hai ki poora button bar ke upar dikhe.
