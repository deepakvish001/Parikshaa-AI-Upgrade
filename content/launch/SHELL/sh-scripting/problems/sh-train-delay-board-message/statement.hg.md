Railway station ka board har train ke liye ek message dikhata hai. Message delay `d` (minutes) par depend karta hai. Negative `d` matlab train jaldi aa gayi.

**Bash function `train_status` likho.** Use `d` `$1` mein milta hai aur wo ek line print karta hai:

- `EARLY` agar `d`, `0` se kam hai
- `ON TIME` agar `d`, `0` hai
- `SLIGHTLY LATE` agar `d`, `1` se `15` tak hai
- `LATE` agar `d`, `16` se `179` tak hai
- `REFUND` agar `d`, `180` ya zyada hai

Function ke aas paas ki script input padhti hai aur har train ke liye use ek baar call karti hai.
