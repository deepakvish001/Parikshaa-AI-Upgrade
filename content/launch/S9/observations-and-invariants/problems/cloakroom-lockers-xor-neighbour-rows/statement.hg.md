Station ke cloakroom me ek line me `n` lockers hain. Locker `i` par code `a[i]` dikhta hai, jo ek non-negative integer hai.

Attendant ke paas pehle aur aakhri locker ko chhod kar har locker ke neeche ek button hai. Locker `i` (`2 ≤ i ≤ n − 1`) ka button dabane se uske do padosi badalte hain:

- `a[i−1]` ban jaata hai `a[i−1] XOR a[i]`;
- `a[i+1]` ban jaata hai `a[i+1] XOR a[i]`.

Locker `i` ka apna code wahi rehta hai. `XOR` bitwise exclusive or hai. Buttons kitni bhi baar, kisi bhi order me daba sakte ho.

**Lockers codes ki kitni alag rows dikha sakte hain, ginke batao**, shuru wali row bhi ginti me. Do rows alag hain agar kisi locker par alag code ho. Ginti modulo `1000000007` do.

Function `countRows(a)` likho (Python aur C me: `count_rows`) jo ye lautaye.
