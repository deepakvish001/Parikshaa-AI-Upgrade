## Samasya

**Bags ke wo sets gino jinki total jagah C se zyada nahi aur marks ka XOR T hai.**

```text
Input     Output
4 7 3     3
2 3 5 4
1 2 3 3
```

Kai alag sets XOR 3 dete hain, aur har ek ko 7 ki jagah limit se check karte hain.

## Samasya samjho

- Choice bags ka set hai, order matter nahi karta.
- Jagah jodi jaati hai, par marks XOR hote hain.
- Khali choice ki jagah 0 aur XOR 0 hai.

> **Note:** 36 bags me karib 69 billion choices hain, par har half me sirf 262144.

## Hal tak pahuncho

### Example 1: do halves me ek chhota split

Sizes 2, 3, 4, 5 aur marks 1, 2, 1, 2 lo, limit 7 aur target 3. Pehla half (mark, jagah): (0,0), (1,2), (2,3), (3,5). Doosra half (0,0), (1,4), (2,5), (3,9). Pehli choice (0,0) ko mark 3 chahiye, par jagah 9 zyada hai. (1,2) ko mark 2 chahiye, 5 milta hai, total 7, theek. (2,3) ko mark 1 chahiye, 4 milta hai, total 7, theek. (3,5) ko mark 0 chahiye, 0 milta hai, theek. Jawab 3 hai.

**Kyun ye example?** Isme ek match sirf jagah ki wajah se fail hota hai.

### Brute force

Har bag ke liye tay karo ki lena hai ya nahi. Ye 2^36 choices hain, bahut zyada.

### Optimal

Bags ko do halves me kaato aur har half ki saari choices likho. Poori choice har half se ek choice hai. Uska XOR `x XOR y` hai, to `y` ko `T XOR x` hona chahiye. Jagah `s + t` hai, to `t` zyada se zyada `C − s`. Doosre half ko XOR se group karo aur har group me jagahein sort karo. Phir pehle half ki har choice ko ek lookup aur ek binary search chahiye, aur mili position hi count hai. Total kaam karib 2^18 guna 18 hai.

## Code likho

Input padho, `countPicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:blood-bag-picks-mark-and-space-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: jawab ke liye 32-bit counter lena.

**Jab ek half doosre half ko fix kar de, to pair banane ke bajay search karo.**
