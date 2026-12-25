## Samasya

**Wo students nikalo jinhone har required module deadline se pehle clear kiya, aur unhe batch ke andar total best score, phir khatam karne ki date se rank karo.**

## Samasya samjho

"Har required module" relational division hai: student ke clear kiye modules ka set required set ko poora dhakna chahiye. Retake, bina grade wali rows aur late rows, sab ginti bigaadne ki koshish karte hain.

> **Note:** "Saare modules" check karne ke liye passing attempts mat gino. Ek module mein do pass bhi ek hi module hai.

## Hal tak pahuncho

Maano Bhavna SQL Basics do baar pass karti hai aur Joins kabhi nahi. Rows ginoge to 2 aayega, jitne required modules hain. **Kyun ye example?** Ye dikhata hai ki pehle har student aur module ki ek row banani zaroori hai.

Isliye layers mein kaam karo. Sirf gine jane wale attempts rakho. Student aur module par group karke best score aur pehli clear date nikalo (kabhi clear nahi to NULL). Phir student par group karo: `COUNT(cleared_on)` NULL chhod deta hai, to wo clear modules ginta hai. `SUM(best)` aur `MAX(cleared_on)` total aur khatam karne ki date dete hain. Aakhir mein do sort keys ke saath `RANK()`.

## Code likho

Doosra tab double `NOT EXISTS` lagata hai: aisa koi required module nahi jo student ne clear na kiya ho. Isme extra `EXISTS` chahiye, warna khaali module list sabko certificate de degi.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Chirag ka Joins attempt deadline ke baad aaya, isliye wo bahar hai.

**Time complexity:** A attempts ke liye `O(A log A)`: ek join, do grouping aur ranking ke liye ek sort.

**Aam galtiyan:** deadline par `<=` ki jagah `<`, `DENSE_RANK`, aur pehle pass ki jagah aakhri pass lena.
