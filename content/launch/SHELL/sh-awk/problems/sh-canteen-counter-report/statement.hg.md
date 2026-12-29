**Function `report` likho** jo har canteen counter ke bills ki summary print kare.

Use ek file name `$1` milta hai. File ki har line ek bill hai `counter item amount`. Negative amount refund hai.

Har counter ke liye ek line print karo:

`counter bills=B net=N top=ITEM:A`

- `B` us counter ki bill lines ki ginti hai aur `N` unke amounts ka jod.
- `ITEM:A` us counter ka sabse bade amount wala bill hai. Wo negative bhi ho sakta hai. Do bills ka sabse bada amount same ho to pehle wala lo.
- Counters apne pehle bill ke order mein print hote hain.

Unke baad poori file ke liye `ALL bills=Q net=S` print karo. File khaali bhi ho sakti hai; tab sirf yahi aakhri line aati hai, zeros ke saath.
