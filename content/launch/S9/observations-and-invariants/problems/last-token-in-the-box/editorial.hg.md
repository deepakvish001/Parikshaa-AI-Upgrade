## Samasya

**Har token window ke liye batao ki clerk ka aakhri token odd hai ya even.**

```text
Input       Output
5 3         OEE
3 4 5 2 7
1 2
1 3
4 4
```

Pehli window me 3 aur 4 hain, to aakhri token 7 ya 1 hai, dono odd. Doosri me 3, 4, 5 hain jinka sum 12 hai, to ant even. Teesri akela token 2 hai.

## Samasya samjho

- Ek step do token hataata hai aur ek jodta hai, to k lambi window me k-1 steps lagte hain.
- Clerk sum ya difference chunti hai, par har choice me sawaal ka jawab ek hi hai.
- Windows ek doosre par asar nahi daalti.

> **Note:** Difference `|x − y|` aur sum `x + y` me chhote number ka do guna farak hai, jo even hai. Isliye dono ki parity same hai.

## Hal tak pahuncho

### Example 1: ek window jise do alag players khelte hain

Window 5, 2, 6 lo. Ek player hamesha jodta hai: 7, phir 13. Doosra ghataata hai: 5 aur 2 se 3, phir 3 aur 6 se 3. Dono ka ant odd hai, aur sum 13 bhi odd hai.

**Kyun ye example?** Dono players ke numbers alag hain par parity same hai. Yahi cheez bachi rehti hai.

### Brute force

Har window ke liye tokens ki copy par saare steps khelo. Ek window me 50000 tak steps aur 50000 windows, lagbhag 2.5 billion steps.

### Optimal

Har step dabbe ke total ki parity ko waisa hi rakhta hai. Isliye aakhri token ki parity window ke sum ki parity hai. `odd[i]` banao, yaani pehle `i` tokens ki parity. `l` se `r` wali window tabhi odd hai jab `odd[r]` aur `odd[l-1]` alag hon. Tab har window me ek hi comparison lagta hai.

## Code likho

Input padho, `lastTokenParity` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:last-token-in-the-box-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `odd[l-1]` ki jagah `odd[l]` lagana, jisse har window ka pehla token chhoot jaata hai.

**Jab process me khuli choices hon, to pehle wo cheez dhoondho jo koi choice nahi badal sakti.**
