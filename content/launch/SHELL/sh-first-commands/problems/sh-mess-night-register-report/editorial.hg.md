## Samasya

**Aisi file ki report kaise doge jo missing ho sakti hai, sirf heading wali, ya naamon wali?**

```text
Input         Output
2 30          GANGA BLOCK: 2 plates, Rs 60, first Asha, last Ravi
ganga.txt     TAPTI BLOCK: no plates
3             yamuna.txt: missing
Ganga block   ok: 1, empty: 1, missing: 1
Asha
Ravi
tapti.txt
1
Tapti block
3
ganga.txt
tapti.txt
yamuna.txt
```

Ganga do plates aur Rs 60 deta hai, Tapti mein sirf title hai, aur Yamuna hai hi nahi, har tarah ki ek call.

## Samasya samjho

- Title plate nahi hai.
- Status utna hi zaroori hai jitni line.
- File names aur naam mein spaces aur `*` ho sakte hain.

> **Note:** missing file aur bina plates wali file alag jawab hain.

## Hal tak pahuncho

### Example 1: ek naam wala register

File mein lines `b wing` aur `Tara` hain, rate 15. File hai. Capital title `B WING` hai. `wc -l` kehta hai 2, yaani 1 plate aur Rs 15. Doosri line `Tara` hai aur aakhri line bhi `Tara`. Function line print karke 0 return karta hai.

**Kyun ye example?** ek naam par pehla aur aakhri ek hi line hai, dono commands ki achhi jaanch.

### Brute force

Har call par file ko `while` loop se padho, title chhodo, gino aur naam yaad rakho. Sahi hai par lamba, aur har `read` ko `IFS=` aur `-r` chahiye.

### Optimal

Pehle `[ -f "$1" ]`; fail ho to print karke `return 2`. Title `head -n 1` ko `tr` se guzaar kar milta hai. Plates `$(wc -l < "$1")` minus ek hai, `$(( ))` ke andar. Zero plates par `return 1`. Pehla naam `head -n 2 | tail -n 1` hai, aakhri `tail -n 1`. `"$1"` aur aakhri line double quotes mein rakho.

## Code likho

Input padho, `report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(1) hai.

Aam galti: `echo` ke baad bina number ke `return` likhna, jo script ko bata deta hai ki sab theek raha.

**Kharab cases pehle check karo, har ek ko apna number do.**
