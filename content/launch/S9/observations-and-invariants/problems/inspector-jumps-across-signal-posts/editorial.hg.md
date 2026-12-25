## Samasya

**Batao ki posts ke paar mirror points par jump karke kaun si positions mil sakti hain.**

```text
Input      Output
2 4 1      YYNY
2 5
9 7 5 -3
```

1 se posts 2 aur 5 ke zariye 3, 7, -3, 13, -9 aadi milte hain. Ye wo numbers hain jinhe 6 se divide karne par 1 ya 3 bachta hai.

## Samasya samjho

- Ek jump v se 2p − v par le jaata hai, yaani post jump ke beech me hai.
- Jumps ka order aur ginti aapki marzi.
- Ek post ho, ya saare posts ek jagah, to bas do positions hain.

> **Note:** Pehle post a ke paar, phir post b ke paar jump karne se v, v + 2(b − a) ban jaata hai. Starting point gayab ho jaata hai.

## Hal tak pahuncho

### Example 1: teen posts jinke gaps me common factor hai

Posts 1, 7, 13 aur start 2. Post 1 se differences 0, 6 aur 12 hain, to g = 12. Post 1 me 2 ka mirror 0 hai. 12 se divide karne par 2 ya 0 bachane wale numbers reachable hain: 14, 12 aur -10 chalte hain, 6 nahi.

**Kyun ye example?** Gaps 6 hain, par period 12 hai, yaani gcd ka do guna.

### Brute force

x se saare jumps ke saath search karo. Line khatam nahi hoti aur posts 2·10^9 door ho sakte hain, to search poori nahi hoti.

### Optimal

Jump ke joday `2(p[i] − p[j])` jodte hain. Aise saare jod `g = 2·gcd(p[i] − p[1])` ke multiples hain, aur Bezout ke hisaab se har ek mil sakta hai. Odd jumps matlab `p[1]` ke paar ek jump aur phir joday. Isliye `y` tabhi reachable hai jab modulo g me `y ≡ x` ya `y ≡ 2p[1] − x` ho. g = 0 ho to seedhi barabari check karo.

## Code likho

Input padho, `canStop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inspector-jumps-across-signal-run]]

Time complexity O(n log P + q), P is the largest distance hai aur extra space O(1) besides the input hai.

Aam galti: doosri class bhool jaana, jo odd ginti wale jumps se banti hai.

**Do moves ko ek saath dekho; unka asar aksar ek seedha shift hota hai.**
