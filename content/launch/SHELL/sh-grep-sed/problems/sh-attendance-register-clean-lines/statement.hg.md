Class teacher ek text file mein attendance likhti hain. Wo apne liye notes aur khaali jagah bhi chhod deti hain.

**Function `real_lines` likho.** Wo standard input se file padhe aur sirf real lines print kare, usi order mein aur bina badle.

Ek line real **nahi** hai agar:

- wo khaali hai, ya usmein sirf spaces aur tabs hain, ya
- uska pehla character jo space ya tab nahi hai, `#` hai (ek note).

Line mein baad mein aaya `#`, jaise `Roll #7 present`, use note nahi banata. Agar koi line real nahi, to function ke aas paas ka program khud `EMPTY` print karta hai.
