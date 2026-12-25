## Samasya

**Aise hisse gino jinke product ke kam se kam K divisors hon.**

```text
Input     Output
4 5       4
2 3 4 1
```

K = 5 par jodi 3, 4 se 12 banta hai jiske 6 divisors hain, aur usse apne andar rakhne wala har hissa bhi chalta hai. Aise 4 hisse hain.

## Samasya samjho

- Hissa matlab lage hue packets ki ek run.
- Product ke divisors ki ginti ko K se compare karte hain.
- K 10^12 tak ho sakta hai, aur jawab karib 5 · 10^9 tak.

> **Note:** 1 wala packet kuch nahi badalta, par hissa phir bhi alag ginta hai.

## Hal tak pahuncho

### Example 1: ek hi prime do baar

6, 2 lo aur K = 6. Akele packet 6 ke 2 · 2 = 4 divisors hain. 2 jodne par prime 2 ka exponent 2 ho jata hai, to count 4 / 2 · 3 = 6. Dono wala hissa shaandar hai.

**Kyun ye example?** Counts 4 aur 2 ko guna karne se 8 milta, jo galat hai.

### Brute force

Har left end se right chalo aur exponents rakho jab tak count K tak na pahunche. Aisa kabhi na ho to karib 5 billion steps lagte hain.

### Optimal

Lambe hisse ka product chhote wale ka multiple hai, to uske divisors kam nahi ho sakte. Isliye har right end ke liye achhe left ends ek prefix hain. Right end badhao, packet ke primes jodo, phir jab tak count K ya zyada hai left se packets hatao. Ab tak hataye gaye, `left`, itne shaandar hisse yahan khatam hote hain. Jodne se pehle count hamesha K se chhota hota hai, isliye 64 bit me aa jata hai.

## Code likho

Input padho, `countGrand` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diya-stretches-with-many-recta-run]]

Time complexity O(A log log A + n log A) hai aur extra space O(A + n) hai.

Aam galti: har packet ke divisor counts ko guna kar dena, jo common primes ko bhool jata hai.

**Lamba kabhi bura na ho, to two pointers se gino.**
