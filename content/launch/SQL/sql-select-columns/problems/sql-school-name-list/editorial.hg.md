## Samasya

**Har student ka name aur section list karo.**

Pehle sample me teen students hain, isliye teen rows aati hain, jaise `Meena` ke saath `A`.

## Samasya samjho

Table me chaar columns hain, par list ko sirf do chahiye. `name` pehle aata hai aur `section` doosre number par. Har student list me rehta hai. Kuch bhi filter, merge ya sort nahi karna.

> **Note:** Do rows ek jaisi dikh kar bhi do alag students ho sakti hain. Jab tak task na bole, unhe mat hatao.

## Hal tak pahuncho

Table ko ek register samjho. `admission_no` aur `village` wale columns ko haath se dhak do. Jo dikh raha hai wahi answer hai. `SELECT` yahi karta hai: tum columns ke naam dete ho, aur woh unhe har row se padh leta hai.

**Kyun ye example?** Do students lo jinka naam `Asha` hai, ek section `A` me aur ek `B` me. Inki do rows aani chahiye. Isse dikhta hai ki hum rows copy kar rahe hain, naam ikattha nahi kar rahe.

## Code likho

`SELECT` se shuru karo. `name, section` isi order me likho, phir `FROM students`. Table ka chhota naam jaise `s` bhi chalta hai, jaisa doosre tab me hai. `SELECT *` se bacho: woh chaaron columns table ke apne order me deta hai, to office ko woh numbers aur villages bhi mil jaate jo usne maange hi nahi.

[[code-tabs]]

## Jaancho aur seekho

Ek student wala school check karo: ek row. Khali table check karo: koi row nahi. Same section me same naam wale check karo: dono aate hain, kyunki humne `DISTINCT` lagaya hi nahi.

**Time complexity:** `students` ka ek poora scan, yaani `n` students ke liye `O(n)`. Na sorting chahiye, na index.

**Yaad rakho:** `SELECT` ke baad ka order hi columns ka order hai.
