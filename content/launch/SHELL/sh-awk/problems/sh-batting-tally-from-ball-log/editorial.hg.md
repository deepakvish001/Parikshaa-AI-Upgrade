## Samasya

**Balls ke log se har batter ki ek row, aane ke order mein, aur top scorer kaise nikaalein?**

```text
Input            Output
Aman,Zed,4       Aman             6   2 300.00 notout
Bina Rao,Zed,1   Bina Rao         1   2  50.00 out
Aman,Vik,2       top Aman 6
Bina Rao,Vik,W
```

Aman ki do balls 6 runs deti hain, yani 300.00. Bina Rao ke 2 balls par 1 run hai aur doosri ball `W` thi.

## Samasya samjho

- Comma fields ko alag karta hai, isliye space wale naam poore rehte hain.
- `W` ek ball jodta hai par run nahi; number ki tarah wo 0 hai.
- Order pehli kheli ball se hai, naam ya score se nahi.

> **Note:** `for (k in a)` kisi tay order ka vaada nahi karta.

## Hal tak pahuncho

### Example 1: Teen balls

`Uma,Z,0`, `Vir,Z,4`, `Uma,Z,4` lo. Uma nayi hai, to `order[1]` Uma. Vir `order[2]`. Teesri line par Uma pehle se `balls` mein hai. Totals: Uma 2 balls par 4, Vir 1 ball par 4. Tie Uma jeetti hai.

**Kyun ye example?** Uma ki pehli ball par kuch nahi banta, jo run total par check ko pakadta hai, aur score aakhir mein barabar hain.

### Brute force

Batters ki list banakar har ek ke liye log par `grep` chala sakte hain. Har naam ke liye file dobara padhi jaati hai aur order ka dhyan phir bhi chahiye.

### Optimal

Ball ginne se pehle `!($1 in balls)` test karo: `in` poochta hai ki key hai ya nahi, ye nahi ki value zero hai. Phir `balls` aur `runs` mein jodo aur `out` mark karo. `END` mein `order` ko index se chalo, har row print karo aur strictly sabse bada score rakho.

## Code likho

Input padho, `tally` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(balls) hai aur extra space O(batters) hai.

Aam galti: Naye batter ke liye `!runs[$1]` likhna, jisse zero par khada har batter dobara aata hai.

**Totals arrays mein, order ek alag numbered array mein.**
