## Samasya

**Log ke wo stretches gino jinme theek t poore prescriptions hon, kisi t ≥ 1 ke liye.**

```text
Input         Output
6 2           4
1 2
1 2 2 2 1 2
```

Ek prescription me kind 1 ki 1 aur kind 2 ki 2 tablets hain. Teen tablets wale teen stretches fit hote hain, aur poore log me do prescriptions hain.

## Samasya samjho

- Stretch ke andar tablets ka order matter nahi karta.
- Saari kinds ka t ek hi hona chahiye.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** `w` positive hai, isliye clean stretch me kind 1 ki kam se kam ek tablet hoti hai.

## Hal tak pahuncho

### Example 1: ek aur ek wala prescription

Maan lo w 1 aur 1 hai aur log 2, 1, 1, 2 hai. Prefix counts (0,0), (0,1), (1,1), (2,1), (2,2) hain. q ko pehli ginti maan kar q guna (1,1) ghatane par (0,0), (0,1), (0,0), (0,-1), (0,0) milta hai. Vector (0,0) teen baar aata hai, to 3 pairs, baaki ek ek baar. Clean stretches hain tablets 1 se 2, 3 se 4 aur 1 se 4.

**Kyun ye example?** Isme do prescription wala stretch hai aur leftover zero se neeche bhi jaata hai.

### Brute force

Har tablet se stretch shuru karo aur badhate hue saari kinds check karo. 100000 tablets me ye billions checks hain.

### Optimal

Stretch matlab prefix r minus prefix l. Wo clean tab hai jab difference `t · w` ho. Har prefix ko ek standard form do: kind 1 ki ginti divide `w[1]`, neeche round, ko `q` maano, aur saari ginti se `q · w` ghatao. Ek poora prescription jodne par `q` ek badhta hai, to form wahi rehta hai. To do prefixes poore prescriptions se tabhi alag hain jab unke forms barabar hon. Ginti kabhi ghatti nahi, isliye baad wale prefix se t kam se kam 1 milta hai. Ek baar chalo aur jodo ki ye form pehle kitni baar dikha.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pharmacy-stretches-of-full-pre-run]]

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: har kind ko uske apne `w` se modulo karna. Isse bhool jaate ho ki sabka t same chahiye.

**Jab difference kisi vector ka koi bhi multiple ho sakta hai, to pehle har prefix se multiple hata do.**
