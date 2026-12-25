Ek pharmacy `n` deliveries ka log unke aane ke order me rakhti hai. Dawaiyon ki `20` kinds hain, `0` se `19` tak. Har delivery ek number hai: uska bit `b` tab `1` hota hai jab us delivery me dawai `b` aayi thi.

Auditor ke paas urgent dawaiyon ki list hai, wo bhi ek number `need` ki tarah likhi hui. Use **lagataar deliveries** ka aisa hissa chahiye jisme **har urgent dawai kam se kam do baar aaye**, yaani do alag deliveries me.

**Sabse chhota aisa hissa dhoondo.** Uska start (pehli delivery ka number, `1` se ginte hue) aur length lautao. Agar kai sabse chhote hisse hon, to jo pehle shuru hota hai wo lo. Agar koi hissa kaam na kare, to `-1 -1` lautao.

Function `shortestRun(n, need, a)` likho (Python aur C me: `shortest_run`).
