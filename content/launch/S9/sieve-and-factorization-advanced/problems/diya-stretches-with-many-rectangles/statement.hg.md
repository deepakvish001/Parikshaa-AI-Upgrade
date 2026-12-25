Ek line me `n` diya packets hain. Packet `i` par number `a_i` chhapa hai.

Artist ek **hissa** leta hai: kuch packets jo aapas me lage hue hain, position `l` se position `r` tak. Hisse me `P = a_l · a_(l+1) · ... · a_r` diye milte hain. `P` diyon se wo bhare hue rectangle bana sakta hai; `x` rows aur har row me `y` diye wale rectangle ke liye `x · y = P` chahiye. To rows ki mumkin ginti `x` utni hi hai jitne **`P` ke divisors**.

Jo hissa kam se kam `K` alag row counts deta hai, wo **shaandar** hai.

**Shaandar hisse gino.** Do hisse alag hain agar unka `l` ya `r` alag ho.

Function `countGrand(n, k, a)` likho (Python aur C me: `count_grand`) jo ye ginti lautaye.
