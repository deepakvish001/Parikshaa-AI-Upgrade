**Bash function `train_status` likho** jo train ke delay `d` (minutes) ka status message print kare. Negative `d` matlab train jaldi aa gayi.

Use `d` `$1` mein milta hai aur wo ek line print karta hai:

- `EARLY` agar `d`, `0` se kam hai
- `ON TIME` agar `d`, `0` hai
- `SLIGHTLY LATE` agar `d`, `1` se `15` tak hai
- `LATE` agar `d`, `16` se `179` tak hai
- `REFUND` agar `d`, `180` ya zyada hai

Function ke aas paas ki script input padhti hai aur har train ke liye use ek baar call karti hai.
