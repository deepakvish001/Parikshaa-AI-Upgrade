## Samasya

**Jeetne wali starting shelves gino aur shelf 1 se sabse chhota jeetne wala push nikaalo.**

```text
Input   Output
6       3 -1
1 2
2 3
2 2
1 2
2 4
1 1
```

Shelves 5 aur 6 chal nahi sakti. Shelves 2, 3 aur 4 unme se kisi par push kar sakti hain. Shelf 1 sirf 2 ya 3 par push kar sakti hai, jo jeetti hain, to wo haarti hai.

## Samasya samjho

- Push hamesha aage hota hai, to game khatam hona hi hai.
- Har shelf ki apni khidki hai.
- `n` ke aage koi shelf nahi, chahe khidki wahan tak ho.

> **Note:** Shelf tab jeetti hai jab kam se kam ek push haarne wali shelf par jaaye, aur tab haarti hai jab har push jeetne wali par jaaye.

## Hal tak pahuncho

### Example 1: ek chhoti aisle

4 shelves lo jinki khidkiyan 2 se 3, 1 se 1, 1 se 1 aur 1 se 1 hain. Shelf 4 haarti hai, shelf 3 jeetti hai, shelf 2 haarti hai. Shelf 1 se 3 ya 4 par ja sakte hain, aur 4 haarne wali hai, to shelf 1 push 4 se jeetti hai.

**Kyun ye example?** Jeetne wala push khidki ki sabse paas wali shelf nahi hota.

### Brute force

Ant se mark karo aur har khidki ki har shelf dekho. Lambi khidkiyon me ye lagbhag n * n / 2 steps hain.

### Optimal

Shelf n se neeche ki taraf bharo. `near[i]` rakho, yaani `i` par ya uske baad ki pehli haarne wali shelf: agar shelf `i` haarti hai to `i` khud, warna `near[i + 1]`. Shelf `i` tabhi jeetti hai jab `near[i + lo]` `n` aur `i + hi` dono tak ho, aur wahi uska sabse chhota jeetne wala push hai.

## Code likho

Input padho, `trolleyGame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-relay-with-reach-limit-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khidki ka ant chhod dena, ya sirf uske do sire dekhna.

**Khidki me haarne wali position hai ya nahi, ye jaanne ke liye agli wali yaad rakho.**
