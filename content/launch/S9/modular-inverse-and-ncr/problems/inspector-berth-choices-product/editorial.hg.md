## Samasya

**Ek coach ke har badlav ke baad saare coaches ke khaali berth ka product nikaalo, modulo 1000000007.**

```text
Input   Output
3 4     40
2 3 4   20
2 5     30
1 1     0
3 6
2 0
```

Product 40, 20 aur 30 aate hain. Phir coach 2 khaali hota hai, to aakhri jawab 0 hai.

## Samasya samjho

- Plan har coach se ek berth leta hai, to plans ki ginti `a[1] * a[2] * ... * a[n]` hai.
- Badlav pakka hai: agla badlav nayi values se shuru hota hai.
- Ek khaali coach poora product 0 kar deta hai, par wo coach baad me phir khul sakta hai.

> **Note:** Modulus prime hai aur har value usse chhoti hai, to har non-zero value ka inverse hota hai.

## Hal tak pahuncho

### Example 1: ek coach jo band hokar khulta hai

Coaches 3 aur 7 lo. Product 21 hai. Coach 1 ko 0 karo: product 7 aur zeros 1 rakho, 0 print karo. Coach 1 ko 2 karo: zeros 0, product 14, 14 print karo.

**Kyun ye example?** Doosra badlav dikhata hai ki ek coach khaali ho tab bhi baaki coaches ka product bacha rehna chahiye.

### Brute force

Value badlo aur saare `n` coaches dobara multiply karo. Har badlav par `n` steps, kul milakar 900 million tak.

### Optimal

`product` me non-zero values ka product rakho aur `zeros` me zeros ki ginti. Purani value hataane ke liye, wo 0 ho to `zeros` ghatao, warna uske inverse se multiply karo, jo Fermat se `old^(p-2)` hai. Nayi value isi tarah jodo. `zeros > 0` ho to jawab 0, warna `product`.

## Code likho

Input padho, `planCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inspector-berth-choices-produc-run]]

Time complexity O(n + q log p) hai aur extra space O(n) hai.

Aam galti: `old` 0 hone par bhi `product = product * inverse(old)` likhna. Fermat wahan 0 deta hai aur product hamesha ke liye kho jaata hai.

**Modulo prime me divide karne se pehle poochho ki divisor 0 ho to kya hoga.**
