## Samasya

**Sabse tez safar nikaalo jab do lagataar roads sirf lambi wali jitni lag sakti hain.**

```text
Input    Output
4 4      10
1 2 5
2 3 8
3 4 2
1 4 20
```

Raasta 1, 2, 3, 4 15 leta hai. 5 aur 8 minute wali roads par corridor jode ko 8 kar deta hai, to safar 10 ka. 8 aur 2 wali par wo 13 deta.

## Samasya samjho

- Corridor zyada se zyada ek baar lagta hai.
- Uski dono roads ek ke baad ek chalayi jaati hain.
- Times 32 bits se bade ho sakte hain.

> **Note:** Corridor ke saath best raasta, bina corridor ke shortest raaste se alag ho sakta hai.

## Hal tak pahuncho

### Example 1: dheema raasta jeetta hai

1 se 4 tak ek raaste me 1 aur 20 minute ki roads hain, doosre me 12 aur 12. Bina corridor ke wo 21 aur 24 lete hain. Corridor ke saath 20 aur 12. To answer 12 hai.

**Kyun ye example?** Jo raasta kharab tha wo bahut behtar ho jaata hai, isliye pehle shortest raasta tay karna galat hai.

### Brute force

Har junction par roads ka har pair try karo. 40000 roads wale ek junction par hi ek billion se zyada pairs hain.

### Optimal

1 se aur n se Dijkstra chalao. `a`, `x`, `b` par corridor ka kharcha `from1[a] + max(w1, w2) + fromN[b]` hai, kyunki baaki safar shortest hona chahiye. Beech ka junction `x` tay karo aur uski roads ko length se sort karo. Unhe order me chalo aur current road ko lambi wali maano. Doosri road current ya koi pehle wali hai, to ab tak ka sabse chhota `from1` aur sabse chhota `fromN` rakho. Current road ko doosri aur pehli, dono ki tarah try karo. Bina corridor wale safar se compare karo.

## Code likho

Input padho, `fastestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-green-corridor-on-two-road-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: corridor ki pehli road ke liye junction tak sirf ek best raasta yaad rakhna. Lambi road se mehenga pahunchna zyada bacha sakta hai.

**Jab kharcha maximum ho, to sort karo aur current item ko maximum banne do.**
