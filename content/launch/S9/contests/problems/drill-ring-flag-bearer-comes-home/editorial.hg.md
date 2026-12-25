## Samasya

**Commands ke wo stretches gino jinke baad x se stretch shuru karne wala flag bearer phir x par ho.**

```text
Input   Output
6 1 4   3
1 2
2 0
1 4
2 2
```

Sample 1 me stretch 4..4 akela cross 2 2 hai, jo jagah 1 ko (2 - 1) = 1 par bhejta hai. 1..3 aur 1..4 milakar 3 hote hain.

## Samasya samjho

- Turn `k` jodta hai; cross sign badalta hai aur phir `k` jodta hai.
- Isliye koi bhi command ki qataar `p` ko `s·p + c` mod `n` par bhejti hai, jahan `s` +1 ya -1 hai.
- Stretch phir se `x` se shuru hota hai, wahan se nahi jahan poori drill ne flag bearer ko chhoda.

> **Note:** Har prefix ka pair (s, c) rakho, bina command ke (+1, 0) se shuru karke. Stretch l..r matlab: prefix l - 1 ko ulta karo, phir prefix r lagao.

## Hal tak pahuncho

### Example 1: 5 jagah par ek turn aur ek cross

x = 2 aur commands 1 3 aur 2 4 lo. Prefix (+1,0), (+1,3) aur (-1,1) hain. Dono commands lagao: jagah 2, (-2 + 1) mod 5 = 4 par jaati hai, good nahi. Stretch 2..2 sirf cross hai: (4 - 2) = 2, good. Niyam jaancho: sign alag hain aur 3 + 1 = 4 = 2x.

**Kyun ye example?** Good stretch sirf do prefix se mil jaata hai, jabki poori drill me bearer kabhi ek jagah par do baar nahi aata.

### Brute force

Har pehli command se drill dobara chalao aur har command ke baad jaancho. 90000 commands par ye karib 4 billion moves hain.

### Optimal

Maan lo y wo jagah hai jise prefix l - 1, x par bhejta hai. Stretch good tab hai jab prefix r, y ko x par bheje. Sign barabar ho to shift barabar chahiye. Sign alag ho to dono c ka jod 2x chahiye. To list par ek baar chalo aur pehle ke prefix me dono tarah ke dhundo.

## Code likho

Input padho, `homeStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drill-ring-flag-bearer-comes-h-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: sirf barabar prefix ginna. Wo stretches har student ko ghar laate hain, par akela flag bearer cross se bhi laut sakta hai.

**Turn aur mirror jud kar s·p + c bante hain, to stretch do prefix ka sawaal hai.**
