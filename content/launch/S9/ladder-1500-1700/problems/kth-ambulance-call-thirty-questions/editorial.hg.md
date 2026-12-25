## Samasya

**Zyada se zyada 30 range counts se wo badge dhoondo jiska badge XOR y k-th sabse chhota hai.**

```text
Input     Output
4 125 2   7
1 4 7 6
```

Key 125 ke saath chaaron priorities 124, 121, 122 aur 123 hain. Doosri sabse chhoti 122 hai, jo badge 7 ki hai.

## Samasya samjho

- Tumhe `n`, `y` aur `k` dikhte hain, badges nahi.
- `ask(lo, hi)` range ke badges ginta hai, dono ends ke saath.
- 30 theek utna hai jitne badge me bits hain.

> **Note:** Har bit ke liye ek sawaal hai, to koi sawaal bekaar nahi kar sakte. Dono halves kabhi mat poochho.

## Hal tak pahuncho

### Example 1: teen bits par ek walk

Maan lo badges 3 bits ke hain: 0, 3, 5 aur 6, key 2 hai aur k 3 hai. Priorities 2, 1, 7 aur 4 hain. Upar wale bit par key me 0 hai, to 0 se 3 gino: 2 hain. Teesra chahiye, to k ban gaya 1 aur hum 4 se 7 me jaate hain. Agla key bit 1 hai, to 6 se 7 gino: 1 hai, kaafi. Aakhri key bit 0 hai, to 6 se 6 gino: 1 hai. Badge 6 hai, priority 4.

**Kyun ye example?** Isme ek skip aur do stay hain, aur key badalti hai ki pehla half kaunsa hai.

### Brute force

Saare badges dikhte to priority se sort kar lete. Yahan wo chhupe hain, aur har number poochhne me 2^30 tak sawaal lagenge.

### Optimal

Priorities sabse upar ke bit se compare hoti hain. Jinki priority me us bit par 0 hai, wo sab baaki se pehle call hote hain. Ye wo badges hain jinka bit y ke bit ke barabar hai. Upar ke bits fix hain, isliye ye badges numbers ki ek range banate hain. Poochho usme kitne hain. Agar kam se kam k hain, to jawab andar hai. Warna wo ginti k se ghatao aur doosre half me jao. Agle bit par dohrao. 30 bits ke baad ek badge bachta hai.

## Code likho

Input padho, `findBadge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-ambulance-call-thirty-ques-run]]

Time complexity O(30) questions hai aur extra space O(1) hai.

Aam galti: skip ki hui ginti k se ghatana bhool jaana.

**Har half gin sakte ho to k-th element bit bit karke mil jaata hai.**
